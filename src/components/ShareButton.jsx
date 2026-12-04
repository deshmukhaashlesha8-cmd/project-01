import { useState } from 'react'

export default function ShareButton({ profile, base = '/u' }) {
  const [msg, setMsg] = useState('')
  if (profile.visibility === 'private') return null
  const url = `${window.location.origin}${base}/${profile.username}`

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: profile.universe_name, text: 'Take a look at this little universe ✦', url })
        return
      }
      await navigator.clipboard.writeText(url)
      setMsg('link copied ✦')
      setTimeout(() => setMsg(''), 2000)
    } catch (e) {
      if (e?.name !== 'AbortError') setMsg(url)
    }
  }

  return <button className="btn btn-ghost" onClick={share}>{msg || 'share this universe'}</button>
}
