import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// pages before login use a white surface; universes keep their cream look
const WHITE = ['/', '/login', '/signup', '/forgot', '/reset', '/privacy', '/discover']

export default function RouteSurface() {
  const { pathname } = useLocation()
  useEffect(() => {
    const white = WHITE.includes(pathname.replace(/\/+$/, '') || '/')
    const root = document.documentElement
    if (white) root.setAttribute('data-surface', 'white')
    else root.removeAttribute('data-surface')
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', white ? '#ffffff' : '#F4EDE1')
  }, [pathname])
  return null
}
