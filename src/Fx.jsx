import { useEffect, useRef, useState } from 'react'

export const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches

// ماوس مخصوص: نقطة بنفسجي + دايرة بتلحقها، وبتكبر على الزراير واللينكات
export function Cursor() {
  const dot = useRef(null), ring = useRef(null)
  useEffect(() => {
    if (!finePointer() || reduced()) return
    document.documentElement.classList.add('has-cursor')
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, live = true
    const move = (e) => {
      x = e.clientX; y = e.clientY
      document.documentElement.classList.add('cur-on')
      if (dot.current) dot.current.style.transform = `translate(${x}px, ${y}px)`
      const t = e.target.closest?.('a, button, [data-hover], input, select, textarea, label')
      ring.current?.classList.toggle('big', !!t)
      if (!raf) raf = requestAnimationFrame(loop)
    }
    const loop = () => {
      raf = 0; rx += (x - rx) * 0.18; ry += (y - ry) * 0.18
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`
      if (live && (Math.abs(x - rx) > 0.3 || Math.abs(y - ry) > 0.3)) raf = requestAnimationFrame(loop)
    }
    const out = () => document.documentElement.classList.add('cur-out'), over = () => document.documentElement.classList.remove('cur-out')
    addEventListener('pointermove', move, { passive: true }); document.addEventListener('mouseleave', out); document.addEventListener('mouseenter', over)
    return () => { live = false; removeEventListener('pointermove', move); document.removeEventListener('mouseleave', out); document.removeEventListener('mouseenter', over); cancelAnimationFrame(raf); document.documentElement.classList.remove('has-cursor') }
  }, [])
  return <><i ref={ring} className="cur-ring" aria-hidden="true" /><i ref={dot} className="cur-dot" aria-hidden="true" /></>
}

// الزرار بيتشد ناحية الماوس شوية
export function Magnetic({ as: Tag = 'a', className = '', children, strength = 0.25, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el || !finePointer() || reduced()) return
    const move = (e) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)` }
    const leave = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, [strength])
  return <Tag ref={ref} className={`mag ${className}`} {...rest}>{children}</Tag>
}

// كارت بيميل مع الماوس
export function Tilt({ className = '', children, max = 8, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el || !finePointer() || reduced()) return
    let raf = 0
    const move = (e) => {
      const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => { el.style.setProperty('--rx', `${(0.5 - py) * max}deg`); el.style.setProperty('--ry', `${(px - 0.5) * max}deg`); el.style.setProperty('--mx', `${px * 100}%`); el.style.setProperty('--my', `${py * 100}%`) })
    }
    const leave = () => { cancelAnimationFrame(raf); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') }
    el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf) }
  }, [max])
  return <div ref={ref} className={`tilt ${className}`} {...rest}>{children}</div>
}

// تقدّم السكرول جوه قسم (0 → 1) — ناعم ومن غير ما يعيد رسم React كل فريم
export function useScrollProgress(ref, onProgress) {
  useEffect(() => {
    const el = ref.current; if (!el) return
    let raf = 0, cur = 0, target = 0, on = false
    const measure = () => { const r = el.getBoundingClientRect(); const total = r.height - innerHeight; target = Math.min(1, Math.max(0, -r.top / (total || 1))) }
    const loop = () => { cur += (target - cur) * 0.14; if (Math.abs(target - cur) < 0.0005) cur = target; onProgress(cur); raf = cur !== target && on ? requestAnimationFrame(loop) : 0 }
    const kick = () => { measure(); if (!raf) raf = requestAnimationFrame(loop) }
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick() }, { rootMargin: '200px 0px' })
    io.observe(el); addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick)
    return () => { io.disconnect(); removeEventListener('scroll', kick); removeEventListener('resize', kick); cancelAnimationFrame(raf) }
  }, [ref, onProgress])
}

// عدّاد بيظهر لما القسم يبان
export function useInView(ref, margin = '-10% 0px') {
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { rootMargin: margin })
    io.observe(el); return () => io.disconnect()
  }, [ref, margin])
  return seen
}
