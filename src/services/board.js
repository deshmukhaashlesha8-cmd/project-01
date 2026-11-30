import { supabase } from './supabase'

export async function listItems(userId) {
  const { data, error } = await supabase
    .from('board_items').select('*').eq('user_id', userId).order('created_at')
  if (error) throw error
  return data
}

export async function addItem({ kind, content, x, y, rotation, color }) {
  const { data, error } = await supabase
    .from('board_items').insert({ kind, content, x, y, rotation, color }).select().single()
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
