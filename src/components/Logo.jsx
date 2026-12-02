export default function Logo({ size = 64 }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle className="lm-ring" cx="32" cy="32" r="22" stroke="#873B43" strokeWidth="1.5" />
      <ellipse className="lm-orbit" cx="32" cy="32" rx="30" ry="11" transform="rotate(-24 32 32)" stroke="#C85B53" strokeWidth="1.2" />
      <path className="lm-star" d="M32 20L35.2 28.8L44 32L35.2 35.2L32 44L28.8 35.2L20 32L28.8 28.8Z" fill="#873B43" />
      <circle className="lm-dot" cx="59.4" cy="19.8" r="2.6" fill="#C85B53" />
    </svg>
  )
}
