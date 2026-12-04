import { useEffect, useRef, useState } from 'react'
import { listItems, addItem, updateItem, removeItem } from '../services/board'
import { listMemories } from '../services/memories'
import { Sticker, STICKER_SETS, TABS, PAID_STICKERS } from './Stickers'
import { markInterest } from '../services/templates'

const NOTE_COLORS = ['#F2D5CE', '#E8DCC6', '#EBC1B8', '#D9E4D0']
const SHAPES = ['round', 'circle', 'arch', 'star']
const clamp = (n, a, b) => Math.min(b, Math.max(a, n))

export default function Board({ userId, isOwner, maxItems = 40, unlocked = [], space = 'personal' }) {
  const [items, setItems] = useState([])
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)
  const [top, setTop] = useState(null)
  const [error, setError] = useState('')
  const [tab, setTab] = useState('cute')
  const canvas = useRef(null)
  const drag = useRef(null)

  useEffect(() => {
    listItems(userId, space)
      .then(setItems)
      .catch((e) => { console.error(e); setError('Could not load the board. Please refresh.') })
      .finally(() => setLoading(false))
    if (isOwner) {
      listMemories(userId, space).then((m) => setPhotos(m.filter((x) => x.photoUrl).slice(0, 12))).catch(console.error)
    }
  }, [userId, isOwner])

  async function add(kind, content, color, url) {
    if (items.length >= maxItems) { setError('Your board is full. Remove something first'); return }
    setError('')
    try {
      const saved = await addItem({
        kind, content, space, color: color || '#F2D5CE',
        x: 30 + Math.random() * 40, y: 30 + Math.random() * 40,
        rotation: Math.round(Math.random() * 20 - 10),
      })
      setItems((a) => [...a, { ...saved, url: url || null }])
      setSelected(saved.id)
      setTop(saved.id)
    } catch (e) { console.error(e); setError('Could not add it. Did you run round2.sql?') }
  }

  async function patch(id, p) {
    setItems((a) => a.map((i) => (i.id === id ? { ...i, ...p } : i)))
    try { await updateItem(id, p) } catch (e) { console.error(e); setError('Could not save the change') }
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
    if (d?.moved) {
      try { await updateItem(d.id, { x: d.x, y: d.y }) } catch (e) { console.error(e); setError('Could not save the position') }
    }
  }

  async function del() {
    const id = selected
    if (!id) return
    try {
      await removeItem(id)
      setItems((a) => a.filter((i) => i.id !== id))
      setSelected(null)
    } catch (e) { console.error(e); setError('Could not remove it. Please try again') }
  }

  async function pick(c) {
    if (PAID_STICKERS.has(c) && !unlocked.includes('pack-glam')) {
      try {
        await markInterest('pack-glam')
        setError('That sticker is in the paid glam pack. We saved your interest ✦')
      } catch { setError('Please try again') }
      return
    }
    add('sticker', c)
  }

  if (loading) return null
  if (!isOwner && items.length === 0) return null
  const sel = items.find((i) => i.id === selected)

  return (
    <section className="board-sec" id="board">
      <div
        className="board-canvas" ref={canvas}
        onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onClick={(e) => { if (e.target === e.currentTarget) setSelected(null) }}
      >
        {isOwner && items.length === 0 && <p className="board-hint">tap a sticker, note or photo below, then drag it anywhere ✦</p>}
        {items.map((it) => (
          <div
            key={it.id}
            className={`bi ${it.kind}${isOwner ? ' own' : ''}${isOwner && it.id === selected ? ' sel' : ''}`}
            style={{
              left: `${it.x}%`, top: `${it.y}%`,
              transform: `translate(-50%,-50%) rotate(${it.rotation}deg) scale(${it.scale || 1})`,
              zIndex: it.id === top ? 5 : 1,
              background: it.kind === 'note' ? it.color : undefined,
            }}
            onPointerDown={(e) => down(e, it)}
          >
            {it.kind === 'sticker' && <Sticker content={it.content} />}
            {it.kind === 'photo' && it.url && <img className={`ph ${it.shape || 'round'}`} src={it.url} alt="" draggable={false} />}
            {it.kind === 'note' && (isOwner ? (
              <textarea
                value={it.content} maxLength={80} aria-label="Note text"
                onPointerDown={(e) => e.stopPropagation()}
                onChange={(e) => setItems((a) => a.map((i) => (i.id === it.id ? { ...i, content: e.target.value } : i)))}
                onBlur={() => updateItem(it.id, { content: it.content }).catch(() => setError('Could not save the note'))}
              />
            ) : <p>{it.content}</p>)}
          </div>
        ))}
      </div>

      {isOwner && (
        <div className="tray">
          <div className="chips tray-tabs">
            {TABS.map(([k, l]) => <button key={k} className={k === tab ? 'chip on' : 'chip'} onClick={() => setTab(k)}>{l}</button>)}
          </div>
          {STICKER_SETS[tab] && (
            <div className="tray-row">
              {STICKER_SETS[tab].map((c) => (
                <button key={c} className="tray-s" onClick={() => pick(c)} aria-label="Add sticker"><Sticker content={c} small />{PAID_STICKERS.has(c) && !unlocked.includes('pack-glam') && <i className="lock">🔒</i>}</button>
              ))}
            </div>
          )}
          {tab === 'photos' && (photos.length > 0 ? (
            <div className="tray-row">
              {photos.map((m) => (
                <button key={m.id} className="tray-p" onClick={() => add('photo', m.photo_path, undefined, m.photoUrl)} aria-label={`Add photo ${m.title}`}>
                  <img src={m.photoUrl} alt="" />
                </button>
              ))}
            </div>
          ) : <p className="note">Add a memory with a photo first, then it shows up here.</p>)}
          {tab === 'notes' && (
            <div className="tray-row">
              {NOTE_COLORS.map((c) => <button key={c} className="tray-n" style={{ background: c }} onClick={() => add('note', 'write here ✦', c)}>+ note</button>)}
            </div>
          )}
          {sel && (
            <div className="tray-row">
              <button className="link" style={{ marginLeft: 0 }} onClick={() => patch(sel.id, { rotation: clamp(sel.rotation - 10, -45, 45) })}>↺ tilt</button>
              <button className="link" style={{ marginLeft: 0 }} onClick={() => patch(sel.id, { rotation: clamp(sel.rotation + 10, -45, 45) })}>tilt ↻</button>
              <button className="link" style={{ marginLeft: 0 }} onClick={() => patch(sel.id, { scale: clamp(Math.round(((sel.scale || 1) - 0.2) * 100) / 100, 0.5, 2.5) })}>smaller</button>
              <button className="link" style={{ marginLeft: 0 }} onClick={() => patch(sel.id, { scale: clamp(Math.round(((sel.scale || 1) + 0.2) * 100) / 100, 0.5, 2.5) })}>bigger</button>
              {sel.kind === 'photo' && (
                <button className="link" style={{ marginLeft: 0 }} onClick={() => patch(sel.id, { shape: SHAPES[(SHAPES.indexOf(sel.shape) + 1) % SHAPES.length] })}>shape</button>
              )}
              <button className="link" style={{ marginLeft: 0 }} onClick={del}>remove</button>
            </div>
          )}
          {error && <p className="error">{error}</p>}
        </div>
      )}
      {!isOwner && error && <p className="error">{error}</p>}
    </section>
  )
}
