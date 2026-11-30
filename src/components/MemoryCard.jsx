const colors = ['#E3D8C8', '#EBCFC7', '#D8C7B0', '#EADFD2', '#E0BDB4', '#CDBFA9']
const heights = [260, 170, 210, 300, 190]

export default function MemoryCard({ memory, index, onDelete, onOpen }) {
  return (
    <article className="memory">
      <button className="memory-open" onClick={() => onOpen(memory)} aria-label={`Open ${memory.title}`}>
      <div
        className="memory-img"
        style={memory.photoUrl ? undefined : { height: heights[index % heights.length], background: colors[index % colors.length] }}
      >
        {memory.photoUrl ? <img src={memory.photoUrl} alt={memory.title} /> : <span>✨</span>}
      </div>
      </button>
      <p className="memory-title">{memory.title}</p>
      <span className="mono">{memory.memory_date || 'no date'} · {memory.collection}</span>
      {onDelete && <button className="link" onClick={() => onDelete(memory)}>remove</button>}
    </article>
  )
}
