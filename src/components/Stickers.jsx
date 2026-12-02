const DOODLES = {
  'arrow-right': { w: 90, h: 36, d: ['M4 18H76', 'M64 8L78 18L64 28'], dash: true },
  'arrow-curve': { w: 90, h: 56, d: ['M6 48C16 8 60 4 80 40', 'M68 33L80 40L80 26'], dash: true },
  'arrow-loop': { w: 90, h: 50, d: ['M6 40C30 40 36 8 26 8C14 8 24 40 78 20', 'M64 18L78 20L69 31'], dash: true },
  'arrow-down': { w: 40, h: 64, d: ['M20 4V52', 'M10 42L20 56L30 42'], dash: true },
  'dash-line': { w: 100, h: 16, d: ['M4 8H96'], dash: true },
  squiggle: { w: 100, h: 24, d: ['M4 12q8-12 16 0t16 0t16 0t16 0t16 0'], dash: false },
}
const TXT = ['main character', 'soft launch', 'baddie', 'it girl', 'no thoughts', 'that girl', 'slay', 'obsessed', 'delulu', 'hot girl era', 'not sorry', 'mood']

export const STICKER_SETS = {
  cute: ['🍒', '🎀', '⭐', '💌', '🌸', '🦋', '🍓', '☁️', '🎞️', '🧸', '🌙', '🍀', '📌', '🎧', '🕯️', '💿'],
  baddie: ['💋', '🕶️', '💅', '🖤', '🪩', '🧿', '⛓️', '🦇', '👑', '💄', '✂️', '🧷'],
  words: TXT.map((t) => 'txt:' + t),
  arrows: Object.keys(DOODLES).map((k) => 'doodle:' + k),
}

export const TABS = [['cute', 'cute'], ['baddie', 'baddie'], ['words', 'words'], ['arrows', 'arrows'], ['photos', 'photos'], ['notes', 'notes']]

export function Sticker({ content, small }) {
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
