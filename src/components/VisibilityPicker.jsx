import { useState } from 'react'
import { updateVisibility } from '../services/universe'

const OPTIONS = [
  { value: 'private', label: 'private', hint: 'Only you can see your universe.' },
  { value: 'unlisted', label: 'link only', hint: 'Anyone with your link can see it.' },
  { value: 'public', label: 'public', hint: 'Anyone with your link can see it, and it can appear on Discover.' },
]

export default function VisibilityPicker({ profile, onChange, table = 'profiles', base = '/u' }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const current = OPTIONS.find((o) => o.value === profile.visibility) || OPTIONS[1]
  const link = `${window.location.origin}${base}/${profile.username}`

  async function pick(value) {
    if (value === profile.visibility || busy) return
    setBusy(true)
    setError('')
    try {
      await updateVisibility(profile.id, value, table)
      onChange(value)
    } catch (e) {
      console.error(e)
      setError('Could not change it. Please try again')
    }
    setBusy(false)
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      setError('Could not copy. Your link is ' + link)
    }
  }

  return (
    <div className="vis-bar">
      <span className="mono">who can see your universe</span>
      <div className="chips">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            className={o.value === profile.visibility ? 'chip on' : 'chip'}
            onClick={() => pick(o.value)}
            disabled={busy}
          >
            {o.label}
          </button>
        ))}
      </div>
      <p className="note">{current.hint}</p>
      {error && <p className="error">{error}</p>}
      {profile.visibility !== 'private' && (
        <button className="link vis-copy" onClick={copy}>{copied ? 'copied' : 'copy my link'}</button>
      )}
    </div>
  )
}
