import { useEffect, useRef, useState } from 'react'
import { TEMPLATES } from '../templates'
import TemplatePreview from './TemplatePreview'
import { applyTemplate, markInterest } from '../services/templates'

export default function TemplateGallery({ open, onClose, profile, onApplied, space = 'personal' }) {
  const ref = useRef(null)
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const owned = profile.templates || []

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  async function use(t) {
    if (!window.confirm('Use this template? It replaces your board, tagline, about text and colors. Your memories and songs stay.')) return
    setBusy(t.id)
    setMsg('')
    try {
      await applyTemplate(profile.id, t, space)
      onApplied({ theme: t.theme, tagline: t.tagline, about: t.about })
      onClose()
    } catch (e) {
      console.error(e)
      setMsg('Could not apply it. Did you run templates.sql and limits.sql?')
    }
    setBusy('')
  }

  async function want(t) {
    setBusy(t.id)
    setMsg('')
    try {
      await markInterest(t.id)
      setMsg(`Noted! You will hear about "${t.name}" first.`)
    } catch (e) {
      console.error(e)
      setMsg('Could not save that. Please try again')
    }
    setBusy('')
  }

  return (
    <dialog ref={ref} className="tpl-dialog" onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose() }}>
      <div className="tpl-head"><h3>templates</h3><button className="link" onClick={onClose}>close ✕</button></div>
      <p className="note">Pick a ready-made look for a birthday, an anniversary or a friend. You can still change everything after.</p>
      {msg && <p className="note">{msg}</p>}
      <div className="tpl-grid">
        {TEMPLATES.map((t) => {
          const unlocked = t.price === 0 || owned.includes(t.id)
          return (
            <div className="tpl-card" key={t.id}>
              <TemplatePreview items={t.items} />
              <div className="tpl-top">
                <b>{t.name}</b>
                <span className={t.price === 0 ? 'tpl-badge' : unlocked ? 'tpl-badge' : 'tpl-badge paid'}>
                  {t.price === 0 ? 'free' : unlocked ? 'unlocked' : `₹${t.price}`}
                </span>
              </div>
              <span className="mono">{t.occasion}</span>
              <p>{t.blurb}</p>
              {unlocked ? (
                <button className="btn btn-small" disabled={busy === t.id} onClick={() => use(t)}>{busy === t.id ? 'applying…' : 'use this template'}</button>
              ) : (
                <button className="btn btn-ghost btn-small" disabled={busy === t.id} onClick={() => want(t)}>I want this</button>
              )}
            </div>
          )
        })}
      </div>
    </dialog>
  )
}
