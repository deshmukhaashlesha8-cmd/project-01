import { useState } from 'react'

const MAX_MB = 30 // photos are shrunk before upload, so big phone photos are fine
const MAX_FILES = 10

export default function AddMemory({ onAdd, onCancel }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [collection, setCollection] = useState('')
  const [files, setFiles] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleFiles(e) {
    const picked = Array.from(e.target.files || [])
    if (!picked.length) return
    const reset = (msg) => {
      setError(msg)
      setFiles([])
      e.target.value = ''
    }
    if (picked.length > MAX_FILES) return reset(`Pick up to ${MAX_FILES} photos at a time`)
    for (const f of picked) {
      const ok = f.type.startsWith('image/') || /\.(jpe?g|png|webp|gif|heic|heif|avif)$/i.test(f.name)
      if (!ok) return reset('Please pick image files only')
      if (f.size > MAX_MB * 1024 * 1024) return reset(`A photo is too big. Please pick ones under ${MAX_MB} MB`)
    }
    setError('')
    setFiles(picked)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please add a title first')
      return
    }
    setBusy(true)
    setError('')
    try {
      await onAdd({
        title: title.trim(),
        date: date.trim(),
        collection: (collection.trim() || 'moments').toLowerCase(),
        files,
      })
    } catch (err) {
      console.error(err)
      setError(err?.message ? 'Could not save: ' + err.message : 'Could not save. Please try again')
      setBusy(false)
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title (used for every photo you add)" aria-label="Title" maxLength={120} />
      <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="When? e.g. Dec 2026" aria-label="Date" />
      <input value={collection} onChange={(e) => setCollection(e.target.value)} placeholder="Collection (moments, friends, trips)" aria-label="Collection" />
      <input type="file" accept="image/*" multiple onChange={handleFiles} aria-label="Photos" />
      {files.length > 1 && <span className="mono">{files.length} photos selected</span>}
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" type="submit" disabled={busy}>{busy ? 'saving…' : 'save memory'}</button>
        <button className="btn btn-ghost" type="button" onClick={onCancel} disabled={busy}>cancel</button>
      </div>
    </form>
  )
}
