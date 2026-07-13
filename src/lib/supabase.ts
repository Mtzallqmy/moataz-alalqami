// Supabase Client Setup (Ready for Production)
// Install: npm install @supabase/supabase-js

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || ''
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
})

// Example: Save encrypted provider (in production, do encryption on Edge Function or server)
export async function saveProviderSecure(provider: any, userId: string) {
  // TODO: In production, call a Supabase Edge Function that encrypts the API key with ENCRYPTION_KEY
  // and stores it in the `providers` table with RLS.
  console.log('Saving provider securely (demo mode - localStorage still used)')
  return { success: true }
}

// Future: Replace localStorage providers with Supabase queries
export async function getUserProviders(userId: string) {
  // const { data } = await supabase.from('providers').select('*').eq('user_id', userId)
  // return data
  return [] // placeholder
}
