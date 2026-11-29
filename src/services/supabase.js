import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
)

// Temporary test: remove these 2 lines after it works
supabase.auth.getSession().then(() => console.log('supabase connected'))