import { useEffect, useRef, useState } from 'react'

// روبوت DIBEX (من اللوجو) — عينيه بتتبع الماوس، والإريال بيتهز، وبيرمش كل شوية
export default function Robot({ lines = [], label = '' }) {
  const wrap = useRef(null)
  const [eye, setEye] = useState({ x: 0, y: 0 })
  const [blink, setBlink] = useState(false)
  const [i, setI] = useState(0)
  const [typed, setTyped] = useState('')

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0
    const loop = () => { x += (tx - x) * 0.18; y += (ty - y) * 0.18; setEye({ x, y }); if (Math.abs(tx - x) + Math.abs(ty - y) > 0.01) raf = requestAnimationFrame(loop); else raf = 0 }
    const move = (e) => {
      const r = wrap.current?.getBoundingClientRect(); if (!r) return
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height * 0.45)
      const d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 400)
      tx = (dx / d) * 9 * k; ty = (dy / d) * 7 * k
      if (!raf && !reduce) raf = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move, { passive: true })
    let bt
    const blinkLoop = () => { bt = setTimeout(() => { setBlink(true); setTimeout(() => setBlink(false), 140); blinkLoop() }, 2600 + Math.random() * 2600) }
    if (!reduce) blinkLoop()
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); clearTimeout(bt) }
  }, [])

  // الكلام اللي في البالونة بيتكتب حرف حرف
  useEffect(() => {
    if (!lines.length) return
    const full = lines[i % lines.length]
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(full); const t = setTimeout(() => setI((n) => n + 1), 2400); return () => clearTimeout(t) }
    let n = 0
    const t = setInterval(() => { n++; setTyped(full.slice(0, n)); if (n >= full.length) { clearInterval(t) } }, 70)
    const next = setTimeout(() => setI((v) => v + 1), full.length * 70 + 1700)
    return () => { clearInterval(t); clearTimeout(next) }
  }, [i, lines])

  return (
    <div className="robot" ref={wrap}>
      <div className="bubble" role="status" aria-label={`${label}: ${lines[i % lines.length] || ''}`}>
        <span dir="ltr" aria-hidden="true">{typed}<i className="caret" /></span>
      </div>
      <svg viewBox="0 0 400 360" aria-hidden="true">
        <defs>
          <linearGradient id="rb-p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b02aa6" /><stop offset="1" stopColor="#7a0f74" /></linearGradient>
          <radialGradient id="rb-ball" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#d670cf" /><stop offset=".45" stopColor="#9b1694" /><stop offset="1" stopColor="#5f0b5a" /></radialGradient>
        </defs>
        {/* أقواس الكود */}
        <g className="rb-br" fill="none" stroke="#d9c7e0" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
          <path className="l" d="M62 150 L28 186 L62 222" /><path className="r" d="M338 150 L372 186 L338 222" />
        </g>
        {/* الإريال */}
        <g className="rb-ant"><rect x="194" y="28" width="12" height="48" rx="5" fill="#cfc4d6" /><circle cx="200" cy="26" r="20" fill="url(#rb-ball)" /></g>
        {/* السماعات */}
        <rect x="88" y="128" width="40" height="104" rx="20" fill="url(#rb-p)" />
        <rect x="272" y="128" width="40" height="104" rx="20" fill="url(#rb-p)" />
        {/* الراس + ذيل بالونة الكلام */}
        <rect x="106" y="62" width="188" height="130" rx="60" fill="url(#rb-p)" />
        <path d="M150 300 L140 342 L198 300 Z" fill="#23282d" />
        <rect x="110" y="78" width="180" height="228" rx="56" fill="#23282d" stroke="rgba(255,255,255,.14)" strokeWidth="3" />
        <rect x="132" y="98" width="136" height="186" rx="40" fill="#fff" />
        {/* الوش */}
        <g transform={`translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`}>
          <g className={`rb-eyes${blink ? ' blink' : ''}`}>
            <ellipse cx="172" cy="172" rx="14" ry="14" fill="#23282d" /><ellipse cx="228" cy="172" rx="14" ry="14" fill="#23282d" />
            <circle cx="176" cy="167" r="4" fill="#fff" opacity=".7" /><circle cx="232" cy="167" r="4" fill="#fff" opacity=".7" />
          </g>
          <path d="M178 214 q22 22 44 0" fill="none" stroke="#23282d" strokeWidth="9" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}
