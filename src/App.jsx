import { useCallback, useEffect, useRef, useState } from 'react'
import Robot from './Robot'
import { ART } from './Art'
import { Cursor, Magnetic, Tilt, useScrollProgress, reduced } from './Fx'
import { CONFIG, SERVICES, T, WORK } from './content'

const SOCIALS = [['facebook', 'Facebook'], ['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['linkedin', 'LinkedIn'], ['behance', 'Behance']]
const SHORT = { web: 'Web', mkt: 'Marketing', social: 'Social', brand: 'Branding', ux: 'UI/UX', seo: 'SEO', content: 'Content', ads: 'Ads' }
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

// العناصر بتظهر وإنتي نازلة + الحركات المتكررة بتقف لما القسم يبعد عن الشاشة
function useReveal(lang) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-rv]:not(.in)')
    if (!('IntersectionObserver' in window) || reduced()) { els.forEach((e) => e.classList.add('in')); return }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    els.forEach((e) => io.observe(e))
    const live = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('zz', !e.isIntersecting)), { rootMargin: '150px 0px' })
    document.querySelectorAll('[data-live]').forEach((e) => live.observe(e))
    return () => { io.disconnect(); live.disconnect() }
  }, [lang])
}

function Header({ t, lang, setLang }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => { const f = () => setSolid(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; const k = (e) => e.key === 'Escape' && setOpen(false); addEventListener('keydown', k); return () => removeEventListener('keydown', k) }, [open])
  return (
    <header className={`hd${solid ? ' solid' : ''}`}>
      <div className="wrap hd-in">
        <a href="#top" className="brand" aria-label="DIBEX"><img src="/img/icon-192.png" alt="" width="42" height="42" /><span className="brand-word">DIBE<em>X</em></span></a>
        <nav className={`nav${open ? ' open' : ''}`} aria-label={t.menu}>
          {t.nav.map(([id, l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{l}</a>)}
          <a href="#contact" className="btn nav-cta" onClick={() => setOpen(false)}>{t.cta}</a>
        </nav>
        <div className="hd-tools">
          <button type="button" className="lang" onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} aria-label={lang === 'ar' ? 'English' : 'العربية'}>{t.lang}</button>
          <Magnetic href="#contact" className="btn sm hd-cta">{t.cta}</Magnetic>
          <button type="button" className={`burger${open ? ' x' : ''}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? t.close : t.menu}><i /><i /></button>
        </div>
      </div>
    </header>
  )
}

/* ── الهيرو: الروبوت في النص والخدمات بتلف حواليه ── */
function Hero({ t, lang }) {
  return (
    <section className="hero" id="top" data-live>
      <div className="hero-bg" aria-hidden="true"><i className="g1" /><i className="g2" /><i className="grid" /></div>
      <div className="wrap hero-in">
        <div className="hero-copy">
          <p className="kicker"><span className="pulse" />{t.heroKicker}</p>
          <h1>{t.heroTitle.map((l, i) => <span key={i} className="ln" style={{ '--d': `${i * 110}ms` }}><span>{l}</span></span>)}</h1>
          <p className="lead">{t.heroP}</p>
          <div className="btns">
            <Magnetic href="#contact" className="btn lg">{t.cta}<span className="arr" aria-hidden="true">←</span></Magnetic>
            <a href="#services" className="btn ghost lg">{t.heroBtn2}</a>
          </div>
        </div>
        <div className="hero-stage">
          <div className="orbit" aria-hidden="true">
            <div className="orbit-ring r1" /><div className="orbit-ring r2" />
            <div className="orbit-spin">
              {SERVICES.map((s, i) => (
                <span key={s.k} className="chip" style={{ '--a': `${(360 / SERVICES.length) * i}deg` }}>
                  <span className="chip-in" dir="ltr">{SHORT[s.k]}</span>
                </span>
              ))}
            </div>
          </div>
          <Robot lines={t.bubble} label={t.robotLabel} />
        </div>
      </div>
      <a href="#services" className="scroll-hint" aria-label={t.heroBtn2}><span /></a>
    </section>
  )
}

/* ── شريط كلام كبير بيتحرك ── */
function Marquee({ t }) {
  const row = [...t.marquee, ...t.marquee]
  return (
    <div className="mq" aria-hidden="true" data-live>
      <div className="mq-row"><div className="mq-track">{row.map((w, i) => <span key={i}>{w}<b>✦</b></span>)}</div></div>
      <div className="mq-row rev"><div className="mq-track">{row.map((w, i) => <span key={i} className="ol">{w}<b>✦</b></span>)}</div></div>
    </div>
  )
}

/* ── الخدمات: بنتو بكروت متحركة ── */
function Services({ t, lang }) {
  return (
    <section className="sec svc" id="services" data-live>
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker" dir="ltr">{t.servicesK}</p><h2>{t.servicesT}</h2><p className="muted">{t.servicesBento}</p></div>
        <div className="bento">
          {SERVICES.map((s, i) => {
            const A = ART[s.k]
            return (
              <Tilt key={s.k} className={`tile t-${s.k}`} data-rv style={{ '--d': `${(i % 4) * 80}ms` }}>
                <div className="tile-art"><A /></div>
                <div className="tile-txt">
                  <h3 dir="ltr">{s.en}</h3>
                  {lang === 'ar' && <p className="tile-ar">{s.ar}</p>}
                  <p className="tile-p">{s.p[lang]}</p>
                </div>
                <span className="tile-shine" aria-hidden="true" />
              </Tilt>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ── القصة: موقع بيتبني قدامك وإنت نازل ── */
function Story({ t, lang }) {
  const ref = useRef(null), stage = useRef(null)
  const [step, setStep] = useState(0)
  const last = useRef(-1)
  const onP = useCallback((p) => {
    stage.current?.style.setProperty('--p', p.toFixed(4)); ref.current?.style.setProperty('--sp', p.toFixed(4))
    const s = Math.min(3, Math.floor(p * 4.2))
    if (s !== last.current) { last.current = s; setStep(s) }
  }, [])
  useScrollProgress(ref, onP)
  return (
    <section className="story" id="process" ref={ref}>
      <div className="story-pin">
        <div className="wrap story-in">
          <div className="story-copy">
            <p className="kicker">{t.processK}</p>
            <h2 dir="ltr" className="story-k">{t.storyK}</h2>
            <ol className="story-steps">
              {t.story.map(([en, h, p], i) => (
                <li key={en} className={i === step ? 'on' : i < step ? 'done' : ''}>
                  <span className="ss-n" dir="ltr">{en}</span>
                  <div><h3>{h}</h3><p>{p}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="story-stage" ref={stage} data-step={step} aria-hidden="true">
            <div className="ws">
              <div className="ws-bar"><i /><i /><i /><span dir="ltr">yourbrand.com</span></div>
              <div className="ws-body">
                <div className="ws-nav"><b className="ws-logo" /><span><i /><i /><i /></span><em className="ws-cart">3</em></div>
                <div className="ws-hero"><div className="ws-h-txt"><b /><b /><i className="ws-cta" /></div><div className="ws-h-img" /></div>
                <div className="ws-grid">{[0, 1, 2, 3].map((n) => <div key={n} className="ws-card"><div className="ws-pic" /><b /><i /></div>)}</div>
              </div>
              <div className="ws-grow">
                <svg viewBox="0 0 300 120" preserveAspectRatio="none"><path className="ws-area" d="M0 110 L50 92 L100 96 L150 66 L200 58 L250 30 L300 10 L300 120 L0 120 Z" /><path className="ws-line" d="M0 110 L50 92 L100 96 L150 66 L200 58 L250 30 L300 10" /></svg>
                <span className="ws-badge" dir="ltr">▲ Growth</span>
              </div>
            </div>
            <div className="ws-label" dir="ltr">{t.story[step][0]}</div>
          </div>
        </div>
        <div className="story-progress" aria-hidden="true"><i /></div>
      </div>
    </section>
  )
}

/* ── قبل وبعد: صفحة سوشيال ← موقع (بالسحب) ── */
function Morph({ t }) {
  const box = useRef(null)
  const [x, setX] = useState(50)
  const drag = useRef(false)
  const set = (clientX) => { const r = box.current.getBoundingClientRect(); setX(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100))) }
  useEffect(() => {
    if (reduced()) return
    let n = 0; const id = setInterval(() => { if (drag.current) return clearInterval(id); n++; setX(50 + Math.sin(n / 6) * 18); if (n > 40) clearInterval(id) }, 60)
    return () => clearInterval(id)
  }, [])
  return (
    <section className="sec morph" id="website">
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker">{t.webK}</p><h2>{t.webT}</h2><p className="muted">{t.webP}</p></div>
        <div className="mo" ref={box} data-rv style={{ '--x': `${x}%` }}
          onPointerDown={(e) => { drag.current = true; e.currentTarget.setPointerCapture(e.pointerId); set(e.clientX) }}
          onPointerMove={(e) => drag.current && set(e.clientX)} onPointerUp={() => { drag.current = false }}>
          <div className="mo-side mo-before" dir="ltr">
            <div className="ig">
              <div className="ig-top"><i /><span><b /><b /></span><em>•••</em></div>
              <div className="ig-img" />
              <div className="ig-act"><span>♡</span><span>💬</span><span>➤</span></div>
              <p className="ig-cap">{t.postTxt}</p>
              <div className="ig-dm">{t.beforeL.map((l) => <span key={l}>× {l}</span>)}</div>
            </div>
            <span className="mo-tag">{t.before}</span>
          </div>
          <div className="mo-side mo-after" dir="ltr">
            <div className="site">
              <div className="site-nav"><b>YOUR<em>BRAND</em></b><span>Shop · About · Contact</span><i>🛒 2</i></div>
              <div className="site-hero"><div><h4>New Collection</h4><p>Order online — delivered to your door.</p><span className="site-btn">{t.shopTxt}</span></div><div className="site-pic" /></div>
              <div className="site-grid">{[0, 1, 2].map((n) => <div key={n}><div className="site-pp" /><b /><span className="site-btn sm">{t.shopTxt}</span></div>)}</div>
              <div className="site-ok">{t.afterL.map((l) => <span key={l}>✓ {l}</span>)}</div>
            </div>
            <span className="mo-tag plum">{t.after}</span>
          </div>
          <div className="mo-handle" role="slider" tabIndex={0} aria-label={t.dragHint} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(x)}
            onKeyDown={(e) => { if (e.key === 'ArrowLeft') setX((v) => Math.max(0, v - 5)); if (e.key === 'ArrowRight') setX((v) => Math.min(100, v + 5)) }}>
            <span>‹ ›</span>
          </div>
        </div>
        <p className="mo-hint">{t.dragHint}</p>
      </div>
    </section>
  )
}

/* ── شغلنا: المشاريع الحقيقية على Vercel ── */
function Work({ t, lang }) {
  return (
    <section className="sec work" id="work" data-live>
      <div className="wrap">
        <div className="sec-head" data-rv><p className="kicker">{t.workK}</p><h2>{t.workT}</h2><p className="muted">{t.workP}</p></div>
        <div className="work-grid">
          {WORK.map((w, i) => (
            <Tilt key={w.k} className={`wk${w.big ? ' big' : ''}`} max={5} data-rv style={{ '--d': `${(i % 2) * 120}ms` }}>
              <a href={w.url} target="_blank" rel="noopener noreferrer" className="wk-link" aria-label={`${w.name} — ${t.visit}`}>
                <div className="wk-frame">
                  <div className="wk-bar"><i /><i /><i /><span dir="ltr">{w.url.replace('https://', '')}</span></div>
                  <div className="wk-shot"><img src={w.img} alt={`${w.name} — ${w.type[lang]}`} loading="lazy" width="1000" height="433" /></div>
                </div>
                <div className="wk-info">
                  <div className="wk-top"><h3 dir="ltr">{w.name}</h3><span className="wk-type">{w.type[lang]}</span></div>
                  <p>{w.p[lang]}</p>
                  <div className="wk-foot"><ul className="wk-tags" dir="ltr">{w.tags.map((g) => <li key={g}>{g}</li>)}</ul><span className="wk-go">{t.visit} <b aria-hidden="true">↗</b></span></div>
                </div>
              </a>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

function Partner({ t }) {
  return (
    <section className="sec why" data-live>
      <div className="wrap">
        <div className="sec-head center" data-rv><p className="kicker">{t.partnerK}</p><h2>{t.partnerT}</h2></div>
        <div className="why-grid">
          {t.partner.map(([h, p], i) => (
            <Tilt key={h} className="why-card" data-rv style={{ '--d': `${i * 100}ms` }}>
              <span className="why-ic" aria-hidden="true">{['⚡', '🎯', '🧭'][i]}</span>
              <h3>{h}</h3><p>{p}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── التواصل: الروبوت بيدردش معاك ── */
function Chat({ t, lang }) {
  const [step, setStep] = useState(0) // 0 اسم، 1 خدمة، 2 رسالة، 3 موبايل، 4 خلاص
  const [f, setF] = useState({ name: '', service: '', msg: '', phone: '' })
  const [val, setVal] = useState('')
  const [typing, setTyping] = useState(false)
  const end = useRef(null)
  const has = CONFIG.whatsapp || CONFIG.email
  const ask = [t.chatAskName, t.chatAskService.replace('{name}', f.name), t.chatAskMsg, t.chatAskPhone, t.chatDone]
  const keys = ['name', 'service', 'msg', 'phone']
  useEffect(() => { const el = end.current?.parentElement; if (el && step > 0) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }) }, [step, typing])
  const answer = (v) => {
    if (!String(v).trim()) return
    setF((x) => ({ ...x, [keys[step]]: v })); setVal(''); setTyping(true)
    setTimeout(() => { setTyping(false); setStep((s) => s + 1) }, reduced() ? 0 : 650)
  }
  const text = [lang === 'ar' ? 'مرحبًا DIBEX 👋' : 'Hi DIBEX 👋', `${t.fName}: ${f.name}`, `${t.fPhone}: ${f.phone}`, f.service && `${t.fService}: ${f.service}`, f.msg && `\n${f.msg}`].filter(Boolean).join('\n')
  const send = () => {
    if (CONFIG.whatsapp) open(waLink(text), '_blank', 'noopener')
    else if (CONFIG.email) location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent('DIBEX — ' + (f.service || 'New project'))}&body=${encodeURIComponent(text)}`
  }
  const socials = SOCIALS.filter(([k]) => CONFIG[k])
  return (
    <section className="sec contact" id="contact">
      <div className="wrap contact-in">
        <div className="contact-copy" data-rv>
          <p className="kicker">{t.contactK}</p><h2>{t.contactT}</h2><p className="muted">{t.contactP}</p>
          <ul className="c-ways">
            {CONFIG.whatsapp && <li><a href={waLink(lang === 'ar' ? 'مرحبًا DIBEX 👋' : 'Hi DIBEX 👋')} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span dir="ltr">{CONFIG.phone || `+${CONFIG.whatsapp}`}</span></a></li>}
            {CONFIG.email && <li><a href={`mailto:${CONFIG.email}`}><b>Email</b><span dir="ltr">{CONFIG.email}</span></a></li>}
            {socials.map(([k, n]) => <li key={k}><a href={CONFIG[k]} target="_blank" rel="noopener noreferrer"><b>{n}</b><span>↗</span></a></li>)}
          </ul>
          {!has && <p className="note">{t.noContact}</p>}
        </div>
        <div className="chat" data-rv>
          <div className="chat-head"><img src="/img/icon-192.png" alt="" width="40" height="40" /><div><b>DIBEX Bot</b><small><i className="online" />online</small></div></div>
          <div className="chat-body" aria-live="polite">
            <div className="msg bot">{t.chatHello}</div>
            {ask.slice(0, step + 1).map((q, i) => (
              <div key={i} className="pair">
                <div className="msg bot">{q}</div>
                {i < step && i < 4 && <div className="msg me">{f[keys[i]]}</div>}
              </div>
            ))}
            {typing && <div className="msg bot typing"><i /><i /><i /></div>}
            <span ref={end} />
          </div>
          <div className="chat-foot">
            {step === 1 && !typing ? (
              <div className="chat-chips">{SERVICES.map((s) => <button key={s.k} type="button" onClick={() => answer(lang === 'ar' ? s.ar : s.en)}>{lang === 'ar' ? s.ar : s.en}</button>)}<button type="button" onClick={() => answer(t.fAny)}>{t.fAny}</button></div>
            ) : step < 4 ? (
              <form onSubmit={(e) => { e.preventDefault(); answer(val) }} className="chat-in">
                {step === 2
                  ? <textarea rows="2" value={val} onChange={(e) => setVal(e.target.value)} placeholder={t.chatPh} aria-label={ask[step]} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); answer(val) } }} />
                  : <input value={val} onChange={(e) => setVal(e.target.value)} placeholder={t.chatPh} aria-label={ask[step]} inputMode={step === 3 ? 'tel' : 'text'} dir={step === 3 ? 'ltr' : undefined} autoComplete={step === 0 ? 'name' : step === 3 ? 'tel' : 'off'} />}
                <button className="btn sm" disabled={typing}>{t.chatSend}</button>
              </form>
            ) : (
              <div className="chat-done">
                <button type="button" className="btn" onClick={send} disabled={!has}>{CONFIG.whatsapp ? t.send : t.sendMail}</button>
                <button type="button" className="link" onClick={() => { setStep(0); setF({ name: '', service: '', msg: '', phone: '' }) }}>{t.chatRestart}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer({ t }) {
  return (
    <footer className="ft">
      <div className="wrap">
        <p className="ft-slogan" dir="ltr">Let’s Build. Let’s Grow. Let’s Succeed.</p>
        <nav aria-label="Footer">{t.nav.map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}</nav>
        <div className="ft-soc">
          {CONFIG.whatsapp && <a href={waLink('')} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
          {SOCIALS.filter(([k]) => CONFIG[k]).map(([k, n]) => <a key={k} href={CONFIG[k]} target="_blank" rel="noopener noreferrer">{n}</a>)}
        </div>
      </div>
      <div className="ft-giant" aria-hidden="true" dir="ltr">DIBE<em>X</em></div>
      <div className="wrap ft-bot"><small>© {new Date().getFullYear()} DIBEX — {t.rights}</small></div>
    </footer>
  )
}

export default function App() {
  const [lang, setLang] = useLang()
  const t = T[lang]
  useReveal(lang)
  return (
    <>
      <Cursor />
      <a href="#services" className="skip">{lang === 'ar' ? 'اتخطّى للمحتوى' : 'Skip to content'}</a>
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} lang={lang} />
        <Marquee t={t} />
        <Services t={t} lang={lang} />
        <Work t={t} lang={lang} />
        <Story t={t} lang={lang} />
        <Morph t={t} />
        <Partner t={t} />
        <Chat t={t} lang={lang} />
      </main>
      <Footer t={t} />
    </>
  )
}
