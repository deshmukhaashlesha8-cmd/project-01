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
import TemplateGallery from '../components/TemplateGallery'
import { avatarUrl } from '../services/avatar'
import ReportButton from '../components/ReportButton'
import { PALETTES } from '../theme'
import VisibilityPicker from '../components/VisibilityPicker'
import EditProfile from '../components/EditProfile'
import useSession from '../hooks/useSession'
import { getProfileByUsername, getMyProfile } from '../services/universe'
import { getWishBySlug } from '../services/wish'

export default function Universe({ kind = 'personal' }) {
  const params = useParams()
  const username = params.username || params.slug
  const wish = kind === 'wish'
  const table = wish ? 'wish_universes' : 'profiles'
  const space = wish ? 'wish' : 'personal'
  const base = wish ? '/w' : '/u'
  const [account, setAccount] = useState(null)
  const { session, loading: authLoading } = useSession()
  const [profile, setProfile] = useState(null)
  const [state, setState] = useState('loading') // loading | ready | missing | error
  const userId = session?.user?.id
  const [avatarSrc, setAvatarSrc] = useState(null)
  const [panel, setPanel] = useState(false)
  const [tplOpen, setTplOpen] = useState(false)
  const [boardKey, setBoardKey] = useState(0)

  useEffect(() => {
    if (!panel) return
    const h = (e) => { if (e.key === 'Escape') setPanel(false) }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [panel])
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
    ;(wish ? getWishBySlug(username) : getProfileByUsername(username))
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
    if (!wish || !userId) return
    getMyProfile(userId).then(setAccount).catch(console.error)
  }, [wish, userId])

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
        <p>{wish ? `/w/${username}` : `@${username}`} does not exist, or it is private.</p>
        <Link to="/signup" className="btn">make your universe</Link>
      </main>
    )
  }

  const isOwner = userId === profile.id
  const unlocked = (wish ? account?.templates : profile.templates) || []

  return (
    <>
      <Header isOwner={isOwner} signedIn={!!session} kind={kind} />
      <main>
        {isOwner && (
          <>
            <button className="fab" onClick={() => setPanel(true)}>✎ customize</button>
            <div className={panel ? 'drawer-back show' : 'drawer-back'} onClick={() => setPanel(false)} />
            <aside className={panel ? 'drawer open' : 'drawer'} inert={!panel}>
              <div className="drawer-head"><h3>customize</h3><button className="link" onClick={() => setPanel(false)}>close ✕</button></div>
              <div className="vis-bar">
                <span className="mono">templates</span>
                <p className="note">Birthday, anniversary, best friend and more.</p>
                <button className="btn btn-ghost btn-small" onClick={() => { setPanel(false); setTplOpen(true) }}>browse templates</button>
              </div>
            <VisibilityPicker
              profile={profile}
              table={table}
              base={base}
              onChange={(visibility) => setProfile({ ...profile, visibility })}
            />
            {!wish && <AvatarPicker profile={profile} src={avatarSrc} onChange={(avatar_path) => setProfile({ ...profile, avatar_path })} />}
            <ThemePicker profile={profile} table={table} onChange={(theme) => setProfile({ ...profile, theme })} />
            <EditProfile
              profile={profile}
              table={table}
              onSaved={(patch) => setProfile({ ...profile, ...patch })}
            />
            </aside>
            <TemplateGallery
              open={tplOpen}
              onClose={() => setTplOpen(false)}
              profile={{ ...profile, templates: unlocked }}
              space={space}
              onApplied={(p) => { setProfile({ ...profile, ...p }); setBoardKey((k) => k + 1) }}
            />
          </>
        )}
        <Home profile={profile} avatar={avatarSrc} base={base} />
        <Board key={boardKey} userId={profile.id} space={space} isOwner={isOwner} maxItems={profile.max_board_items || 40} unlocked={unlocked} />
        <Memories userId={profile.id} space={space} isOwner={isOwner} />
        <OnRepeat userId={profile.id} space={space} isOwner={isOwner} />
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
