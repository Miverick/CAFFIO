import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// Refuse secret keys: anything in a VITE_ variable is shipped to the browser.
function isSecretKey(key) {
  if (key.startsWith('sb_secret_')) return true
  try {
    const part = key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(part)).role === 'service_role'
  } catch {
    return false
  }
}

export const configError =
  !supabaseUrl || !supabaseKey
    ? 'Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env, then restart the dev server.'
    : isSecretKey(supabaseKey)
      ? 'A secret or service_role key is set. Replace it with the publishable key and rotate the exposed key.'
      : ''

export const supabase = configError
  ? null
  : createClient(supabaseUrl, supabaseKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    })