import { useEffect, useMemo, useState } from 'react'
import {
  profile, navLinks, roles, heroBadges, stats, marquee, about, projects, awards,
  experience, volunteer, education, certificates, research, dataWorks,
} from './data.js'
import {
  Reveal, SplitHeading, Cursor, Spheres, Magnetic, Tilt, CountUp, RoleRotator,
  SpinBadge, ScrollProgress, useLightbox, useActiveSection,
} from './fx.jsx'

/* ---------- tema gelap (Cirrel) / terang (abu PS2) ---------- */
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem('theme', theme) } catch { /* abaikan */ }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

const Label = ({ n, children }) => (
  <Reveal className="label"><span className="label-n">{n}</span>{children}</Reveal>
)

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M3 13L13 3M13 3H5M13 3V11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* ---------- Navigasi ---------- */
function Nav({ theme, toggle }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const ids = useMemo(() => navLinks.map((l) => l.id), [])
  const active = useActiveSection(ids)
  useEffect(() => {
    const on = () => setScrolled(scrollY > 30)
    on(); addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
      <nav className="nav glass">
        <ul className={open ? 'open' : ''}>
          {navLinks.map((l) => (
            <li key={l.id}>
              <a href={`#${l.id}`} className={active === l.id ? 'active' : ''} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="icon-btn glass" onClick={toggle} aria-label={theme === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'}>
            {theme === 'dark' ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
            )}
          </button>
          <button className="icon-btn glass burger" onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open}>
            <span /><span />
          </button>
        </div>
      </nav>
    </header>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Reveal className="status glass"><i className="pulse" />Terbuka untuk magang & kolaborasi</Reveal>
          <h1 className="hero-name">
            <span className="line"><span>{profile.first}</span></span>
            <span className="line"><span className="outline">{profile.last}</span></span>
          </h1>
          <Reveal className="hero-role" delay={350}>
            <span className="muted">Saya</span> <RoleRotator items={roles} />
          </Reveal>
          <Reveal as="p" className="hero-lead" delay={450}>{profile.headline}</Reveal>
          <Reveal className="hero-cta" delay={550}>
            <Magnetic><a href="#proyek" className="btn btn-primary">Lihat proyek <Arrow /></a></Magnetic>
            <Magnetic><a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-glass glass">LinkedIn</a></Magnetic>
          </Reveal>
          <Reveal className="hero-badges" delay={650}>
            {heroBadges.map((b) => <span key={b} className="chip glass">{b}</span>)}
          </Reveal>
        </div>

        <Reveal className="hero-visual" delay={200}>
          <Tilt className="photo-card glass" max={9} data-cursor="Halo!">
            <div className="photo-inner">
              <img src={profile.photo} alt={`Foto ${profile.name}`} />
              <div className="photo-sheen" />
            </div>
            <div className="photo-meta">
              <div>
                <strong>{profile.name}</strong>
                <span>Teknologi Informasi · ULM</span>
              </div>
              <span className="live-dot" title="Aktif" />
            </div>
          </Tilt>
          <div className="float-chip glass fc-1"><b>Ketua</b> HMTI FT ULM 2026</div>
          <div className="float-chip glass fc-2"><b>Juara 1</b> Essay Nasional</div>
          <SpinBadge text="SOFTWARE ENGINEER · UI/UX DESIGNER · ">
            <Arrow />
          </SpinBadge>
        </Reveal>
      </div>

      <div className="wrap">
        <Reveal className="stats glass" delay={300}>
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <b><CountUp to={s.value} suffix={s.suffix} /></b>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
      <a href="#tentang" className="scroll-cue" aria-label="Gulir ke bawah"><span /></a>
    </section>
  )
}

/* ---------- Marquee keahlian ---------- */
function Marquee() {
  const row = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-label="Keahlian">
      <div className="mq-track">
        {row.map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </div>
      <div className="mq-track reverse" aria-hidden="true">
        {[...row].reverse().map((t, i) => <span key={i}>{t}<i>✦</i></span>)}
      </div>
    </div>
  )
}

/* ---------- Jam analog (WITA) ---------- */
function Clock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => { const id = setInterval(() => setNow(new Date()), 1000); return () => clearInterval(id) }, [])
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Makassar', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(now)
  const get = (t) => +parts.find((p) => p.type === t).value
  const h = get('hour'), m = get('minute'), s = get('second')
  const label = new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Makassar', weekday: 'long', day: 'numeric', month: 'long' }).format(now)
  return (
    <div className="clock-card">
      <svg className="clock" viewBox="0 0 100 100" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => (
          <line key={i} x1="50" y1="6" x2="50" y2={i % 5 ? 8.5 : 11} className={i % 5 ? 'tick' : 'tick big'} transform={`rotate(${i * 6} 50 50)`} />
        ))}
        <line x1="50" y1="50" x2="50" y2="27" className="hand h" transform={`rotate(${(h % 12) * 30 + m * 0.5} 50 50)`} />
        <line x1="50" y1="50" x2="50" y2="17" className="hand m" transform={`rotate(${m * 6 + s * 0.1} 50 50)`} />
        <line x1="50" y1="56" x2="50" y2="13" className="hand s" transform={`rotate(${s * 6} 50 50)`} />
        <circle cx="50" cy="50" r="2.6" className="pin" />
      </svg>
      <div>
        <b>{String(h).padStart(2, '0')}.{String(m).padStart(2, '0')} <small>WITA</small></b>
        <span>{label}</span>
        <span className="muted">{profile.location}</span>
      </div>
    </div>
  )
}

/* ---------- Tentang (bento) ---------- */
function About() {
  return (
    <section id="tentang" className="section">
      <div className="wrap">
        <Label n="01">Tentang</Label>
        <SplitHeading text={about.title} />
        <div className="bento">
          <Reveal className="b-card glass b-about">
            {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </Reveal>
          <Reveal className="b-card glass b-clock" delay={80}><Clock /></Reveal>
          <Reveal className="b-card glass b-focus" delay={140}>
            <h3 className="card-k">Fokus</h3>
            <ul>
              {about.focus.map((f) => (
                <li key={f.t}><b>{f.t}</b><span>{f.d}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="b-card glass b-lang" delay={200}>
            <h3 className="card-k">Bahasa</h3>
            {about.languages.map((l) => (
              <div className="lang" key={l.name}>
                <div><b>{l.name}</b><span>{l.level}</span></div>
                <div className="bar"><i style={{ '--w': `${l.pct}%` }} /></div>
              </div>
            ))}
          </Reveal>
          <Reveal className="b-card glass b-now" delay={260}>
            <h3 className="card-k">Sedang dijalani</h3>
            <ul className="now-list">
              <li><i className="pulse" />Ketua HMTI FT ULM</li>
              <li><i className="pulse" />Samsung Innovation Campus Batch 8</li>
              <li><i className="pulse" />GenBI Komisariat ULM</li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Proyek ---------- */
function ProjectCard({ p, i, onOpen }) {
  const [shot, setShot] = useState(0)
  useEffect(() => {
    if (p.images.length < 2) return
    const id = setInterval(() => setShot((v) => (v + 1) % p.images.length), 2600)
    return () => clearInterval(id)
  }, [p.images.length])
  return (
    <Reveal className={`project ${i % 2 ? 'flip' : ''}`}>
      <Tilt className={`project-media glass ${p.portrait ? 'portrait' : ''}`} max={5} data-cursor="Lihat"
        onClick={() => onOpen(p.images.map((src, k) => ({ src, caption: `${p.title} · ${k + 1}/${p.images.length}` })), shot)}>
        <div className="media-stage">
          {p.images.map((src, k) => (
            <img key={src} src={src} alt={`${p.title} tangkapan layar ${k + 1}`} className={k === shot ? 'on' : ''} loading="lazy" />
          ))}
        </div>
        {p.images.length > 1 && (
          <div className="dots">{p.images.map((_, k) => <i key={k} className={k === shot ? 'on' : ''} />)}</div>
        )}
      </Tilt>
      <div className="project-info">
        <div className="project-top"><span className="idx">0{i + 1}</span><span>{p.date}</span></div>
        <h3>{p.title}</h3>
        <p className="project-sub">{p.subtitle} · {p.course}</p>
        <p>{p.desc}</p>
        <div className="chips">
          {p.tags.map((t) => <span className="chip glass" key={t}>{t}</span>)}
          <span className="chip chip-solid">{p.status}</span>
        </div>
        {p.links && (
          <div className="paper-actions">
            {p.links.map((l) => (
              <a key={l.href} className="btn btn-glass glass" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} <Arrow /></a>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  )
}

function Projects({ onOpen }) {
  return (
    <section id="proyek" className="section">
      <div className="wrap">
        <Label n="02">Proyek</Label>
        <SplitHeading text="Hal-hal yang pernah saya bangun." />
        <div className="projects">
          {projects.map((p, i) => <ProjectCard key={p.id} p={p} i={i} onOpen={onOpen} />)}
        </div>

      </div>
    </section>
  )
}


/* ---------- Analisis & visualisasi data ---------- */
function DataWorks({ onOpen }) {
  return (
    <section id="data" className="section">
      <div className="wrap">
        <Label n="03">Data</Label>
        <SplitHeading text="Analisis dan visualisasi data." />
        <div className="dataworks">
          {dataWorks.map((w, i) => (
            <Reveal key={w.title} delay={i * 80} className={i === 0 ? 'dw-wide' : ''}>
              <Tilt as="article" className="dw glass" max={3}>
                {w.images.length > 0 ? (
                  <button className="dw-media" data-cursor="Lihat"
                    onClick={() => onOpen(w.images.map((src, k) => ({ src, caption: `${w.title} · ${k + 1}/${w.images.length}` })))}>
                    <img src={w.images[0]} alt={w.title} loading="lazy" />
                    {w.images.length > 1 && <span className="dw-count">{w.images.length} gambar</span>}
                  </button>
                ) : (
                  <div className="dw-media dw-sheets">
                    {w.sheets.map((t, k) => <span key={t} style={{ '--i': k }}>{t}</span>)}
                  </div>
                )}
                <div className="dw-body">
                  <span className="chip chip-solid">{w.tool}</span>
                  <h3>{w.title}</h3>
                  <p className="paper-desc">{w.desc}</p>
                  {w.highlights && (
                    <div className="paper-hl">{w.highlights.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
                  )}
                  <div className="chips">{w.tags.map((t) => <span className="chip glass" key={t}>{t}</span>)}</div>
                  <div className="paper-actions">
                    {w.links.map((l) => (
                      <a key={l.href} className="btn btn-glass glass" href={l.href} target="_blank" rel="noopener noreferrer" {...(l.download ? { download: true } : {})}>
                        {l.label} <Arrow />
                      </a>
                    ))}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Riset & karya tulis ---------- */
function Research({ onOpen }) {
  return (
    <section id="riset" className="section">
      <div className="wrap">
        <Label n="04">Riset & Karya Tulis</Label>
        <SplitHeading text="Riset dan karya tulis ilmiah." />
        <div className="papers">
          {research.map((r, i) => (
            <Reveal key={r.title} delay={i * 80}>
              <Tilt as="article" className={`paper ${r.pdf ? 'glass' : 'glass-dark paper-plain'}`} max={4}>
                {r.cover && (
                  <button className="paper-cover" data-cursor="Lihat" onClick={() => onOpen([{ src: r.cover, caption: r.title }])}>
                    <img src={r.cover} alt={`Halaman sampul ${r.title}`} loading="lazy" />
                  </button>
                )}
                <div className="paper-body">
                  <div className="paper-k"><span className="chip chip-solid">{r.kind}</span><span className="muted">{r.event}</span></div>
                  <h3>{r.title}</h3>
                  {r.role && <p className="paper-role">{r.role}</p>}
                  <p className="paper-desc">{r.desc}</p>
                  {r.highlights && (
                    <div className="paper-hl">{r.highlights.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
                  )}
                  <div className="chips">{r.tags.map((t) => <span className="chip glass" key={t}>{t}</span>)}</div>
                  {r.pdf && (
                    <div className="paper-actions">
                      <Magnetic><a className="btn btn-primary" href={r.pdf} target="_blank" rel="noopener noreferrer">Baca PDF <Arrow /></a></Magnetic>
                      <a className="btn btn-glass glass" href={r.pdf} download>Unduh · {r.pages} hlm</a>
                    </div>
                  )}
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Prestasi ---------- */
function Awards({ onOpen }) {
  const items = awards.map((a) => ({ src: a.image, caption: a.title }))
  return (
    <section id="prestasi" className="section">
      <div className="wrap">
        <Label n="05">Prestasi</Label>
        <SplitHeading text="Penghargaan dan gelar kehormatan." />
        <div className="awards">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 90}>
              <Tilt as="article" className="award glass" max={6} data-cursor="Lihat" onClick={() => onOpen(items, i)}>
                <div className="award-img"><img src={a.image} alt={a.title} loading="lazy" /></div>
                <div className="award-body">
                  <div className="award-rank"><small>{a.rankLabel}</small>{a.rank}</div>
                  <div>
                    <span className="chip glass">{a.level} · {a.date}</span>
                    <h3>{a.title}</h3>
                    <p className="muted">{a.issuer}</p>
                    {a.desc && <p>{a.desc}</p>}
                  </div>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Pengalaman & volunteer ---------- */
function Experience({ onOpen }) {
  return (
    <section id="pengalaman" className="section">
      <div className="wrap">
        <Label n="06">Pengalaman</Label>
        <SplitHeading text="Organisasi, program, dan kepemimpinan." />
        <ol className="timeline">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.title} className={`tl ${e.current ? 'current' : ''}`} delay={i * 40}>
              <span className="tl-node" />
              <Tilt className="tl-card glass" max={3}>
                <div className="tl-head">
                  <div>
                    <h3>{e.title}</h3>
                    <p className="tl-org">{e.org} · {e.place}</p>
                  </div>
                  <span className="tl-date">{e.current && <i className="pulse" />}{e.date}</span>
                </div>
                {e.points && <ul className="tl-points">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>}
              </Tilt>
            </Reveal>
          ))}
        </ol>

        <div className="subhead">
          <Label n="06b">Volunteer</Label>
        </div>
        {volunteer.map((v) => (
          <Reveal key={v.title}>
            <Tilt className="volunteer glass" max={4}>
              <button className="vol-img" data-cursor="Lihat" onClick={() => onOpen([{ src: v.image, caption: v.title }])}>
                <img src={v.image} alt={`Sertifikat ${v.title}`} loading="lazy" />
              </button>
              <div>
                <span className="chip glass">{v.date}</span>
                <h3>{v.title}</h3>
                <p className="muted">{v.org}</p>
                <p>{v.desc}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/* ---------- Pendidikan ---------- */
function Education() {
  return (
    <section id="pendidikan" className="section">
      <div className="wrap">
        <Label n="07">Pendidikan</Label>
        <SplitHeading text="Tempat saya belajar." />
        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 90} className={e.current ? 'edu-main' : ''}>
              <Tilt className={`edu-card ${e.current ? 'glass-dark' : 'glass'}`} max={4}>
                <div className="edu-top">
                  <span className="tl-date">{e.current && <i className="pulse" />}{e.date}</span>
                  {e.score && <span className="score"><small>Nilai rata-rata</small>{e.score}</span>}
                </div>
                <h3>{e.school}</h3>
                <p className="edu-major">{e.major}</p>
                {e.desc && <p>{e.desc}</p>}
                {e.points && (
                  <div className="edu-points">
                    {e.points.map(([t, d]) => <div key={t}><b>{t}</b><span>{d}</span></div>)}
                  </div>
                )}
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Sertifikat ---------- */
function Certificates({ onOpen }) {
  const filters = ['Semua', 'Dicoding', 'Cisco', 'Lainnya']
  const [f, setF] = useState('Semua')
  const list = certificates.filter((c) =>
    f === 'Semua' ? true : f === 'Lainnya' ? !['Dicoding', 'Cisco'].includes(c.issuer) : c.issuer === f)
  const count = (x) => certificates.filter((c) =>
    x === 'Semua' ? true : x === 'Lainnya' ? !['Dicoding', 'Cisco'].includes(c.issuer) : c.issuer === x).length
  return (
    <section id="sertifikat" className="section">
      <div className="wrap">
        <Label n="08">Sertifikat</Label>
        <div className="cert-head">
          <SplitHeading text="Lisensi dan sertifikasi." />
          <div className="filters glass" role="tablist">
            {filters.map((x) => (
              <button key={x} role="tab" aria-selected={f === x} className={f === x ? 'on' : ''} onClick={() => setF(x)}>
                {x}<sup>{count(x)}</sup>
              </button>
            ))}
          </div>
        </div>
        <div className="certs" key={f}>
          {list.map((c, i) => (
            <Reveal key={c.title} delay={i * 50}>
              <Tilt as="button" className="cert glass" max={6} data-cursor="Lihat"
                onClick={() => onOpen(list.map((x) => ({ src: x.image, caption: `${x.title} · ${x.issuer}` })), i)}>
                <div className="cert-img"><img src={c.image} alt={`Sertifikat ${c.title}`} loading="lazy" /></div>
                <div className="cert-body">
                  <b>{c.title}</b>
                  <span>{c.issuer} · {c.date}</span>
                </div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Kontak ---------- */
function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* abaikan */ }
  }
  return (
    <section id="kontak" className="section contact">
      <div className="wrap">
        <Reveal className="contact-card glass-dark">
          <Label n="09">Kontak</Label>
          <h2 className="contact-title">Punya ide proyek<br />atau peluang? <span className="outline">Mari ngobrol.</span></h2>
          <p>Terbuka untuk magang Software Engineer, kolaborasi proyek teknologi, dan kegiatan komunitas.</p>
          <div className="contact-actions">
            <Magnetic strength={0.4}>
              <a className="big-cta" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <span>Sapa di LinkedIn</span><Arrow />
              </a>
            </Magnetic>
            {profile.email && (
              <button className="btn btn-glass glass" onClick={copy}>{copied ? 'Email disalin ✓' : profile.email}</button>
            )}
          </div>
        </Reveal>
      </div>
      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Dibuat dengan React · {profile.location}</span>
        <a href="#top" className="to-top">Kembali ke atas ↑</a>
      </footer>
    </section>
  )
}

export default function App() {
  const [theme, toggle] = useTheme()
  const { open, view } = useLightbox()
  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Spheres />
      <ScrollProgress />
      <Cursor />
      <Nav theme={theme} toggle={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Projects onOpen={open} />
        <DataWorks onOpen={open} />
        <Research onOpen={open} />
        <Awards onOpen={open} />
        <Experience onOpen={open} />
        <Education />
        <Certificates onOpen={open} />
        <Contact />
      </main>
      {view}
    </>
  )
}
