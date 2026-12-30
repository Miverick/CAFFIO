import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import { AuthContext } from './useAuth'
import { navigate } from './router'

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true
    const apply = (next) => {
      if (!active) return
      setSession(next)
      setLoading(false)
    }

    const { data } = supabase.auth.onAuthStateChange((event, next) => {
      apply(next)
      if (event === 'PASSWORD_RECOVERY') navigate('/reset-password', { replace: true })
    })
    supabase.auth.getSession().then(({ data }) => apply(data.session), () => apply(null))

    return () => {
      active = false
      data.subscription.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    const { error } = await supabase.auth.signOut()
    if (error) window.alert(`Sign out failed: ${error.message}`)
  }

  return (
    <AuthContext.Provider value={{ session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}