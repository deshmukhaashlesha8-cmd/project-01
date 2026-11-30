import { supabase } from './supabase'

// shrink photos in the browser so storage lasts longer
function shrink(file, max = 1600) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      c.toBlob((b) => resolve(b || file), 'image/jpeg', 0.82)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      resolve(file)
    }
    img.src = url
  })
}

// only the memories of ONE universe (the owner's user id)
export async function listMemories(userId) {
  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .eq('user_id', userId)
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
    const body = await shrink(file)
    const ext = body === file
      ? file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
      : 'jpg'
    photo_path = `${userData.user.id}/${crypto.randomUUID()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(photo_path, body, { contentType: body.type || file.type })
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
