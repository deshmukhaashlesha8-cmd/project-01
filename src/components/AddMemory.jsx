import { useState } from 'react'

export default function AddMemory({ onAdd, onCancel }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [collection, setCollection] = useState('')
  const [photo, setPhoto] = useState('')
  const [error, setError] = useState('')

  function handleFile(e) {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = () => setPhoto(reader.result)
      reader.readAsDataURL(file)
    }
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Please add a title first')
      return
    }
    onAdd({
      title: title.trim(),
      date: date.trim() || 'just now',
      collection: (collection.trim() || 'moments').toLowerCase(),
      photo,
      emoji: '✨',
      height: 200,
    })
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" aria-label="Title" />
      <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="When? e.g. Dec 2026" aria-label="Date" />
      <input value={collection} onChange={(e) => setCollection(e.target.value)} placeholder="Collection (moments, friends, trips)" aria-label="Collection" />
      <input type="file" accept="image/*" onChange={handleFile} aria-label="Photo" />
      {error && <p className="error">{error}</p>}
      <div className="row">
        <button className="btn" type="submit">save memory</button>
        <button className="btn btn-ghost" type="button" onClick={onCancel}>cancel</button>
      </div>
    </form>
  )
}