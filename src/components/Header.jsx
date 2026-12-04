import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'
import Logo from './Logo'
import ThemeToggle from './ThemeToggle'

export default function Header({ isOwner, signedIn, kind = 'personal' }) {
  const navigate = useNavigate()

  async function logOut() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="logo"><Logo size={26} />p-01</Link>
      <nav>
        <a href="#home">home</a>
        <a href="#memories">memories</a>
        <a href="#repeat">on repeat</a>
        <a href="#about">about</a>
        <ThemeToggle />
        {signedIn ? (
          <>
            {!isOwner && <Link to="/app" className="link">my universe</Link>}
            {isOwner && <Link to={kind === 'wish' ? '/app' : '/wish'} className="link">{kind === 'wish' ? 'my universe' : 'wish universe'}</Link>}
            <button className="link" onClick={logOut}>log out</button>
          </>
        ) : (
          <Link to="/login" className="link">log in</Link>
        )}
      </nav>
    </header>
  )
}
