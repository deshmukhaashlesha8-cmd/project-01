import { Sticker } from './Stickers'

export default function TemplatePreview({ items }) {
  return (
    <div className="tpl-prev" aria-hidden="true">
      {items.map((it, i) => (
        <div
          key={i}
          className={`bi ${it.kind}`}
          style={{
            left: `${it.x}%`, top: `${it.y}%`,
            transform: `translate(-50%,-50%) rotate(${it.rotation || 0}deg) scale(${0.42 * (it.scale || 1)})`,
            background: it.kind === 'note' ? it.color : undefined,
          }}
        >
          {it.kind === 'sticker' ? <Sticker content={it.content} /> : <p>{it.content}</p>}
        </div>
      ))}
    </div>
  )
}
