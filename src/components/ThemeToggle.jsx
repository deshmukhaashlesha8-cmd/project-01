import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'
import { savedMode, setMode } from '../lib/themeMode'

function isDarkNow() {
  const saved = savedMode()
  if (saved) return saved === 'dark'
  const white = document.documentElement.getAttribute('data-surface') === 'white'
  return !white && window.matchMedia('(min-width: 900px)').matches
}

export default function ThemeToggle() {
  const { pathname } = useLocation()
  const [dark, setDark] = useState(isDarkNow)

  useEffect(() => {
    const sync = () => setDark(isDarkNow())
    sync()
    window.addEventListener('mlu-theme', sync)
    return () => window.removeEventListener('mlu-theme', sync)
  }, [pathname])

  return (
    <button
      type="button"
      className={dark ? 'mode-toggle is-dark' : 'mode-toggle'}
      role="switch"
      aria-checked={dark}
      aria-label="Dark mode"
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setMode(dark ? 'light' : 'dark')}
    >
      <Sun size={14} className="mt-sun" />
      <Moon size={14} className="mt-moon" />
      <span className="mt-knob" />
    </button>
  )
}
