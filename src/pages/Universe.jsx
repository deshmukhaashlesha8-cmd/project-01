import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Home from './Home'
import Memories from './Memories'
import About from './About'
import OnRepeat from '../components/OnRepeat'
import Board from '../components/Board'
import ThemePicker from '../components/ThemePicker'
import AvatarPicker from '../components/AvatarPicker'
import { avatarUrl } from '../services/avatar'
import ReportButton from '../components/ReportButton'
import { PALETTES } from '../theme'
import VisibilityPicker from '../components/VisibilityPicker'
import EditProfile from '../components/EditProfile'
import useSession from '../hooks/useSession'
import { getProfileByUsername } from '../services/universe'

export default function Universe() {
  const { username } = useParams()
  const { session, loading: authLoading } = useSession()
  const [profile, setProfile] = useState(null)
  const [state, setState] = useState('loading') // loading | ready | missing | error
  const userId = session?.user?.id
  const [avatarSrc, setAvatarSrc] = useState(null)
  const avatarPath = profile?.avatar_path

  useEffect(() => {
    let alive = true
    avatarUrl(avatarPath).then((u) => alive && setAvatarSrc(u))
    return () => { alive = false }
  }, [avatarPath])

  useEffect(() => {
    if (authLoading) return
    let alive = true
    setState('loading')
    getProfileByUsername(username)
      .then((p) => {
        if (!alive) return
        setProfile(p)
        setState(p ? 'ready' : 'missing')
      })
      .catch((e) => {
        console.error(e)
        if (alive) setState('error')
      })
    return () => {
      alive = false
    }
  }, [username, authLoading, userId])

  useEffect(() => {
    if (!profile) return
    const p = PALETTES[profile.theme] || PALETTES.cherry
    const s = document.documentElement.style
    s.setProperty('--wine', p[0])
    s.setProperty('--pop', p[1])
    return () => {
      s.removeProperty('--wine')
      s.removeProperty('--pop')
    }
  }, [profile])

  if (authLoading || state === 'loading') return <p className="center">loading…</p>
  if (state === 'error') return <p className="center">Could not load this universe. Please refresh.</p>
  if (state === 'missing') {
    return (
      <main className="center">
        <h1>no universe here</h1>
        <p>@{username} does not exist, or it is private.</p>
        <Link to="/signup" className="btn">make your universe</Link>
      </main>
    )
  }

  const isOwner = userId === profile.id

  return (
    <>
      <Header isOwner={isOwner} signedIn={!!session} />
      <main>
        {isOwner && (
          <div className="owner-bar">
            <VisibilityPicker
              profile={profile}
              onChange={(visibility) => setProfile({ ...profile, visibility })}
            />
            <AvatarPicker profile={profile} src={avatarSrc} onChange={(avatar_path) => setProfile({ ...profile, avatar_path })} />
            <ThemePicker profile={profile} onChange={(theme) => setProfile({ ...profile, theme })} />
            <EditProfile
              profile={profile}
              onSaved={(patch) => setProfile({ ...profile, ...patch })}
            />
          </div>
        )}
        <Home profile={profile} avatar={avatarSrc} />
        <Board userId={profile.id} isOwner={isOwner} />
        <Memories userId={profile.id} isOwner={isOwner} />
        <OnRepeat userId={profile.id} isOwner={isOwner} />
        <About profile={profile} isOwner={isOwner} />
        {!isOwner && (
          <section className="footer-cta">
            <p>Want a little corner of your own?</p>
            <Link to="/signup" className="btn">make your universe</Link>
          </section>
        )}
        {!isOwner && <ReportButton universeId={profile.id} signedIn={!!session} />}
      </main>
      <footer className="footer">made with my little universe ✦ everyone gets a corner · <Link to="/privacy">privacy</Link></footer>
    </>
  )
}
