import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthShell } from '../components/blocks/AuthShell'
import { Button } from '../components/ui/Button'
import { Checkbox } from '../components/ui/Checkbox'
import { TextInput } from '../components/ui/TextInput'

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function SignupPage() {
  const navigate = useNavigate()
  const [fullName, setFullName] = React.useState('Jiangyu')
  const [email, setEmail] = React.useState('example@gmail.com')
  const [username, setUsername] = React.useState('johnkevine4362')
  const [password, setPassword] = React.useState('password')
  const [agree, setAgree] = React.useState(false)
  const [touched, setTouched] = React.useState<Record<string, boolean>>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const errors = {
    fullName: !fullName.trim() ? 'Full name is required' : '',
    email: !email.trim() ? 'Email is required' : !isEmail(email) ? 'Enter a valid email' : '',
    username: !username.trim() ? 'Username is required' : username.length < 4 ? 'Minimum 4 characters' : '',
    password: !password.trim() ? 'Password is required' : password.length < 6 ? 'Minimum 6 characters' : '',
    agree: !agree ? 'You must accept the terms' : '',
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched({ fullName: true, email: true, username: true, password: true, agree: true })
    if (Object.values(errors).some(Boolean)) return
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 650))
    setIsSubmitting(false)
    navigate('/confirm')
  }

  return (
    <AuthShell title="Sign Up" illustrationSrc="./assets/images/illustration-signup.svg">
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
          label="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, fullName: true }))}
          error={touched.fullName ? errors.fullName : ''}
        />
        <TextInput
          label="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          error={touched.email ? errors.email : ''}
        />
        <TextInput
          label="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, username: true }))}
          error={touched.username ? errors.username : ''}
        />
        <TextInput
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          error={touched.password ? errors.password : ''}
        />

        <div>
          <Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          <div className="mt-2 text-xs font-semibold text-[color:var(--color-muted)]">
            By creating an account you agree to the{' '}
            <a className="font-extrabold text-[color:var(--color-primary)] hover:underline" href="#">
              terms of use
            </a>{' '}
            and our{' '}
            <a className="font-extrabold text-[color:var(--color-primary)] hover:underline" href="#">
              privacy policy
            </a>
            .
          </div>
          {touched.agree && errors.agree ? <div className="mt-2 text-xs font-semibold text-[color:var(--color-red)]">{errors.agree}</div> : null}
        </div>

        <Button type="submit" className="w-full justify-center" size="lg" isLoading={isSubmitting}>
          Create account
        </Button>

        <div className="text-center text-xs font-semibold text-[color:var(--color-muted)]">
          Already have an account?{' '}
          <Link to="/login" className="font-extrabold text-[color:var(--color-primary)] hover:underline">
            Log in
          </Link>
        </div>
      </form>
    </AuthShell>
  )
}

