import { useEffect, useState } from 'react'
import MemoryCard from '../components/MemoryCard'
import AddMemory from '../components/AddMemory'
import { listMemories, addMemory, deleteMemory } from '../services/memories'

export default function Memories() {
  const [memories, setMemories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)

  async function load() {
    try {
      setMemories(await listMemories())
      setError('')
    } catch (e) {
      console.error(e)
      setError('Could not load your memories. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  async function handleAdd(data) {
    await addMemory(data)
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
        <button className="btn" onClick={() => setShowForm(true)}>add a memory</button>
      </div>

      {showForm && <AddMemory onAdd={handleAdd} onCancel={() => setShowForm(false)} />}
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
        <p>Nothing here yet. Add your first memory.</p>
      ) : (
        <div className="board">
          {shown.map((m, i) => (
            <MemoryCard key={m.id} memory={m} index={i} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </section>
  )
}