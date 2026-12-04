import { useState } from 'react'
import { PALETTES } from '../theme'
import { updateTheme } from '../services/universe'

export default function ThemePicker({ profile, onChange, table = 'profiles' }) {
  const [error, setError] = useState('')
  async function pick(k) {
    if (k === (profile.theme || 'cherry')) return
    try {
      await updateTheme(profile.id, k, table)
      setError('')
      onChange(k)
    } catch (e) {
      console.error(e)
      setError('Could not change the colors. Did you run round2.sql?')
    }
  }
  return (
    <div className="vis-bar">
      <span className="mono">your colors</span>
      <div className="swatches">
        {Object.entries(PALETTES).map(([k, v]) => (
          <button key={k} className={k === (profile.theme || 'cherry') ? 'sw on' : 'sw'} style={{ background: v[0] }} onClick={() => pick(k)} aria-label={`${k} colors`} title={k} />
        ))}
      </div>
      {error && <p className="error">{error}</p>}
    </div>
  )
}
