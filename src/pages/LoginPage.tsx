import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/blocks/AuthShell'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { TextInput } from '../components/ui/TextInput'
import { cn } from '../lib/cn'

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = React.useState('example@gmail.com')
  const [password, setPassword] = React.useState('password')
  const [remember, setRemember] = React.useState(false)
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string>('')

  const errors = {
    email: !email.trim() ? 'Email is required' : !isEmail(email) ? 'Enter a valid email' : '',
    password: !password.trim() ? 'Password is required' : password.length < 6 ? 'Minimum 6 characters' : '',
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ email: true, password: true })
    setError('')
    if (errors.email || errors.password) return

    try {
      setIsSubmitting(true)
      await new Promise((r) => setTimeout(r, 650))
      if (!remember) localStorage.removeItem('demo_auth')
      else localStorage.setItem('demo_auth', '1')
      navigate('/')
    } catch {
      setError('Something went wrong. Try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthShell title="Log in" illustrationSrc="./assets/images/illustration-login.svg">
      <div className="grid grid-cols-2 gap-4">
        <button className="h-12 rounded-xl bg-[#F4F5F7] text-sm font-bold text-[color:var(--color-text)]/80 hover:bg-[#ECEEF2] transition-colors duration-150">
          Google
        </button>
        <button className="h-12 rounded-xl bg-[#F4F5F7] text-sm font-bold text-[color:var(--color-text)]/80 hover:bg-[#ECEEF2] transition-colors duration-150">
          Facebook
        </button>
      </div>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-[color:var(--color-border)]" />
        <div className="text-xs font-extrabold text-[color:var(--color-muted)]">Or</div>
        <div className="h-px flex-1 bg-[color:var(--color-border)]" />
      </div>

      <form onSubmit={onSubmit} className="space-y-5">
        <TextInput
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={touched.email ? errors.email : ''}
          placeholder="example@gmail.com"
        />
        <TextInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password ? errors.password : ''}
          placeholder="••••••••"
        />

        <div className="flex items-center justify-between">
          <Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} label="Remember me" />
          <Link to="/recover" className="text-xs font-extrabold text-[color:var(--color-primary)] hover:underline">
            Reset Password?
          </Link>
        </div>

        {error ? <div className="rounded-xl bg-[#FCE8EA] px-4 py-3 text-sm font-semibold text-[color:var(--color-red)]">{error}</div> : null}

        <Button type="submit" className={cn('w-full justify-center')} size="lg" isLoading={isSubmitting}>
          Log in
        </Button>

        <div className="text-center text-xs font-semibold text-[color:var(--color-muted)]">
          Don&apos;t have account yet?{' '}
          <Link to="/signup" className="font-extrabold text-[color:var(--color-primary)] hover:underline">
            New Account
          </Link>
        </div>
      </form>
    </AuthShell>
  )
}

