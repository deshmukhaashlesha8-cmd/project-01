const colors = ['#E3D8C8', '#EBCFC7', '#D8C7B0', '#EADFD2', '#E0BDB4', '#CDBFA9']

export default function MemoryCard({ memory, index, onDelete }) {
  return (
    <article className="memory">
      <div
        className="memory-img"
        style={memory.photo ? undefined : { height: memory.height, background: colors[index % colors.length] }}
      >
        {memory.photo ? <img src={memory.photo} alt={memory.title} /> : <span>{memory.emoji}</span>}
      </div>
      <p className="memory-title">{memory.title}</p>
      <span className="mono">{memory.date} · {memory.collection}</span>
      <button className="link" onClick={() => onDelete(memory.id)}>remove</button>
    </article>
  )
}