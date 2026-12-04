import { supabase } from './supabase'

export async function listItems(userId, space = 'personal') {
  const { data, error } = await supabase
    .from('board_items').select('*').eq('user_id', userId).eq('space', space).order('created_at')
  if (error) throw error
  const paths = data.filter((i) => i.kind === 'photo').map((i) => i.content)
  const urls = {}
  if (paths.length) {
    const { data: signed, error: e2 } = await supabase.storage.from('photos').createSignedUrls(paths, 3600)
    if (e2) throw e2
    signed.forEach((s) => { if (s.signedUrl) urls[s.path] = s.signedUrl })
  }
  return data.map((i) => ({ ...i, url: urls[i.content] || null }))
}

export async function addItem(item) {
  const { data, error } = await supabase.from('board_items').insert(item).select().single()
  if (error) throw error
  return data
}

export async function updateItem(id, patch) {
  const { error } = await supabase.from('board_items').update(patch).eq('id', id)
  if (error) throw error
}

export async function removeItem(id) {
  const { error } = await supabase.from('board_items').delete().eq('id', id)
  if (error) throw error
}
