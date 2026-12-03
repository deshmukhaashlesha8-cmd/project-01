// Remembers the visitor's choice (light or dark). With no choice yet, laptops keep the brown look.
const KEY = 'mlu-theme'

export function savedMode() {
  try {
    const v = localStorage.getItem(KEY)
    return v === 'dark' || v === 'light' ? v : null
  } catch {
    return null
  }
}

export function applyMode(mode) {
  const root = document.documentElement
  if (mode) root.setAttribute('data-theme', mode)
  else root.removeAttribute('data-theme')
}

export function setMode(mode) {
  const root = document.documentElement
  root.classList.add('theme-anim') // lets colors fade smoothly
  try { localStorage.setItem(KEY, mode) } catch { /* ignore */ }
  applyMode(mode)
  window.dispatchEvent(new Event('mlu-theme'))
  setTimeout(() => root.classList.remove('theme-anim'), 450)
}

applyMode(savedMode())
