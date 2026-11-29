import { useEffect, useState } from 'react'
import AddMemory from '../components/AddMemory'
import MemoryCard from '../components/MemoryCard'

const starterMemories = [
  { id: 'starter-1', title: 'golden afternoon', date: 'Sep 2025', collection: 'moments', emoji: '🌼', height: 220 },
  { id: 'starter-2', title: 'coffee & conversations', date: 'Oct 2025', collection: 'friends', emoji: '☕', height: 290 },
  { id: 'starter-3', title: 'the long way home', date: 'Nov 2025', collection: 'trips', emoji: '🚲', height: 180 },
]

export default function Memories() {
  const [memories, setMemories] = useState(() => {
    try {
      const saved = localStorage.getItem('memories')
      const parsed = saved ? JSON.parse(saved) : starterMemories
      return Array.isArray(parsed) ? parsed : starterMemories
    } catch {
      return starterMemories
    }
  })
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    try {
      localStorage.setItem('memories', JSON.stringify(memories))
    } catch {
      // Large photos can exceed localStorage limits; the current session stays usable.
    }
  }, [memories])

  function addMemory(memory) {
    setMemories((current) => [
      ...current,
      { ...memory, id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}` },
    ])
    setShowForm(false)
  }

  function deleteMemory(id) {
    setMemories((current) => current.filter((memory) => memory.id !== id))
  }

  const collections = ['all', ...new Set(memories.map((memory) => memory.collection))]
  const visibleMemories = filter === 'all'
    ? memories
    : memories.filter((memory) => memory.collection === filter)

  return (
    <section className="page" id="memories">
      <div className="page-head">
        <h2>memories</h2>
        <button className="btn" type="button" onClick={() => setShowForm((open) => !open)}>
          {showForm ? 'close' : '+ add memory'}
        </button>
      </div>

      {showForm && (
        <AddMemory onAdd={addMemory} onCancel={() => setShowForm(false)} />
      )}

      <div className="chips" aria-label="Memory collections">
        {collections.map((collection) => (
          <button
            key={collection}
            type="button"
            className={`chip ${filter === collection ? 'on' : ''}`}
            onClick={() => setFilter(collection)}
          >
            {collection}
          </button>
        ))}
      </div>

      <div className="board">
        {visibleMemories.map((memory, index) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
            index={index}
            onDelete={deleteMemory}
          />
        ))}
      </div>
    </section>
  )
}