import { supabase } from './supabase'

async function squareJpeg(file, size = 512) {
  const img = await (window.createImageBitmap
    ? createImageBitmap(file)
    : new Promise((res, rej) => {
        const u = URL.createObjectURL(file)
        const i = new Image()
        i.onload = () => { URL.revokeObjectURL(u); res(i) }
        i.onerror = () => rej(new Error('Could not read this photo'))
        i.src = u
      }))
  const s = Math.min(img.width, img.height)
  const c = document.createElement('canvas')
  c.width = c.height = size
  c.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size)
  const blob = await new Promise((r) => c.toBlob(r, 'image/jpeg', 0.85))
  if (!blob) throw new Error('Could not process this photo')
  return blob
}

export async function setAvatar(userId, file, oldPath) {
  const blob = await squareJpeg(file)
  const path = `${userId}/avatar-${crypto.randomUUID()}.jpg`
  const { error: upErr } = await supabase.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg' })
  if (upErr) throw upErr
  const { error } = await supabase.from('profiles').update({ avatar_path: path }).eq('id', userId)
  if (error) {
    await supabase.storage.from('photos').remove([path])
    throw error
  }
  if (oldPath) await supabase.storage.from('photos').remove([oldPath])
  return path
}

export async function avatarUrl(path) {
  if (!path) return null
  const { data, error } = await supabase.storage.from('photos').createSignedUrl(path, 3600)
  return error ? null : data.signedUrl
}
