import { useEffect, useMemo, useState } from 'react'
import Robot from './Robot'
import { CONFIG, SERVICES, T } from './content'

const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`

function useLang() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem('dbx-lang') || 'ar' } catch { return 'ar' } })
  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = T[lang].title
    try { localStorage.setItem('dbx-lang', lang) } catch { /* */ }
  }, [lang])
  return [lang, setLang]
}

// الأقسام بتظهر وإنتي نازلة (مرة واحدة)
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-rv]')
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach((e) => io.observe(e)); return () => io.disconnect()
  }, [])
}

function Header({ t, lang, setLang }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 20); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  return (
    <header className={`hd${solid ? ' solid' : ''}`}>
      <div className="wrap hd-in">
        <a href="#top" className="brand" aria-label="DIBEX"><img src="/img/icon-192.png" alt="" width="44" height="44" /><img src="/img/dibex-word-480.webp" alt="DIBEX" className="word" width="120" height="26" /></a>
        <nav className={`nav${open ? ' open' : ''}`} aria-label={t.menu}>
          {t.nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#contact" className="btn sm nav-cta" onClick={() => setOpen(false)}>{t.cta}</a>
        </nav>
        <div className="hd-tools">
          <button type="button" className="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label={lang === 'ar' ? 'English' : 'العربية'}>{t.lang}</button>
          <a href="#contact" className="btn sm hd-cta">{t.cta}</a>
          <button type="button" className={`burger${open ? ' x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t.close : t.menu}><i /><i /></button>
        </div>
      </div>
    </header>
  )
}

function Hero({ t }) {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker">{t.heroKicker}</p>
          <h1>{t.heroTitle.map((l, i) => <span key={i} className="ln" style={{ '--d': `${i * 90}ms` }}>{l}</span>)}</h1>
          <p className="lead">{t.heroP}</p>
          <div className="btns"><a href="#contact" className="btn">{t.cta}</a><a href="#services" className="btn ghost">{t.heroBtn2}</a></div>
        </div>
        <Robot lines={t.bubble} label={t.robotLabel} />
      </div>
    </section>
  )
}

function Services({ t, lang }) {
  const [on, setOn] = useState(0)
  const s = SERVICES[on]
  return (
    <section className="sec svc" id="services">
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker" dir="ltr">{t.servicesK}</p><h2>{t.servicesT}</h2><p className="muted">{t.servicesP}</p></div>
        <div className="svc-grid">
          <ol className="svc-list" data-rv>
            {SERVICES.map((x, i) => (
              <li key={x.k}>
                <button type="button" className={i === on ? 'on' : ''} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} aria-pressed={i === on}>
                  <span className="br" aria-hidden="true">‹</span>
                  <span className="svc-n">
                    <b dir="ltr">{x.en}</b>
                    {lang === 'ar' && <small>{x.ar}</small>}
                  </span>
                  <span className="br" aria-hidden="true">›</span>
                </button>
                {i === on && <div className="svc-inline"><p>{x.p[lang]}</p><ul className="tags">{x.tags[lang].map((g) => <li key={g}>{g}</li>)}</ul></div>}
              </li>
            ))}
          </ol>
          <div className="svc-panel" data-rv aria-live="polite">
            <div className="svc-card" key={s.k}>
              <h3>{lang === 'ar' ? s.ar : s.en}</h3>
              <p>{s.p[lang]}</p>
              <ul className="tags">{s.tags[lang].map((g) => <li key={g}>{g}</li>)}</ul>
              <a href="#contact" className="btn sm" data-svc={s.en}>{t.cta}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Website({ t }) {
  return (
    <section className="sec web" id="website">
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker">{t.webK}</p><h2>{t.webT}</h2><p className="muted">{t.webP}</p></div>
        <div className="vs" data-rv>
          <figure className="vs-side before">
            <figcaption>{t.before}</figcaption>
            <div className="post" aria-hidden="true">
              <div className="post-top"><i /><span><b /><b /></span></div>
              <div className="post-img" />
              <p className="post-txt">{t.postTxt}</p>
              <div className="post-dm"><i /><i /><i /></div>
            </div>
            <ul className="vs-list neg">{t.beforeL.map((l) => <li key={l}>{l}</li>)}</ul>
          </figure>
          <div className="vs-arrow" aria-hidden="true"><span>›</span></div>
          <figure className="vs-side after">
            <figcaption>{t.after}</figcaption>
            <div className="browser" aria-hidden="true">
              <div className="br-bar"><i /><i /><i /><span dir="ltr">yourbrand.com</span></div>
              <div className="br-body">
                <div className="br-nav"><b /><span><i /><i /><i /></span></div>
                <div className="br-grid">{[0, 1, 2].map((n) => <div key={n} className="br-card"><div className="br-pic" /><b /><span className="br-buy">{t.shopTxt}</span></div>)}</div>
              </div>
            </div>
            <ul className="vs-list pos">{t.afterL.map((l) => <li key={l}>{l}</li>)}</ul>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Process({ t }) {
  return (
    <section className="sec proc" id="process">
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker">{t.processK}</p><h2>{t.processT}</h2></div>
        <ol className="steps">
          {t.steps.map(([h, p], i) => (
            <li key={h} data-rv style={{ '--d': `${i * 110}ms` }}>
              <span className="step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{h}</h3><p>{p}</p>
            </li>
          ))}
        </ol>
        <p className="slogan" dir="ltr" data-rv>{t.slogan.map((w, i) => <span key={w} style={{ '--d': `${i * 160}ms` }}>{w}</span>)}</p>
      </div>
    </section>
  )
}

function Partner({ t }) {
  return (
    <section className="sec why">
      <div className="wrap why-in">
        <div className="sec-head" data-rv><p className="kicker">{t.partnerK}</p><h2>{t.partnerT}</h2></div>
        <div className="why-list">
          {t.partner.map(([h, p]) => <div key={h} className="why-item" data-rv><h3>{h}</h3><p>{p}</p></div>)}
        </div>
      </div>
    </section>
  )
}

function Contact({ t, lang }) {
  const [f, setF] = useState({ name: '', phone: '', service: '', msg: '' })
  const has = CONFIG.whatsapp || CONFIG.email
  useEffect(() => {
    // زرار «ابدأ مشروعك» اللي جوه الخدمة بيختارها في الفورم
    const h = (e) => { const a = e.target.closest?.('[data-svc]'); if (a) setF((x) => ({ ...x, service: a.dataset.svc })) }
    addEventListener('click', h); return () => removeEventListener('click', h)
  }, [])
  const text = useMemo(() => [
    lang === 'ar' ? 'مرحبًا DIBEX 👋' : 'Hi DIBEX 👋',
    f.name && `${t.fName}: ${f.name}`, f.phone && `${t.fPhone}: ${f.phone}`, f.service && `${t.fService}: ${f.service}`, f.msg && `\n${f.msg}`,
  ].filter(Boolean).join('\n'), [f, lang, t])
  const submit = (e) => {
    e.preventDefault()
    if (CONFIG.whatsapp) open(waLink(text), '_blank', 'noopener')
    else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('DIBEX — ' + (f.service || 'New project'))}&body=${encodeURIComponent(text)}`
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const socials = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['linkedin', 'LinkedIn'], ['behance', 'Behance']].filter(([k]) => CONFIG[k])
  return (
    <section className="sec contact" id="contact">
      <div className="wrap contact-in">
        <div className="contact-copy" data-rv>
          <p className="kicker">{t.contactK}</p><h2>{t.contactT}</h2><p className="muted">{t.contactP}</p>
          <ul className="c-ways">
            {CONFIG.whatsapp && <li><a href={waLink(lang === 'ar' ? 'مرحبًا DIBEX 👋' : 'Hi DIBEX 👋')} target="_blank" rel="noopener noreferrer">WhatsApp <span dir="ltr">{CONFIG.phone || `+${CONFIG.whatsapp}`}</span></a></li>}
            {CONFIG.phone && <li><a href={`tel:${CONFIG.phone}`}>{lang === 'ar' ? 'اتصل' : 'Call'} <span dir="ltr">{CONFIG.phone}</span></a></li>}
            {CONFIG.email && <li><a href={`mailto:${CONFIG.email}`}>Email <span dir="ltr">{CONFIG.email}</span></a></li>}
            {socials.map(([k, n]) => <li key={k}><a href={CONFIG[k]} target="_blank" rel="noopener noreferrer">{n}</a></li>)}
          </ul>
          {!has && <p className="note">{t.noContact}</p>}
        </div>
        <form className="c-form" onSubmit={submit} data-rv>
          <label><span>{t.fName}</span><input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label><span>{t.fPhone}</span><input required value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" dir="ltr" /></label>
          <label className="full"><span>{t.fService}</span>
            <select value={f.service} onChange={set('service')}>
              <option value="">{t.fAny}</option>
              {SERVICES.map((s) => <option key={s.k} value={s.en}>{lang === 'ar' ? `${s.ar} — ${s.en}` : s.en}</option>)}
            </select></label>
          <label className="full"><span>{t.fMsg}</span><textarea rows="4" value={f.msg} onChange={set('msg')} /></label>
          <button className="btn full" disabled={!has}>{CONFIG.whatsapp ? t.send : t.sendMail}</button>
        </form>
      </div>
    </section>
  )
}

function Footer({ t }) {
  return (
    <footer className="ft">
      <div className="wrap ft-in">
        <img src="/img/dibex-logo-600.webp" alt="DIBEX" width="150" height="115" loading="lazy" />
        <p dir="ltr" className="ft-slogan">Let’s Build. Let’s Grow. Let’s Succeed.</p>
        <nav aria-label="Footer">{t.nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <small>© {new Date().getFullYear()} DIBEX — {t.rights}</small>
      </div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useLang()
  const t = T[lang]
  useReveal()
  return (
    <>
      <a href="#services" className="skip">{lang === 'ar' ? 'اتخطّى للمحتوى' : 'Skip to content'}</a>
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <Services t={t} lang={lang} />
        <Website t={t} />
        <Process t={t} />
        <Partner t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} />
    </>
  )
}
