import { io } from 'socket.io-client'
import { getFreshAppParams } from '@/lib/app-params'
import { apiRequest } from '@/api/http'

let sharedSocket = null
const roomRefCounts = new Map()
const roomHandlers = new Map()

function getBearerForSocket() {
  if (typeof window === 'undefined') return ''
  const { token } = getFreshAppParams()
  return (
    token ||
    window.localStorage.getItem('loja_access_token') ||
    window.localStorage.getItem('token') ||
    window.localStorage.getItem('base44_access_token') ||
    ''
  )
}

function getOrCreateSocket() {
  if (typeof window === 'undefined') return null
  const { appId } = getFreshAppParams()
  if (!appId) return null

  if (sharedSocket?.connected) {
    return sharedSocket
  }

  if (sharedSocket) {
    sharedSocket.removeAllListeners()
    sharedSocket.disconnect()
    sharedSocket = null
  }

  sharedSocket = io(window.location.origin, {
    path: '/ws-user-apps/socket.io/',
    transports: ['websocket'],
    query: {
      app_id: String(appId),
      token: getBearerForSocket(),
    },
  })

  sharedSocket.on('update_model', (msg) => {
    const room = msg?.room
    if (!room) return
    const callbacks = roomHandlers.get(room)
    if (!callbacks?.size) return
    let event = null
    try {
      const parsed = JSON.parse(msg.data)
      event = {
        type: parsed.type,
        data: parsed.data,
        id: parsed.id || parsed.data?.id,
        timestamp: parsed.timestamp || new Date().toISOString(),
      }
    } catch {
      return
    }
    for (const cb of callbacks) {
      try {
        cb(event)
      } catch (e) {
        console.error('[loja] subscription callback error:', e)
      }
    }
  })

  return sharedSocket
}

function subscribeEntityRoom(entityName, callback) {
  const { appId } = getFreshAppParams()
  if (!appId) {
    return () => {}
  }
  const room = `entities:${appId}:${entityName}`
  const socket = getOrCreateSocket()
  if (!socket) {
    return () => {}
  }

  if (!roomHandlers.has(room)) {
    roomHandlers.set(room, new Set())
  }
  roomHandlers.get(room).add(callback)

  const prev = roomRefCounts.get(room) ?? 0
  if (prev === 0) {
    socket.emit('join', room)
  }
  roomRefCounts.set(room, prev + 1)

  return () => {
    const set = roomHandlers.get(room)
    if (set) {
      set.delete(callback)
      if (set.size === 0) {
        roomHandlers.delete(room)
        socket.emit('leave', room)
      }
    }
    const n = (roomRefCounts.get(room) ?? 1) - 1
    if (n <= 0) {
      roomRefCounts.delete(room)
    } else {
      roomRefCounts.set(room, n)
    }
  }
}

const LOCAL_CART_KEY = 'loja_local_cart_items'
const LOCAL_USER_KEY = 'loja_demo_user'

function readJsonStorage(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJsonStorage(key, value) {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(key, JSON.stringify(value))
}

const localCart = {
  list() {
    return readJsonStorage(LOCAL_CART_KEY, [])
  },
  create(data) {
    const items = localCart.list()
    const existing = items.find(
      (item) => item.product_id === data.product_id && (item.size || '') === (data.size || '')
    )
    if (existing) {
      existing.quantity += data.quantity || 1
      writeJsonStorage(LOCAL_CART_KEY, items)
      return existing
    }
    const item = {
      id: `local-cart-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      created_date: new Date().toISOString(),
      ...data,
      quantity: data.quantity || 1,
    }
    items.unshift(item)
    writeJsonStorage(LOCAL_CART_KEY, items)
    return item
  },
  update(id, data) {
    const items = localCart.list()
    const next = items.map((item) => (item.id === id ? { ...item, ...data } : item))
    writeJsonStorage(LOCAL_CART_KEY, next)
    return next.find((item) => item.id === id) ?? null
  },
  delete(id) {
    const next = localCart.list().filter((item) => item.id !== id)
    writeJsonStorage(LOCAL_CART_KEY, next)
    return { success: true }
  },
}

function createEntityApi(entityName) {
  const base = () => {
    const { appId } = getFreshAppParams()
    return `/apps/${appId}/entities/${entityName}`
  }

  const withCartFallback = async (request, fallback) => {
    try {
      return await request()
    } catch (error) {
      if (entityName === 'CartItem') {
        return fallback()
      }
      throw error
    }
  }

  return {
    async list(sort, limit, skip, fields) {
      const params = {}
      if (sort) params.sort = sort
      if (limit) params.limit = limit
      if (skip) params.skip = skip
      if (fields) params.fields = Array.isArray(fields) ? fields.join(',') : fields
      return withCartFallback(
        () => apiRequest('GET', base(), { params }),
        () => localCart.list()
      )
    },
    async filter(query, sort, limit, skip, fields) {
      const params = { q: JSON.stringify(query) }
      if (sort) params.sort = sort
      if (limit) params.limit = limit
      if (skip) params.skip = skip
      if (fields) params.fields = Array.isArray(fields) ? fields.join(',') : fields
      return withCartFallback(
        () => apiRequest('GET', base(), { params }),
        () => localCart.list()
      )
    },
    async get(id) {
      return apiRequest('GET', `${base()}/${encodeURIComponent(id)}`)
    },
    async create(data) {
      return withCartFallback(
        () => apiRequest('POST', base(), { body: data }),
        () => localCart.create(data)
      )
    },
    async update(id, data) {
      return withCartFallback(
        () => apiRequest('PUT', `${base()}/${encodeURIComponent(id)}`, { body: data }),
        () => localCart.update(id, data)
      )
    },
    async delete(id) {
      return withCartFallback(
        () => apiRequest('DELETE', `${base()}/${encodeURIComponent(id)}`),
        () => localCart.delete(id)
      )
    },
    subscribe(callback) {
      return subscribeEntityRoom(entityName, callback)
    },
  }
}

const auth = {
  async me() {
    const localUser = readJsonStorage(LOCAL_USER_KEY, null)
    if (localUser) {
      return localUser
    }
    const { appId } = getFreshAppParams()
    return apiRequest('GET', `/apps/${appId}/entities/User/me`)
  },
  redirectToLogin(nextUrl) {
    if (typeof window === 'undefined') {
      throw new Error('redirectToLogin só funciona no browser')
    }
    const { appBaseUrl } = getFreshAppParams()
    const redirectUrl = nextUrl
      ? new URL(nextUrl, window.location.origin).toString()
      : window.location.href
    const hasExternalAuth =
      appBaseUrl && appBaseUrl !== 'null' && appBaseUrl !== 'undefined'
    if (hasExternalAuth) {
      window.location.href = `${appBaseUrl}/login?from_url=${encodeURIComponent(redirectUrl)}`
      return
    }
    window.location.href = `/login?from_url=${encodeURIComponent(redirectUrl)}`
  },
  logout(redirectUrl) {
    if (typeof window === 'undefined') return
    try {
      window.localStorage.removeItem('loja_access_token')
      window.localStorage.removeItem('token')
      window.localStorage.removeItem('base44_access_token')
      window.localStorage.removeItem(LOCAL_USER_KEY)
    } catch {
      /* ignore */
    }
    const { appBaseUrl } = getFreshAppParams()
    const fromUrl = redirectUrl || window.location.href
    if (appBaseUrl && appBaseUrl !== 'null' && appBaseUrl !== 'undefined') {
      window.location.href = `${appBaseUrl}/api/apps/auth/logout?from_url=${encodeURIComponent(fromUrl)}`
    } else {
      window.location.assign('/')
    }
  },
}

export const lojaClient = new Proxy(
  { auth },
  {
    get(target, prop) {
      if (prop === 'auth') return target.auth
      if (typeof prop !== 'string' || prop === 'then' || prop.startsWith('_')) {
        return undefined
      }
      if (prop === 'entities') {
        return new Proxy(
          {},
          {
            get(_, entityName) {
              if (typeof entityName !== 'string' || entityName === 'then') return undefined
              return createEntityApi(entityName)
            },
          }
        )
      }
      return undefined
    },
  }
)
