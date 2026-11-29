import { useState } from 'react'

const MAX_MB = 5

export default function AddMemory({ onAdd, onCancel }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [collection, setCollection] = useState('')
  const [file, setFile] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function handleFile(e) {
    const picked = e.target.files[0]
    if (!picked) return
    if (!picked.type.startsWith('image/')) {
      setError('Please pick an image file')
      e.target.value = ''
      return
    }
    if (picked.size > MAX_MB * 1024 * 1024) {
      setError(`Photo is too big. Please pick one under ${MAX_MB} MB`)
      e.target.value = ''
      return
    }
    setError('')
    setFile(picked)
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
        file,
      })
    } catch (err) {
      console.error(err)
      setError('Could not save. Please try again')
      setBusy(false)
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" aria-label="Title" maxLength={120} />
      <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="When? e.g. Dec 2026" aria-label="Date" />
      <input value={collection} onChange={(e) => setCollection(e.target.value)} placeholder="Collection (moments, friends, trips)" aria-label="Collection" />
      <input type="file" accept="image/*" onChange={handleFile} aria-label="Photo" />
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" type="submit" disabled={busy}>{busy ? 'saving…' : 'save memory'}</button>
        <button className="btn btn-ghost" type="button" onClick={onCancel} disabled={busy}>cancel</button>
      </div>
    </form>
  )
}