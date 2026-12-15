import { useState, type FormEvent } from 'react'
import { BookOpen, GraduationCap, KeyRound, ShieldCheck, Sparkles, UserRound } from 'lucide-react'
import { useAuth } from '@/auth/AuthContext'

export function AccountPage() {
  const { login, signup, error: sessionError } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    try {
      if (mode === 'login') await login(email.trim(), password)
      else {
        if (password.length < 8) throw Error('Use a password with at least 8 characters.')
        const needsVerification = await signup(email.trim(), password, name)
        if (needsVerification) {
          setNotice('Check your email to verify your account, then sign in.')
          setMode('login')
          setPassword('')
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong. Please try again.')
    } finally { setBusy(false) }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-10 text-[var(--aurora-text)]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_5%,rgba(139,92,246,0.19),transparent_45%),radial-gradient(ellipse_at_85%_90%,rgba(34,211,238,0.14),transparent_40%)]" />
      <div className="relative w-full max-w-5xl grid overflow-hidden rounded-[2rem] border border-[var(--aurora-border)] aurora-glass-strong shadow-2xl md:grid-cols-2">
        <section className="relative hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-violet-700/35 via-indigo-900/25 to-cyan-700/15">
          <div className="flex items-center gap-3"><div className="p-3 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500"><Sparkles className="text-white" /></div><span className="font-display text-2xl font-bold">Aurora Learn</span></div>
          <div className="space-y-4"><h1 className="font-display text-4xl font-bold leading-tight">A beautiful place to explore, create & learn.</h1><p className="text-[var(--aurora-text-secondary)]">A secure starting point for your AI learning studio.</p><div className="flex flex-col gap-3 text-sm"><p className="flex items-center gap-3"><GraduationCap className="text-cyan-400" /> Student learning workspace</p><p className="flex items-center gap-3"><ShieldCheck className="text-pink-400" /> Admin-managed curriculum</p><p className="flex items-center gap-3"><BookOpen className="text-violet-400" /> Grade and subject catalog</p></div></div>
          <p className="text-xs text-[var(--aurora-text-muted)]">Phase 02 · Supabase authentication</p>
        </section>
        <section className="p-6 sm:p-10 md:p-12">
          <div className="md:hidden mb-7 flex gap-3 items-center"><Sparkles className="text-violet-400" /><strong>Aurora Learn</strong></div>
          <div className="mb-7"><div className="mb-3 inline-flex p-3 rounded-xl bg-violet-500/15"><KeyRound className="text-violet-400" /></div><h2 className="font-display text-3xl font-bold">{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2><p className="mt-2 text-sm text-[var(--aurora-text-secondary)]">{mode === 'login' ? 'Sign in to your learning space.' : 'Student accounts are created with a student role.'}</p></div>
          <div className="mb-5 grid grid-cols-2 rounded-xl bg-white/5 p-1 text-sm"><button type="button" aria-pressed={mode === 'login'} className={`rounded-lg py-2.5 ${mode === 'login' ? 'bg-violet-600 text-white' : ''}`} onClick={() => { setMode('login'); setError('') }}>Sign in</button><button type="button" aria-pressed={mode === 'signup'} className={`rounded-lg py-2.5 ${mode === 'signup' ? 'bg-violet-600 text-white' : ''}`} onClick={() => { setMode('signup'); setError('') }}>Register</button></div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && <label className="block text-sm font-medium">Display name<input required maxLength={80} autoComplete="name" value={name} onChange={e=>setName(e.target.value)} className="mt-2 block w-full h-12 rounded-xl border border-[var(--aurora-border)] bg-white/5 px-4" placeholder="Your display name" /></label>}
            <label className="block text-sm font-medium">Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 block w-full h-12 rounded-xl border border-[var(--aurora-border)] bg-white/5 px-4" placeholder="name@example.com" /></label>
            <label className="block text-sm font-medium">Password<input required minLength={mode === 'signup' ? 8 : undefined} type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 block w-full h-12 rounded-xl border border-[var(--aurora-border)] bg-white/5 px-4" placeholder="••••••••" /></label>
            {(error || sessionError) && <div role="alert" className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-sm text-rose-300">{error || sessionError}</div>}
            {notice && <div role="status" className="rounded-xl border border-cyan-400/30 bg-cyan-500/10 p-3 text-sm">{notice}</div>}
            <button disabled={busy} type="submit" className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-600 font-semibold text-white shadow-lg disabled:opacity-50">{busy ? 'Please wait…' : mode === 'login' ? 'Sign in' : 'Register as student'}<UserRound className="h-4 w-4" /></button>
          </form>
          <p className="mt-7 text-xs leading-relaxed text-[var(--aurora-text-muted)]">Admin accounts are assigned securely in the database by the project owner. Never share passwords with anyone.</p>
        </section>
      </div>
    </div>
  )
}
