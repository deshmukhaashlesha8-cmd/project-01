import { supabase } from './supabase'

// shrink photos in the browser so big phone photos upload fast
async function decode(file) {
  if (window.createImageBitmap) {
    try {
      return await createImageBitmap(file)
    } catch {
      /* fall back to <img> below */
    }
  }
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      resolve(img)
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('decode failed'))
    }
    img.src = url
  })
}

async function shrink(file, max = 1600) {
  try {
    const img = await decode(file)
    const k = Math.min(1, max / Math.max(img.width, img.height))
    const c = document.createElement('canvas')
    c.width = Math.round(img.width * k)
    c.height = Math.round(img.height * k)
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
    if (img.close) img.close()
    const blob = await new Promise((res) => c.toBlob(res, 'image/jpeg', 0.82))
    return blob || file
  } catch {
    return file
  }
}

// only the memories of ONE universe (the owner's user id)
export async function listMemories(userId, space = 'personal') {
  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .eq('user_id', userId)
    .eq('space', space)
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

export async function addMemory({ title, date, collection, file, space = 'personal' }) {
  let photo_path = null
  if (file) {
    try {
      await file.slice(0, 1).arrayBuffer() // fails if the phone cannot actually read this file
    } catch {
      throw new Error('Could not read this photo. Pick one saved on your phone, not a cloud-only one')
    }
    const { data: userData } = await supabase.auth.getUser()
    const body = await shrink(file)
    if (body === file) {
      if (/heic|heif/i.test(file.type + file.name)) {
        throw new Error('HEIC photos are not supported here. Pick a JPEG, or set your camera to "Most Compatible"')
      }
      if (file.size > 8 * 1024 * 1024) {
        throw new Error('This photo could not be processed. Try a smaller one')
      }
    }
    const ext = body === file
      ? file.name.split('.').pop().toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg'
      : 'jpg'
    photo_path = `${userData.user.id}${space === 'wish' ? '/wish' : ''}/${crypto.randomUUID()}.${ext}`
    const { error: uploadError } = await supabase.storage
      .from('photos')
      .upload(photo_path, body, { contentType: body.type || file.type })
    if (uploadError) throw uploadError
  }
  const { error } = await supabase
    .from('memories')
    .insert({ title, memory_date: date, collection, photo_path, space })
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
