import { useEffect, useRef, useState } from 'react'
import MemoryCard from '../components/MemoryCard'
import AddMemory from '../components/AddMemory'
import { listMemories, addMemory, deleteMemory } from '../services/memories'

export default function Memories({ userId, isOwner, space = 'personal' }) {
  const [memories, setMemories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [open, setOpen] = useState(null)
  const dialogRef = useRef(null)

  async function load() {
    try {
      setMemories(await listMemories(userId, space))
      setError('')
    } catch (e) {
      console.error(e)
      setError('Could not load memories. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [userId])

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  async function handleAdd(data) {
    const list = data.files.length ? data.files : [null]
    for (const file of list) {
      await addMemory({ title: data.title, date: data.date, collection: data.collection, file, space })
    }
    await load()
    setFilter('all')
    setShowForm(false)
  }

  async function handleDelete(memory) {
    if (!window.confirm('Remove this memory?')) return
    try {
      await deleteMemory(memory)
      await load()
    } catch (e) {
      console.error(e)
      setError('Could not remove it. Please try again.')
    }
  }

  const collections = ['all', ...new Set(memories.map((m) => m.collection))]
  const shown = filter === 'all' ? memories : memories.filter((m) => m.collection === filter)

  return (
    <section className="page" id="memories">
      <div className="page-head">
        <h2>memories</h2>
        {!isOwner && <div className="sticky sm" style={{ background: '#E8DCC6', transform: 'rotate(-2deg)' }}>tap any photo to open it ✧</div>}
        {isOwner && <button className="btn" onClick={() => setShowForm(true)}>add a memory</button>}
      </div>

      {isOwner && showForm && <AddMemory onAdd={handleAdd} onCancel={() => setShowForm(false)} />}
      {error && <p className="error">{error}</p>}

      <div className="chips">
        {collections.map((c) => (
          <button key={c} className={c === filter ? 'chip on' : 'chip'} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <p>loading…</p>
      ) : shown.length === 0 ? (
        <p>{isOwner ? 'Nothing here yet. Add your first memory.' : 'No memories here yet.'}</p>
      ) : (
        <div className="board">
          {shown.map((m, i) => (
            <MemoryCard key={m.id} memory={m} index={i} onDelete={isOwner ? handleDelete : undefined} onOpen={setOpen} />
          ))}
        </div>
      )}
      <dialog
        ref={dialogRef}
        className="lightbox"
        onClose={() => setOpen(null)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(null) }}
      >
        {open && (
          <>
            {open.photoUrl && <img src={open.photoUrl} alt={open.title} />}
            <h3>{open.title}</h3>
            <span className="mono">{open.memory_date || 'no date'} · {open.collection}</span>
            <div><button className="btn btn-ghost" onClick={() => setOpen(null)}>close</button></div>
          </>
        )}
      </dialog>
    </section>
  )
}
