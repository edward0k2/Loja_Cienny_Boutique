import { getFreshAppParams } from '@/lib/app-params'

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.data = data
  }
}

function buildQuery(params) {
  if (!params || typeof params !== 'object') return ''
  const q = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v === undefined || v === null) continue
    q.set(k, String(v))
  }
  const s = q.toString()
  return s ? `?${s}` : ''
}

/**
 * Chamadas à API do app (mesmos caminhos que o antigo cliente embutido usava).
 * @param {string} path - Caminho após `/api`, ex.: `/apps/xyz/entities/Product`
 */
export async function apiRequest(method, path, { params, body, headers: extraHeaders = {} } = {}) {
  if (typeof window === 'undefined') {
    throw new ApiError('API só disponível no browser', 0, null)
  }

  const { appId, token } = getFreshAppParams()
  const query = buildQuery(params)
  const url = `${window.location.origin}/api${path.startsWith('/') ? path : `/${path}`}${query}`

  const headers = {
    Accept: 'application/json',
    'X-App-Id': String(appId ?? ''),
    'X-Origin-URL': window.location.href,
    ...extraHeaders,
  }
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const bearer =
    token ||
    window.localStorage.getItem('loja_access_token') ||
    window.localStorage.getItem('token') ||
    window.localStorage.getItem('base44_access_token')
  if (bearer) {
    headers.Authorization = `Bearer ${bearer}`
  }

  const res = await fetch(url, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })

  const text = await res.text()
  let data = null
  if (text) {
    try {
      data = JSON.parse(text)
    } catch {
      data = { raw: text }
    }
  }

  if (!res.ok) {
    const message = data?.message || data?.detail || res.statusText || 'Request failed'
    throw new ApiError(message, res.status, data)
  }

  return data
}
