import { NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="header">
      <NavLink to="/" className="logo">p-01</NavLink>
      <nav>
        <NavLink to="/" end>home</NavLink>
        <NavLink to="/memories">memories</NavLink>
        <NavLink to="/about">about</NavLink>
      </nav>
    </header>
  )
}