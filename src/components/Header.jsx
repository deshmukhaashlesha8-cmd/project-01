import { useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase'

export default function Header() {
  const navigate = useNavigate()

  async function logOut() {
    await supabase.auth.signOut()
    navigate('/')
  }

  return (
    <header className="header">
      <a href="#home" className="logo">p-01</a>
      <nav>
        <a href="#home">home</a>
        <a href="#memories">memories</a>
        <a href="#about">about</a>
        <button className="link" onClick={logOut}>log out</button>
      </nav>
    </header>
  )
}