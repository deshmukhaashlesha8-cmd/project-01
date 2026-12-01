import { useState } from 'react'
import { setAvatar } from '../services/avatar'

export default function AvatarPicker({ profile, src, onChange }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function pick(e) {
    const f = e.target.files?.[0]
    e.target.value = ''
    if (!f) return
    if (!f.type.startsWith('image/') && !/\.(jpe?g|png|webp|heic|heif)$/i.test(f.name)) {
      setError('Please pick an image')
      return
    }
    setBusy(true)
    setError('')
    try {
      onChange(await setAvatar(profile.id, f, profile.avatar_path))
    } catch (err) {
      console.error(err)
      setError(err?.message ? 'Could not save: ' + err.message : 'Could not save the photo')
    }
    setBusy(false)
  }

  return (
    <div className="vis-bar">
      <span className="mono">profile photo</span>
      <div className="avatar-row">
        {src ? <img className="avatar sm" src={src} alt="Your profile" /> : <div className="avatar sm empty">✦</div>}
        <label className="btn btn-ghost btn-small">
          {busy ? 'saving…' : 'change photo'}
          <input type="file" accept="image/*" onChange={pick} hidden disabled={busy} />
        </label>
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  )
}
