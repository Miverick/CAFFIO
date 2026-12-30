import { useEffect } from 'react'
import App from '../App'
import { configError } from '../services/supabase'
import AuthProvider from './AuthProvider'
import { AuthLayout, ForgotPassword, Login, Register, ResetPassword } from './AuthPages'
import { useAuth } from './useAuth'
import { navigate, usePath } from './router'

function Routes() {
  const { session, loading } = useAuth()
  const path = usePath()

  let target = path
  if (path !== '/reset-password') {
    if (session) target = '/dashboard'
    else if (path !== '/forgot-password' && path !== '/register') target = '/login'
  }

  useEffect(() => {
    if (!loading && target !== path) navigate(target, { replace: true })
  }, [loading, target, path])

  // Render nothing protected until the stored session has been checked.
  if (loading || target !== path) {
    return <p role="status" className="p-10 text-center text-sm">Loading…</p>
  }
  if (path === '/dashboard') return <App />
  if (path === '/forgot-password') return <ForgotPassword />
  if (path === '/reset-password') return <ResetPassword />
  if (path === '/register') return <Register />
  return <Login />
}

export default function Root() {
  useEffect(() => {
    document.documentElement.classList.toggle('dark', localStorage.getItem('caffio-theme') === 'dark')
  }, [])

  if (configError) {
    return <AuthLayout title="Setup needed" subtitle={configError} />
  }
  return (
    <AuthProvider>
      <Routes />
    </AuthProvider>
  )
}