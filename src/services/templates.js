import { supabase } from './supabase'

// replaces the board, tagline, about text and colors of ONE space. Memories and songs stay.
export async function applyTemplate(userId, tpl, space = 'personal') {
  const { error: e1 } = await supabase.from('board_items').delete().eq('user_id', userId).eq('space', space)
  if (e1) throw e1
  const rows = tpl.items.map((i) => ({
    kind: i.kind, content: i.content, x: i.x, y: i.y, space,
    rotation: i.rotation ?? 0, scale: i.scale ?? 1, color: i.color || '#F2D5CE',
  }))
  const { error: e2 } = await supabase.from('board_items').insert(rows)
  if (e2) throw e2
  const table = space === 'wish' ? 'wish_universes' : 'profiles'
  const { error: e3 } = await supabase
    .from(table).update({ theme: tpl.theme, tagline: tpl.tagline, about: tpl.about }).eq('id', userId)
  if (e3) throw e3
}

export async function markInterest(templateId) {
  const { error } = await supabase.from('template_interest').insert({ template_id: templateId })
  if (error && error.code !== '23505') throw error
}
