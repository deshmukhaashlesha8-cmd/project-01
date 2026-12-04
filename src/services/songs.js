import { supabase } from './supabase'

export async function listSongs(userId, space = 'personal') {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('user_id', userId)
    .eq('space', space)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function addSong({ title, artist, url, space = 'personal' }) {
  let link = url.trim()
  if (link && !/^https?:\/\//i.test(link)) link = 'https://' + link
  const { error } = await supabase
    .from('songs')
    .insert({ title: title.trim(), artist: artist.trim(), url: link, space })
  if (error) throw error
}

export async function deleteSong(id) {
  const { error } = await supabase.from('songs').delete().eq('id', id)
  if (error) throw error
}
