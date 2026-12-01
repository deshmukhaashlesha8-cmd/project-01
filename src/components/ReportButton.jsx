import { useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../services/supabase'

const REASONS = [
  ['inappropriate', 'Inappropriate content'],
  ['harassment', 'Harassment or bullying'],
  ['privacy', 'Shares private information'],
  ['spam', 'Spam'],
  ['other', 'Something else'],
]

export default function ReportButton({ universeId, signedIn }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('inappropriate')
  const [details, setDetails] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')

  if (!signedIn) return <div className="report-bar"><Link to="/login" className="link">log in to report this universe</Link></div>
  if (done) return <div className="report-bar"><p className="note">Thank you. We will take a look.</p></div>
  if (!open) return <div className="report-bar"><button className="link" onClick={() => setOpen(true)}>report this universe</button></div>

  async function send(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const { error: err } = await supabase.from('reports').insert({ universe_id: universeId, reason, details: details.trim() })
    setBusy(false)
    if (err) { console.error(err); setError('Could not send the report. Please try again'); return }
    setDone(true)
  }

  return (
    <div className="report-bar">
      <form className="add-form" onSubmit={send}>
        <select value={reason} onChange={(e) => setReason(e.target.value)} aria-label="Reason">
          {REASONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
        <textarea value={details} onChange={(e) => setDetails(e.target.value)} maxLength={500} placeholder="Anything else we should know? (optional)" aria-label="Details" />
        {error && <p className="error">{error}</p>}
        <div className="row">
          <button className="btn" type="submit" disabled={busy}>{busy ? 'sending…' : 'send report'}</button>
          <button className="btn btn-ghost" type="button" onClick={() => setOpen(false)} disabled={busy}>cancel</button>
        </div>
      </form>
    </div>
  )
}
