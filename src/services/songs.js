import { supabase } from './supabase'

export async function listSongs(userId) {
  const { data, error } = await supabase
    .from('songs')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function addSong({ title, artist, url }) {
  let link = url.trim()
  if (link && !/^https?:\/\//i.test(link)) link = 'https://' + link
  const { error } = await supabase
    .from('songs')
    .insert({ title: title.trim(), artist: artist.trim(), url: link })
  if (error) throw error
}

export async function deleteSong(id) {
  const { error } = await supabase.from('songs').delete().eq('id', id)
  if (error) throw error
}
