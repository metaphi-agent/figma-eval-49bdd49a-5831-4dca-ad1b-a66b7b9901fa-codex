import * as React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { TextInput } from '../components/ui/TextInput'

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export default function RecoverPage() {
  const navigate = useNavigate()
  const [email, setEmail] = React.useState('example@gmail.com')
  const [touched, setTouched] = React.useState(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const error = !email.trim() ? 'Email is required' : !isEmail(email) ? 'Enter a valid email' : ''

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setTouched(true)
    if (error) return
    setIsSubmitting(true)
    await new Promise((r) => setTimeout(r, 650))
    setIsSubmitting(false)
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-[color:var(--color-bg)]">
      <div className="mx-auto grid min-h-screen place-items-center px-6">
        <div className="surface w-full max-w-[640px] bg-white p-14 text-center">
          <img src="./assets/logo-figma.svg" alt="Base" className="mx-auto h-20 w-20" />
          <h1 className="mt-6 text-2xl font-extrabold">Recover</h1>
          <form onSubmit={onSubmit} className="mx-auto mt-10 max-w-[420px] space-y-6 text-left">
            <TextInput
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              error={touched ? error : ''}
              placeholder="example@gmail.com"
            />
            <Button type="submit" className="w-full justify-center" size="lg" isLoading={isSubmitting}>
              Reset Your Password
            </Button>
          </form>
          <div className="mt-8 text-xs font-semibold text-[color:var(--color-muted)]">
            <Link to="/login" className="font-extrabold text-[color:var(--color-primary)] hover:underline">
              Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

