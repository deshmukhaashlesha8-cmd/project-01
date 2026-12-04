import { supabase } from './supabase'

export async function getWishBySlug(slug) {
  const { data, error } = await supabase.from('wish_universes').select('*').eq('slug', slug.toLowerCase()).maybeSingle()
  if (error) throw error
  return data ? { ...data, username: data.slug } : null
}

export async function getMyWish(userId) {
  const { data, error } = await supabase.from('wish_universes').select('*').eq('id', userId).maybeSingle()
  if (error) throw error
  return data
}

export async function createWish({ slug, universe_name, recipient }) {
  const { error } = await supabase
    .from('wish_universes')
    .insert({ slug, universe_name, recipient, tagline: `for ${recipient} ✦` })
  if (error) throw error
}
