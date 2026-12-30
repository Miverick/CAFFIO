import { useState } from 'react'
import { Coffee, Eye, EyeOff } from 'lucide-react'
import { supabase } from '../services/supabase'
import { useAuth } from './useAuth'
import { navigate } from './router'

const inputClass =
  'w-full rounded-xl border border-[var(--border-color)] bg-[var(--surface-bg)] px-4 py-3 text-base text-[var(--text-primary)] outline-none focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/25'
const buttonClass =
  'w-full rounded-xl bg-[#76533d] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#5d402f] disabled:cursor-wait disabled:opacity-60'
const linkClass = 'text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline'

export function AuthLayout({ title, subtitle, children }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <aside className="flex items-center gap-3 bg-[#35251e] px-6 py-5 text-[#faf8f4] lg:flex-col lg:items-start lg:justify-between lg:p-14">
        <span className="flex items-center gap-3 text-xl font-semibold">
          <Coffee size={24} strokeWidth={1.7} /> CAFFIO.
        </span>
        <p className="hidden max-w-md font-['Playfair_Display'] text-5xl leading-tight lg:block">
          Your next favorite café is waiting.
        </p>
        <span className="hidden lg:block" />
      </aside>
      <section className="flex items-start justify-center px-6 py-12 lg:items-center">
        <div className="w-full max-w-sm">
          <h1 className="m-0 text-3xl font-semibold">{title}</h1>
          <p className="mb-8 mt-2 text-sm text-[var(--text-secondary)]">{subtitle}</p>
          {children}
        </div>
      </section>
    </main>
  )
}

function Field({ label, error, id, type = 'text', ...props }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  return (
    <div className="mb-5">
      <label htmlFor={id} className="mb-2 block text-sm font-medium">{label}</label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={isPassword && visible ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${inputClass} ${isPassword ? 'pr-12' : ''}`}
          {...props}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[var(--text-secondary)]"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  )
}

const emailError = (email) =>
  !email ? 'Enter your email.' : /^\S+@\S+\.\S+$/.test(email) ? '' : 'Enter a valid email address.'

function friendly(error) {
  if (error.code === 'invalid_credentials') return 'Incorrect email or password.'
  if (error.code === 'email_not_confirmed') return 'Confirm your email before signing in.'
  if (error.status === 429) return 'Too many attempts. Wait a moment and try again.'
  if (error.name === 'AuthRetryableFetchError') return 'Cannot reach the server. Check your connection.'
  return error.message
}

// Shared submit handling: validate, call Supabase, report the outcome.
function useSubmit(validate, action) {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState(null)
  const [busy, setBusy] = useState(false)

  const onSubmit = async (event) => {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.currentTarget))
    if (values.email) values.email = values.email.trim()
    const found = validate(values)
    setErrors(found)
    setStatus(null)
    if (Object.values(found).some(Boolean)) return

    setBusy(true)
    try {
      const { error, message } = await action(values)
      if (error) setStatus({ isError: true, text: friendly(error) })
      else if (message) setStatus({ text: message })
    } catch (error) {
      setStatus({ isError: true, text: friendly(error) })
    } finally {
      setBusy(false)
    }
  }

  const notice = status && (
    <p
      role={status.isError ? 'alert' : 'status'}
      className={`mb-5 rounded-xl border px-4 py-3 text-sm ${status.isError ? 'border-red-500/50 text-red-600' : 'border-[var(--accent)]'}`}
    >
      {status.text}
    </p>
  )
  return { errors, busy, notice, onSubmit }
}

export function Login() {
  const { errors, busy, notice, onSubmit } = useSubmit(
    ({ email, password }) => ({
      email: emailError(email),
      password: password ? '' : 'Enter your password.'
    }),
    ({ email, password }) => supabase.auth.signInWithPassword({ email, password })
  )
  return (
    <AuthLayout title="Sign in" subtitle="Use your Caffio email and password.">
      <form onSubmit={onSubmit} noValidate>
        {notice}
        <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
        <Field id="password" label="Password" type="password" autoComplete="current-password" error={errors.password} />
        <button className={buttonClass} disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
      <button type="button" className={`${linkClass} mt-5`} onClick={() => navigate('/forgot-password')}>
        Forgot password?
      </button>
      <button type="button" className={`${linkClass} ml-6`} onClick={() => navigate('/register')}>
        Create account
      </button>
    </AuthLayout>
  )
}

export function Register() {
  const { errors, busy, notice, onSubmit } = useSubmit(
    ({ email, password, confirm }) => ({
      email: emailError(email),
      password: password?.length >= 8 ? '' : 'Use at least 8 characters.',
      confirm: password === confirm ? '' : 'Passwords do not match.'
    }),
    async ({ email, password }) => {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/dashboard` }
      })
      return { error, message: 'Check your email to confirm your account. If you already have one, sign in.' }
    }
  )
  return (
    <AuthLayout title="Create account" subtitle="Sign up with your email and a password.">
      <form onSubmit={onSubmit} noValidate>
        {notice}
        <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
        <Field id="password" label="Password" type="password" autoComplete="new-password" error={errors.password} />
        <Field id="confirm" label="Confirm password" type="password" autoComplete="new-password" error={errors.confirm} />
        <button className={buttonClass} disabled={busy}>{busy ? 'Creating…' : 'Create account'}</button>
      </form>
      <button type="button" className={`${linkClass} mt-5`} onClick={() => navigate('/login')}>
        Already have an account? Sign in
      </button>
    </AuthLayout>
  )
}

export function ForgotPassword() {
  const { errors, busy, notice, onSubmit } = useSubmit(
    ({ email }) => ({ email: emailError(email) }),
    async ({ email }) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`
      })
      return { error, message: 'If that email has an account, a reset link is on its way.' }
    }
  )
  return (
    <AuthLayout title="Reset your password" subtitle="We will email you a reset link.">
      <form onSubmit={onSubmit} noValidate>
        {notice}
        <Field id="email" label="Email" type="email" autoComplete="email" error={errors.email} />
        <button className={buttonClass} disabled={busy}>{busy ? 'Sending…' : 'Send reset link'}</button>
      </form>
      <button type="button" className={`${linkClass} mt-5`} onClick={() => navigate('/login')}>
        Back to sign in
      </button>
    </AuthLayout>
  )
}

export function ResetPassword() {
  const { session } = useAuth()
  const { errors, busy, notice, onSubmit } = useSubmit(
    ({ password, confirm }) => ({
      password: password?.length >= 8 ? '' : 'Use at least 8 characters.',
      confirm: password === confirm ? '' : 'Passwords do not match.'
    }),
    async ({ password }) => {
      const { error } = await supabase.auth.updateUser({ password })
      if (!error) navigate('/dashboard', { replace: true })
      return { error }
    }
  )

  if (!session) {
    return (
      <AuthLayout title="Link not valid" subtitle="This reset link has expired or was already used.">
        <button type="button" className={buttonClass} onClick={() => navigate('/forgot-password')}>
          Request a new link
        </button>
      </AuthLayout>
    )
  }
  return (
    <AuthLayout title="Choose a new password" subtitle={session.user.email}>
      <form onSubmit={onSubmit} noValidate>
        {notice}
        <Field id="password" label="New password" type="password" autoComplete="new-password" error={errors.password} />
        <Field id="confirm" label="Confirm password" type="password" autoComplete="new-password" error={errors.confirm} />
        <button className={buttonClass} disabled={busy}>{busy ? 'Saving…' : 'Save password'}</button>
      </form>
    </AuthLayout>
  )
}