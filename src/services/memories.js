import { supabase } from './supabase'

export async function listMemories() {
  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) throw error

  const paths = data.filter((m) => m.photo_path).map((m) => m.photo_path)
  const urls = {}
  if (paths.length) {
    const { data: signed, error: signError } = await supabase.storage
      .from('photos')
      .createSignedUrls(paths, 3600)
    if (signError) throw signError
    signed.forEach((s) => {
      if (s.signedUrl) urls[s.path] = s.signedUrl
    })
  }
  return data.map((m) => ({ ...m, photoUrl: m.photo_path ? urls[m.photo_path] : null }))
}

export async function addMemory({ title, date, collection, file }) {
  let photo_path = null
  if (file) {
    const { data: userData } = await supabase.auth.getUser()
    const ext = file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
    photo_path = `${userData.user.id}/${crypto.randomUUID()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(photo_path, file, { contentType: file.type })
    if (uploadError) throw uploadError
  }
  const { error } = await supabase
    .from('memories')
    .insert({ title, memory_date: date, collection, photo_path })
  if (error) {
    if (photo_path) await supabase.storage.from('photos').remove([photo_path])
    throw error
  }
}

export async function deleteMemory(memory) {
  const { error } = await supabase.from('memories').delete().eq('id', memory.id)
  if (error) throw error
  if (memory.photo_path) {
    await supabase.storage.from('photos').remove([memory.photo_path])
  }
}