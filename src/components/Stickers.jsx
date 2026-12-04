import { useId } from 'react'

const DOODLES = {
  'arrow-right': { w: 90, h: 36, d: ['M4 18H76', 'M64 8L78 18L64 28'], dash: true },
  'arrow-curve': { w: 90, h: 56, d: ['M6 48C16 8 60 4 80 40', 'M68 33L80 40L80 26'], dash: true },
  'arrow-loop': { w: 90, h: 50, d: ['M6 40C30 40 36 8 26 8C14 8 24 40 78 20', 'M64 18L78 20L69 31'], dash: true },
  'arrow-down': { w: 40, h: 64, d: ['M20 4V52', 'M10 42L20 56L30 42'], dash: true },
  'dash-line': { w: 100, h: 16, d: ['M4 8H96'], dash: true },
  squiggle: { w: 100, h: 24, d: ['M4 12q8-12 16 0t16 0t16 0t16 0t16 0'], dash: false },
}
const TXT = ['main character', 'soft launch', 'baddie', 'it girl', 'no thoughts', 'that girl', 'slay', 'obsessed', 'delulu', 'hot girl era', 'not sorry', 'mood']

// original vector stickers (the "glam" pack): bow, star and pin are free, the rest are paid
const SVG_DIMS = { bow: [92, 62, '0 0 90 60'], star: [84, 84, '0 0 100 100'], pin: [52, 76, '0 0 52 76'], disco: [86, 86, '0 0 100 100'], vinyl: [88, 88, '0 0 100 100'], ticket: [108, 58, '0 0 108 58'] }
export const PAID_STICKERS = new Set(['svg:disco', 'svg:vinyl', 'svg:ticket'])

export const STICKER_SETS = {
  cute: ['🍒', '🎀', '⭐', '💌', '🌸', '🦋', '🍓', '☁️', '🎞️', '🧸', '🌙', '🍀', '📌', '🎧', '🕯️', '💿'],
  baddie: ['💋', '🕶️', '💅', '🖤', '🪩', '🧿', '⛓️', '🦇', '👑', '💄', '✂️', '🧷'],
  glam: ['svg:bow', 'svg:star', 'svg:pin', 'svg:disco', 'svg:vinyl', 'svg:ticket'],
  words: TXT.map((t) => 'txt:' + t),
  arrows: Object.keys(DOODLES).map((k) => 'doodle:' + k),
}

export const TABS = [['cute', 'cute'], ['baddie', 'baddie'], ['glam', 'glam ✦'], ['words', 'words'], ['arrows', 'arrows'], ['photos', 'photos'], ['notes', 'notes']]

function SvgSticker({ name, small }) {
  const id = useId().replace(/:/g, '')
  const d = SVG_DIMS[name]
  if (!d) return null
  const k = small ? 0.5 : 1
  let art = null
  if (name === 'bow') art = (<><path d="M45 30C30 6 6 8 8 28C10 46 32 40 45 30Z" fill="#B3262E" /><path d="M45 30C60 6 84 8 82 28C80 46 58 40 45 30Z" fill="#B3262E" /><path d="M45 30L26 54L36 57L45 40Z" fill="#8E1C23" /><path d="M45 30L64 54L54 57L45 40Z" fill="#8E1C23" /><path d="M14 22C20 14 30 14 38 26M52 26C60 14 70 14 76 22" stroke="#E9777D" strokeWidth="2" strokeLinecap="round" fill="none" /><ellipse cx="45" cy="30" rx="7" ry="8.5" fill="#C93A42" /></>)
  if (name === 'star') art = (<><path d="M50 6L61 38L95 38L67 58L78 92L50 71L22 92L33 58L5 38L39 38Z" fill="#A31D2B" stroke="#C9CCD2" strokeWidth="5" strokeLinejoin="round" /><path d="M50 22L56 40L75 40L60 51L66 70L50 59L34 70L40 51L25 40L44 40Z" fill="#C4323F" /></>)
  if (name === 'pin') art = (<><path d="M26 44V72" stroke="#9AA0A6" strokeWidth="2.5" strokeLinecap="round" /><rect x="18" y="32" width="16" height="14" rx="3" fill="#8E1C23" /><path d="M8 34h36" stroke="#8E1C23" strokeWidth="5" strokeLinecap="round" /><ellipse cx="26" cy="18" rx="17" ry="15" fill="#C0272D" /><ellipse cx="20" cy="12" rx="6" ry="4" fill="#fff" opacity=".4" /></>)
  if (name === 'disco') art = (<><defs><pattern id={`${id}m`} width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#C9CCD2" /><rect width="5" height="5" fill="#F4F5F7" /><rect x="5" y="5" width="5" height="5" fill="#8A8F98" /><rect x="5" width="5" height="5" fill="#AEB2BA" /></pattern><radialGradient id={`${id}g`} cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" stopOpacity=".5" /><stop offset="1" stopColor="#000" stopOpacity=".45" /></radialGradient></defs><circle cx="50" cy="50" r="44" fill={`url(#${id}m)`} /><circle cx="50" cy="50" r="44" fill={`url(#${id}g)`} /></>)
  if (name === 'vinyl') art = (<><circle cx="50" cy="50" r="46" fill="#15110F" /><g fill="none" stroke="#2C2622" strokeWidth="1"><circle cx="50" cy="50" r="40" /><circle cx="50" cy="50" r="34" /><circle cx="50" cy="50" r="28" /><circle cx="50" cy="50" r="22" /></g><path d="M20 30A36 36 0 0 1 40 14" stroke="#fff" strokeOpacity=".25" strokeWidth="3" strokeLinecap="round" fill="none" /><circle cx="50" cy="50" r="15" fill="#9E1F2B" /><circle cx="50" cy="50" r="2.5" fill="#F4EDE1" /></>)
  if (name === 'ticket') art = (<><path d="M6 4H102V22a7 7 0 0 0 0 14V54H6V36a7 7 0 0 0 0-14Z" fill="#E8DCC6" stroke="#B8923F" strokeWidth="1.5" /><rect x="7" y="5" width="94" height="13" fill="#9E1F2B" /><text x="54" y="15" fontSize="8" fill="#F4EDE1" textAnchor="middle" letterSpacing="1.5" fontFamily="Space Mono,monospace">ADMIT ONE</text><path d="M82 22V52" stroke="#B8923F" strokeDasharray="3 3" /><text x="44" y="42" fontSize="17" fontWeight="700" fill="#332720" textAnchor="middle" fontFamily="Playfair Display,serif">No. 01</text></>)
  return <svg className="svgst" width={d[0] * k} height={d[1] * k} viewBox={d[2]} aria-hidden="true">{art}</svg>
}

export function Sticker({ content, small }) {
  if (content.startsWith('svg:')) return <SvgSticker name={content.slice(4)} small={small} />
  if (content.startsWith('doodle:')) {
    const d = DOODLES[content.slice(7)]
    if (!d) return null
    const k = small ? 0.5 : 1
    return (
      <svg className="doodle" width={d.w * k} height={d.h * k} viewBox={`0 0 ${d.w} ${d.h}`} fill="none" stroke="#1b1512" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {d.d.map((p, i) => <path key={i} d={p} strokeDasharray={d.dash && i === 0 ? '7 7' : undefined} />)}
      </svg>
    )
  }
  if (content.startsWith('txt:')) {
    const t = content.slice(4)
    return <span className={`txt-st v${t.length % 3}`}>{t}</span>
  }
  return <span className="emo">{content}</span>
}
