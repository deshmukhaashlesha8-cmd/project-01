import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// sections and cards below the first screen fade up as you scroll to them
const SEL = '.page, .memory, .board-sec, .tpl-card, .disc-card, .song-item, .pack-row, .report-bar'
const STAGGER = '.memory, .song-item, .tpl-card, .disc-card'

export default function ScrollReveal() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
      })
    }, { threshold: 0.12 })
    const seen = new WeakSet()
    const scan = () => document.querySelectorAll(SEL).forEach((el) => {
      if (seen.has(el)) return
      seen.add(el)
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.9 && r.bottom > 0) return // already on screen
      el.classList.add('reveal')
      if (el.matches(STAGGER) && el.parentElement) {
        el.style.transitionDelay = Math.min([...el.parentElement.children].indexOf(el), 6) * 70 + 'ms'
      }
      io.observe(el)
    })
    scan()
    const root = document.getElementById('root')
    const mo = new MutationObserver(scan)
    if (root) mo.observe(root, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [pathname])
  return null
}
