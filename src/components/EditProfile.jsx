import { useState } from 'react'
import { updateProfile } from '../services/universe'

export default function EditProfile({ profile, onSaved, table = 'profiles' }) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [tagline, setTagline] = useState('')
  const [about, setAbout] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  function start() {
    setName(profile.universe_name)
    setTagline(profile.tagline)
    setAbout(profile.about)
    setError('')
    setOpen(true)
  }

  async function save(e) {
    e.preventDefault()
    const patch = { universe_name: name.trim(), tagline: tagline.trim(), about: about.trim() }
    if (!patch.universe_name) {
      setError('Give your universe a name')
      return
    }
    setBusy(true)
    setError('')
    try {
      await updateProfile(profile.id, patch, table)
      onSaved(patch)
      setOpen(false)
    } catch (err) {
      console.error(err)
      setError('Could not save. Please try again')
    }
    setBusy(false)
  }

  if (!open) {
    return (
      <div className="edit-bar">
        <button className="link vis-copy" onClick={start}>edit my universe</button>
      </div>
    )
  }

  return (
    <form className="add-form edit-bar" onSubmit={save}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Universe name" aria-label="Universe name" maxLength={40} />
      <input value={tagline} onChange={(e) => setTagline(e.target.value)} placeholder="Tagline (a short line above your name)" aria-label="Tagline" maxLength={60} />
      <textarea value={about} onChange={(e) => setAbout(e.target.value)} placeholder="About you" aria-label="About you" maxLength={500} />
      <span className="mono">{about.length}/500</span>
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" type="submit" disabled={busy}>{busy ? 'saving…' : 'save'}</button>
        <button className="btn btn-ghost" type="button" onClick={() => setOpen(false)} disabled={busy}>cancel</button>
      </div>
    </form>
  )
}
