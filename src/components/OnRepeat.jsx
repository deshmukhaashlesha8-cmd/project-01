import { useEffect, useState } from 'react'
import { listSongs, addSong, deleteSong } from '../services/songs'

export default function OnRepeat({ userId, isOwner, space = 'personal' }) {
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [cur, setCur] = useState(0)
  const [spin, setSpin] = useState(false)
  const [title, setTitle] = useState('')
  const [artist, setArtist] = useState('')
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function load() {
    try {
      setSongs(await listSongs(userId, space))
      setError('')
    } catch (e) {
      console.error(e)
      setError('Could not load songs. Please refresh the page.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [userId])

  async function handleAdd(e) {
    e.preventDefault()
    if (!title.trim()) {
      setError('Add a song title first')
      return
    }
    setBusy(true)
    setError('')
    try {
      await addSong({ title, artist, url, space })
      setTitle('')
      setArtist('')
      setUrl('')
      await load()
      setCur(0)
      setSpin(true)
    } catch (err) {
      console.error(err)
      setError('Could not save. Please try again')
    }
    setBusy(false)
  }

  async function handleDelete(song) {
    if (!window.confirm('Remove this song?')) return
    try {
      await deleteSong(song.id)
      await load()
      setCur(0)
    } catch (err) {
      console.error(err)
      setError('Could not remove it. Please try again.')
    }
  }

  if (loading) return null
  if (songs.length === 0 && !isOwner) return null

  const song = songs[cur] || null
  const label = song ? song.title.toLowerCase() : 'add a song'
  const labelSize = label.length > 20 ? 18 : label.length > 13 ? 23 : 28
  const canLink = song && /^https?:\/\//i.test(song.url)

  return (
    <section className="page" id="repeat">
      <div className="page-head">
        <h2>on repeat</h2>
        <div className="sticky sm" style={{ background: '#F2D5CE', transform: 'rotate(2deg)' }}>songs living in my head rent free ♡</div>
      </div>

      <div className="player">
        <div className={spin ? 'tape play' : 'tape'} aria-hidden="true">
          <svg viewBox="0 0 380 260" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="mlu-seq" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="#D9B45E" />
                <circle cx="1" cy="1" r="1.2" fill="#F3DC9A" />
                <circle cx="3" cy="3" r="1.2" fill="#B8923F" />
              </pattern>
              <path id="mlu-gs" d="M0-22 5.3-7.3 20.9-6.8 8.6 2.8 12.9 17.8 0 9-12.9 17.8-8.6 2.8-20.9-6.8-5.3-7.3Z" />
            </defs>
            <g transform="rotate(-3 174 130)">
              <rect x="24" y="34" width="300" height="190" rx="9" fill="#1b1512" />
              <rect x="38" y="46" width="272" height="84" fill="#F1E8D6" />
              <g stroke="#b9aa94" strokeWidth="1"><path d="M38 70H310M38 90H310M38 110H310" /></g>
              <text x="46" y="60" fontSize="7" fill="#7a6a5d" fontFamily="Space Mono,monospace">INDEX</text>
              <text x="62" y="86" fontSize={labelSize} fill="#2b3a6b" fontFamily="Caveat,'Playfair Display',cursive" transform="rotate(-1 62 86)">{label}</text>
              <rect x="38" y="130" width="272" height="50" fill="#BFA57F" />
              <text x="46" y="158" fontSize="18" fontWeight="700" fill="#332720" fontFamily="Playfair Display,serif">B</text>
              <text x="46" y="170" fontSize="6" fill="#332720" fontFamily="Space Mono,monospace">C-90</text>
              <rect x="70" y="135" width="208" height="40" rx="9" fill="#1b1512" />
              <rect x="144" y="141" width="60" height="28" rx="3" fill="#3a2e27" />
              <path d="M158 155h32M174 148v14" stroke="#8a7a6a" strokeWidth="1" />
              <g transform="translate(106 155)"><circle r="16" fill="#E8E0D0" /><circle r="9" fill="#1b1512" /><g className="reel"><path d="M-9 0H9M-4.5-7.8 4.5 7.8M-4.5 7.8 4.5-7.8" stroke="#E8E0D0" strokeWidth="3" /></g></g>
              <g transform="translate(246 155)"><circle r="16" fill="#E8E0D0" /><circle r="9" fill="#1b1512" /><g className="reel"><path d="M-9 0H9M-4.5-7.8 4.5 7.8M-4.5 7.8 4.5-7.8" stroke="#E8E0D0" strokeWidth="3" /></g></g>
              <rect x="38" y="180" width="272" height="26" fill="#F1E8D6" />
              <text x="52" y="199" fontSize="14" fontWeight="700" fill="#332720" fontFamily="Playfair Display,serif">P-01</text>
              <path d="M136 190h22v-4l9 7-9 7v-4h-22z" fill="#B8923F" />
              <text x="204" y="200" fontSize="17" fontWeight="700" fill="#6a4a2a" fontFamily="Playfair Display,serif">FeCr 90</text>
              <path d="M64 224 76 210H272L284 224Z" fill="#2a201b" />
              <g style={{ fill: 'var(--bg)' }}><circle cx="104" cy="217" r="3.5" /><circle cx="174" cy="217" r="3.5" /><circle cx="244" cy="217" r="3.5" /></g>
            </g>
            <g fill="url(#mlu-seq)" stroke="#B8923F" strokeWidth=".8" strokeLinejoin="round">
              <use href="#mlu-gs" transform="translate(30 50) rotate(-15) scale(1.2)" />
              <use href="#mlu-gs" transform="translate(338 44) rotate(12) scale(1.9)" />
              <use href="#mlu-gs" transform="translate(40 214) rotate(-10) scale(1.9)" />
              <use href="#mlu-gs" transform="translate(332 210) rotate(10) scale(1.1)" />
            </g>
          </svg>
        </div>
        <div className="now">
          <span className="mono">now on repeat</span>
          <h3>{song ? song.title : 'nothing yet'}</h3>
          <p>{song ? song.artist || 'unknown artist' : 'Add the songs you cannot stop playing.'}</p>
          {song && <button className="btn" type="button" onClick={() => setSpin((s) => !s)}>{spin ? 'stop' : 'spin'}</button>}
          {canLink && <a href={song.url} target="_blank" rel="noopener noreferrer">open song</a>}
        </div>
      </div>

      {songs.length > 0 && (
        <div className="songs">
          {songs.map((s, i) => (
            <div className="song-item" key={s.id}>
              <button className={i === cur ? 'song on' : 'song'} onClick={() => { setCur(i); setSpin(true) }}>
                <span>✦</span>
                <b>{s.title}</b>
                <em>{s.artist || 'unknown artist'}</em>
              </button>
              {isOwner && <button className="link" style={{ marginLeft: 0 }} onClick={() => handleDelete(s)}>remove</button>}
            </div>
          ))}
        </div>
      )}

      {isOwner && (
        <form className="sgform" onSubmit={handleAdd}>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Song title" aria-label="Song title" maxLength={80} />
          <input value={artist} onChange={(e) => setArtist(e.target.value)} placeholder="Artist" aria-label="Artist" maxLength={80} />
          <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Link (optional)" aria-label="Song link" />
          <button className="btn" type="submit" disabled={busy}>{busy ? 'saving…' : 'add song'}</button>
          {error && <p className="error sg-error">{error}</p>}
        </form>
      )}
      {!isOwner && error && <p className="error">{error}</p>}
    </section>
  )
}
