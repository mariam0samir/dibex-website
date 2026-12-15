// رسومات صغيرة متحركة لكل خدمة (كلها transform/opacity علشان تفضل خفيفة)
const Web = () => (
  <div className="art art-web">
    <div className="aw-win">
      <div className="aw-bar"><i /><i /><i /><span>dibex.dev</span></div>
      <div className="aw-code" dir="ltr">
        <p><b className="k">const</b> brand = <b className="s">'yours'</b>;</p>
        <p><b className="k">export</b> <b className="f">Store</b>() {'{'}</p>
        <p>&nbsp;&nbsp;<b className="k">return</b> &lt;<b className="f">Shop</b> /&gt;</p>
        <p>{'}'}<i className="aw-caret" /></p>
      </div>
    </div>
  </div>
)
const Mkt = () => (
  <div className="art art-mkt">
    <div className="am-bars">{[38, 52, 46, 70, 64, 92].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--d': `${i * 0.12}s` }} />)}</div>
    <svg className="am-line" viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M0 80 L40 64 L80 70 L120 42 L160 48 L200 12" /></svg>
  </div>
)
const Social = () => (
  <div className="art art-social">
    <div className="as-phone"><div className="as-feed">{[0, 1, 2, 3, 0, 1].map((n, i) => <div key={i} className={`as-post p${n}`}><i /><b /></div>)}</div></div>
    <span className="as-heart h1">♥</span><span className="as-heart h2">♥</span><span className="as-heart h3">♥</span>
  </div>
)
const Brand = () => (
  <div className="art art-brand">
    <div className="ab-shape" />
    <div className="ab-sw"><i /><i /><i /><i /></div>
    <span className="ab-aa">Aa</span>
  </div>
)
const Ux = () => (
  <div className="art art-ux">
    <div className="au-screen"><i className="au-h" /><i className="au-img" /><i className="au-l" /><i className="au-l s" /><i className="au-btn" /></div>
    <svg className="au-ptr" viewBox="0 0 24 24"><path d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z" /></svg>
  </div>
)
const Seo = () => (
  <div className="art art-seo">
    <div className="ase-bar" dir="ltr"><span>🔍</span> best agency in cairo</div>
    <div className="ase-res">
      <div className="ase-r a"><b /><i /></div>
      <div className="ase-r b"><b /><i /></div>
      <div className="ase-r me"><b>DIBEX</b><i /></div>
    </div>
  </div>
)
const Content = () => (
  <div className="art art-content">
    <div className="ac-strip">{Array.from({ length: 10 }, (_, i) => <i key={i} />)}</div>
    <div className="ac-play"><span>▶</span></div>
  </div>
)
const Ads = () => (
  <div className="art art-ads">
    <div className="ad-target"><i /><i /><i /></div>
    <span className="ad-arrow" />
    <span className="ad-plus p1">+1</span><span className="ad-plus p2">+1</span>
  </div>
)

export const ART = { web: Web, mkt: Mkt, social: Social, brand: Brand, ux: Ux, seo: Seo, content: Content, ads: Ads }
