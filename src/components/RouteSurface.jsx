import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { savedMode } from '../lib/themeMode'

// pages before login use a white surface (unless dark mode is chosen); universes keep their own look
const WHITE = ['/', '/login', '/signup', '/forgot', '/reset', '/privacy', '/discover', '/templates']

export default function RouteSurface() {
  const { pathname } = useLocation()
  useEffect(() => {
    const apply = () => {
      const front = WHITE.includes(pathname.replace(/\/+$/, '') || '/')
      const root = document.documentElement
      if (front) root.setAttribute('data-surface', 'white')
      else root.removeAttribute('data-surface')
      const saved = savedMode()
      const laptop = window.matchMedia('(min-width: 900px)').matches
      const dark = saved ? saved === 'dark' : laptop && !front
      const color = front && saved !== 'dark' ? '#ffffff' : dark ? '#241a15' : '#F4EDE1'
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', color)
    }
    apply()
    window.addEventListener('mlu-theme', apply)
    return () => window.removeEventListener('mlu-theme', apply)
  }, [pathname])
  return null
}
