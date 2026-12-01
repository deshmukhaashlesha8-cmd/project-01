import { supabase } from './supabase'

export async function getProfileByUsername(username) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username.toLowerCase())
    .maybeSingle()
  if (error) throw error
  return data
}

export async function getMyProfile(userId) {
  const { data, error } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle()
  if (error) throw error
  return data
}

export async function usernameTaken(name) {
  const { data, error } = await supabase.rpc('username_taken', { name })
  if (error) throw error
  return data
}

export async function updateVisibility(userId, visibility) {
  const { error } = await supabase.from('profiles').update({ visibility }).eq('id', userId)
  if (error) throw error
}

export async function updateProfile(userId, { universe_name, tagline, about }) {
  const { error } = await supabase
    .from('profiles')
    .update({ universe_name, tagline, about })
    .eq('id', userId)
  if (error) throw error
}

export async function updateTheme(userId, theme) {
  const { error } = await supabase.from('profiles').update({ theme }).eq('id', userId)
  if (error) throw error
}

export async function listPublicUniverses() {
  const { data, error } = await supabase
    .from('profiles')
    .select('username, universe_name, tagline, theme')
    .eq('visibility', 'public')
    .order('created_at', { ascending: false })
    .limit(60)
  if (error) throw error
  return data
}
