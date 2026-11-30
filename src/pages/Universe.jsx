import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Header from '../components/Header'
import Home from './Home'
import Memories from './Memories'
import About from './About'
import OnRepeat from '../components/OnRepeat'
import Board from '../components/Board'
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
            <EditProfile
              profile={profile}
              onSaved={(patch) => setProfile({ ...profile, ...patch })}
            />
          </div>
        )}
        <Home profile={profile} />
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
      </main>
      <footer className="footer">made with my little universe ✦ everyone gets a corner</footer>
    </>
  )
}
