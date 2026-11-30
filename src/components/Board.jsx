import { useEffect, useRef, useState } from 'react'
import { listItems, addItem, updateItem, removeItem } from '../services/board'

const STICKERS = ['🍒', '🎀', '⭐', '💌', '🌸', '🦋', '🍓', '☁️', '🎞️', '🧸', '🌙', '🍀', '📌', '🎧', '🕯️', '💿']
const NOTE_COLORS = ['#F2D5CE', '#E8DCC6', '#EBC1B8', '#D9E4D0']
const MAX_ITEMS = 40
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))

export default function Board({ userId, isOwner }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [top, setTop] = useState(null)
  const [error, setError] = useState('')
  const canvas = useRef(null)
  const drag = useRef(null)

  useEffect(() => {
    listItems(userId)
      .then(setItems)
      .catch((e) => {
        console.error(e)
        setError('Could not load the board. Please refresh.')
      })
      .finally(() => setLoading(false))
  }, [userId])

  async function add(kind, content, color) {
    if (items.length >= MAX_ITEMS) {
      setError('Your board is full. Remove something first')
      return
    }
    setError('')
    try {
      const saved = await addItem({
        kind, content, color: color || '#F2D5CE',
        x: 30 + Math.random() * 40, y: 30 + Math.random() * 40,
        rotation: Math.round(Math.random() * 20 - 10),
      })
      setItems((a) => [...a, saved])
      setSelected(saved.id)
      setTop(saved.id)
    } catch (e) {
      console.error(e)
      setError('Could not add it. Please try again')
    }
  }

  function down(e, it) {
    if (!isOwner) return
    setSelected(it.id)
    setTop(it.id)
    drag.current = { id: it.id }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function move(e) {
    const d = drag.current
    if (!d) return
    const r = canvas.current.getBoundingClientRect()
    d.x = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100)
    d.y = clamp(((e.clientY - r.top) / r.height) * 100, 0, 100)
    d.moved = true
    setItems((a) => a.map((i) => (i.id === d.id ? { ...i, x: d.x, y: d.y } : i)))
  }

  async function up() {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    try {
      await updateItem(d.id, { x: d.x, y: d.y })
    } catch (e) {
      console.error(e)
      setError('Could not save the position')
    }
  }

  async function saveText(it) {
    try {
      await updateItem(it.id, { content: it.content })
    } catch (e) {
      console.error(e)
      setError('Could not save the note')
    }
  }

  async function rotate(dir) {
    const it = items.find((i) => i.id === selected)
    if (!it) return
    const rotation = clamp(it.rotation + dir * 10, -45, 45)
    setItems((a) => a.map((i) => (i.id === it.id ? { ...i, rotation } : i)))
    try {
      await updateItem(it.id, { rotation })
    } catch (e) {
      console.error(e)
      setError('Could not save the rotation')
    }
  }

  async function del() {
    const id = selected
    if (!id) return
    try {
      await removeItem(id)
      setItems((a) => a.filter((i) => i.id !== id))
      setSelected(null)
    } catch (e) {
      console.error(e)
      setError('Could not remove it. Please try again')
    }
  }

  if (loading) return null
  if (!isOwner && items.length === 0) return null

  return (
    <section className="board-sec" id="board">
      <div
        className="board-canvas"
        ref={canvas}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={(e) => { if (e.target === e.currentTarget) setSelected(null) }}
      >
        {isOwner && items.length === 0 && (
          <p className="board-hint">tap a sticker or a note below, then drag it anywhere ✦</p>
        )}
        {items.map((it) => (
          <div
            key={it.id}
            className={`bi ${it.kind}${isOwner ? ' own' : ''}${isOwner && it.id === selected ? ' sel' : ''}`}
            style={{
              left: `${it.x}%`, top: `${it.y}%`,
              transform: `translate(-50%,-50%) rotate(${it.rotation}deg)`,
              zIndex: it.id === top ? 5 : 1,
              background: it.kind === 'note' ? it.color : undefined,
            }}
            onPointerDown={(e) => down(e, it)}
          >
            {it.kind === 'sticker' ? (
              <span>{it.content}</span>
            ) : isOwner ? (
              <textarea
                value={it.content}
                maxLength={80}
                aria-label="Note text"
                onPointerDown={(e) => e.stopPropagation()}
                onChange={(e) => setItems((a) => a.map((i) => (i.id === it.id ? { ...i, content: e.target.value } : i)))}
                onBlur={() => saveText(it)}
              />
            ) : (
              <p>{it.content}</p>
            )}
          </div>
        ))}
      </div>

      {isOwner && (
        <div className="tray">
          <div className="tray-row">
            {STICKERS.map((s) => (
              <button key={s} className="tray-s" onClick={() => add('sticker', s)} aria-label={`Add sticker ${s}`}>{s}</button>
            ))}
          </div>
          <div className="tray-row">
            {NOTE_COLORS.map((c) => (
              <button key={c} className="tray-n" style={{ background: c }} onClick={() => add('note', 'write here ✦', c)}>+ note</button>
            ))}
            {selected && (
              <>
                <button className="link" style={{ marginLeft: 8 }} onClick={() => rotate(-1)} aria-label="Rotate left">↺ tilt</button>
                <button className="link" style={{ marginLeft: 0 }} onClick={() => rotate(1)} aria-label="Rotate right">tilt ↻</button>
                <button className="link" style={{ marginLeft: 0 }} onClick={del}>remove</button>
              </>
            )}
          </div>
          {error && <p className="error">{error}</p>}
        </div>
      )}
      {!isOwner && error && <p className="error">{error}</p>}
    </section>
  )
}
