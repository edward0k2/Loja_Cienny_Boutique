import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { User, LogIn } from 'lucide-react'
import { toast } from 'sonner'

const LOCAL_USER_KEY = 'loja_demo_user'

export default function Login() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')

  const fromUrl = useMemo(() => {
    const params = new URLSearchParams(window.location.search)
    const url = params.get('from_url')
    if (!url) return '/'
    try {
      const parsed = new URL(url, window.location.origin)
      return `${parsed.pathname}${parsed.search}${parsed.hash}` || '/'
    } catch {
      return '/'
    }
  }, [])

  const handleSubmit = (event) => {
    event.preventDefault()
    const user = {
      id: 'local-demo-user',
      full_name: name.trim() || 'Cliente',
      email: email.trim() || 'cliente@cyenny.local',
    }
    window.localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(user))
    window.localStorage.setItem('loja_access_token', 'local-demo-token')
    toast.success('Login realizado!')
    window.location.assign(fromUrl)
  }

  return (
    <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-sm"
      >
        <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6">
          <User className="w-5 h-5" />
        </div>
        <p className="text-xs font-body font-semibold tracking-[0.3em] text-accent mb-3">
          ACESSO
        </p>
        <h1 className="font-heading text-4xl font-light text-foreground mb-6">
          Entrar na loja
        </h1>

        <label className="block text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mb-2">
          NOME
        </label>
        <input
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40"
          placeholder="Seu nome"
        />

        <label className="block text-xs font-body font-semibold tracking-[0.15em] text-foreground/50 mt-5 mb-2">
          EMAIL
        </label>
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-border bg-background font-body text-sm focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40"
          placeholder="voce@email.com"
        />

        <button
          type="submit"
          className="mt-8 w-full py-4 bg-foreground text-background font-body text-sm font-semibold tracking-[0.15em] rounded-full hover:bg-accent hover:text-accent-foreground transition-all duration-300 flex items-center justify-center gap-2"
        >
          <LogIn className="w-4 h-4" />
          ENTRAR
        </button>

        <Link
          to="/"
          className="mt-4 flex justify-center text-sm font-body text-muted-foreground hover:text-accent transition-colors"
        >
          Voltar para a colecao
        </Link>
      </form>
    </div>
  )
}
