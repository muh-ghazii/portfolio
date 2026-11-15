// Komponen efek & interaksi: kursor, bola mengilap, magnet, tilt, reveal, lightbox.
import { useEffect, useRef, useState, useCallback } from 'react'

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

// Posisi mouse global (dinormalisasi -1..1), dibagi ke banyak komponen tanpa re-render.
const mouse = { x: 0, y: 0, nx: 0, ny: 0 }
if (typeof window !== 'undefined') {
  addEventListener('pointermove', (e) => {
    mouse.x = e.clientX
    mouse.y = e.clientY
    mouse.nx = (e.clientX / innerWidth) * 2 - 1
    mouse.ny = (e.clientY / innerHeight) * 2 - 1
  }, { passive: true })
}

/* ---------- Reveal saat masuk layar ---------- */
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children, style, ...rest }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`rv ${shown ? 'in' : ''} ${className}`}
      style={{ ...style, transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}

/* ---------- Judul yang muncul per kata dari balik masker ---------- */
export function SplitHeading({ as: Tag = 'h2', text, className = '' }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { threshold: 0.3 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <Tag ref={ref} className={`split ${shown ? 'in' : ''} ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ transitionDelay: `${i * 45}ms` }}>{w}</span>
          </span>{' '}
        </span>
      ))}
    </Tag>
  )
}

/* ---------- Kursor kustom: titik + cincin yang menyusul ---------- */
export function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)
  const [enabled] = useState(finePointer)

  useEffect(() => {
    if (!enabled) return
    document.documentElement.classList.add('has-cursor')
    let rx = innerWidth / 2, ry = innerHeight / 2, raf
    const loop = () => {
      rx += (mouse.x - rx) * 0.16
      ry += (mouse.y - ry) * 0.16
      if (dot.current) dot.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    const over = (e) => {
      const t = e.target.closest('[data-cursor], a, button')
      const r = ring.current
      if (!r) return
      r.classList.remove('is-link', 'is-view')
      dot.current?.classList.remove('hide')
      if (!t) return
      const kind = t.getAttribute('data-cursor')
      if (kind) {
        r.classList.add('is-view')
        dot.current?.classList.add('hide')
        label.current.textContent = kind
      } else r.classList.add('is-link')
    }
    const down = () => ring.current?.classList.add('is-down')
    const up = () => ring.current?.classList.remove('is-down')
    const leave = () => { dot.current.style.opacity = 0; ring.current.style.opacity = 0 }
    const enter = () => { dot.current.style.opacity = 1; ring.current.style.opacity = 1 }
    document.addEventListener('pointerover', over)
    document.addEventListener('pointerdown', down)
    document.addEventListener('pointerup', up)
    document.documentElement.addEventListener('pointerleave', leave)
    document.documentElement.addEventListener('pointerenter', enter)
    return () => {
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
      document.removeEventListener('pointerover', over)
      document.removeEventListener('pointerdown', down)
      document.removeEventListener('pointerup', up)
      document.documentElement.removeEventListener('pointerleave', leave)
      document.documentElement.removeEventListener('pointerenter', enter)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <>
      <div className="cursor-ring" ref={ring}><span ref={label}></span></div>
      <div className="cursor-dot" ref={dot}></div>
    </>
  )
}

/* ---------- Bola-bola mengilap yang bergerak mengikuti mouse ---------- */
const SPHERES = [
  { c: 'blue', size: 380, x: -13, y: -10, depth: 38 },
  { c: 'silver', size: 140, x: 76, y: 9, depth: -55 },
  { c: 'cyan', size: 290, x: 88, y: 60, depth: 30 },
  { c: 'navy', size: 210, x: 26, y: 93, depth: -40 },
  { c: 'pearl', size: 78, x: 58, y: 5, depth: 70 },
  { c: 'indigo', size: 110, x: 52, y: 88, depth: -25 },
]
export function Spheres() {
  const refs = useRef([])
  const box = useRef(null)
  // Setelah melewati hero, bola meredup & memburam supaya teks tetap terbaca.
  useEffect(() => {
    const on = () => box.current?.classList.toggle('dim', scrollY > innerHeight * 0.55)
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    if (prefersReduced()) return
    let raf, cx = 0, cy = 0
    const loop = () => {
      cx += (mouse.nx - cx) * 0.05
      cy += (mouse.ny - cy) * 0.05
      const sy = scrollY
      refs.current.forEach((el, i) => {
        if (!el) return
        const d = SPHERES[i].depth
        el.style.transform = `translate3d(${cx * d}px, ${cy * d - sy * d * 0.004}px, 0)`
      })
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="spheres" aria-hidden="true" ref={box}>
      {SPHERES.map((s, i) => (
        <div key={i} className="sphere-wrap" ref={(el) => (refs.current[i] = el)}
          style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <div className={`sphere sphere-${s.c}`}
            style={{ width: s.size, height: s.size, animationDelay: `${-i * 2.1}s` }} />
        </div>
      ))}
    </div>
  )
}

/* ---------- Elemen magnetis: tertarik ke arah kursor ---------- */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !finePointer() || prefersReduced()) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
    }
    const reset = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset) }
  }, [strength])
  return <span ref={ref} className={`magnetic ${className}`}>{children}</span>
}

/* ---------- Kartu yang miring 3D + cahaya mengikuti kursor ---------- */
export function Tilt({ as: Tag = 'div', className = '', max = 7, children, ...rest }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const fine = finePointer() && !prefersReduced()
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
      if (fine) el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max}deg) translateY(-4px)`
    }
    const reset = () => { el.style.transform = '' }
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', reset)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset) }
  }, [max])
  return <Tag ref={ref} className={`tilt ${className}`} {...rest}>{children}</Tag>
}

/* ---------- Angka yang menghitung naik ---------- */
export function CountUp({ to, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (prefersReduced()) { setVal(to); return }
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / duration)
        setVal(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to, duration])
  return <span ref={ref}>{val}{suffix}</span>
}

/* ---------- Teks peran yang berganti ---------- */
export function RoleRotator({ items, interval = 2400 }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % items.length), interval)
    return () => clearInterval(id)
  }, [items.length, interval])
  return (
    <span className="rotator" aria-live="polite">
      {items.map((t, k) => (
        <span key={t} className={k === i ? 'on' : k === (i - 1 + items.length) % items.length ? 'off' : ''}>{t}</span>
      ))}
    </span>
  )
}

/* ---------- Lencana teks berputar ---------- */
export function SpinBadge({ text, children }) {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <defs><path id="circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text><textPath href="#circle">{text}</textPath></text>
      </svg>
      <div className="spin-core">{children}</div>
    </div>
  )
}

/* ---------- Bilah progres gulir ---------- */
export function ScrollProgress() {
  const ref = useRef(null)
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight
      if (ref.current) ref.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`
    }
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])
  return <div className="progress" ref={ref} />
}

/* ---------- Lightbox galeri ---------- */
export function useLightbox() {
  const [state, setState] = useState(null) // { items:[{src,caption}], index }
  const open = useCallback((items, index = 0) => setState({ items, index }), [])
  const close = useCallback(() => setState(null), [])
  const step = useCallback((d) => setState((s) => s && { ...s, index: (s.index + d + s.items.length) % s.items.length }), [])

  useEffect(() => {
    if (!state) return
    const key = (e) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', key); document.body.style.overflow = '' }
  }, [state, close, step])

  const view = state && (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={close}>
      <figure className="lb-frame" onClick={(e) => e.stopPropagation()}>
        <img key={state.items[state.index].src} src={state.items[state.index].src} alt={state.items[state.index].caption || ''} />
        {state.items[state.index].caption && <figcaption>{state.items[state.index].caption}</figcaption>}
      </figure>
      <button className="lb-btn lb-close" onClick={close} aria-label="Tutup">✕</button>
      {state.items.length > 1 && (
        <>
          <button className="lb-btn lb-prev" onClick={(e) => { e.stopPropagation(); step(-1) }} aria-label="Sebelumnya">←</button>
          <button className="lb-btn lb-next" onClick={(e) => { e.stopPropagation(); step(1) }} aria-label="Berikutnya">→</button>
          <div className="lb-count">{state.index + 1} / {state.items.length}</div>
        </>
      )}
    </div>
  )
  return { open, view }
}

/* ---------- Bagian aktif di navigasi ---------- */
export function useActiveSection(ids) {
  const [active, setActive] = useState('')
  useEffect(() => {
    const on = () => {
      let cur = ''
      ids.forEach((id) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < innerHeight * 0.35) cur = id
      })
      setActive(cur)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [ids])
  return active
}
