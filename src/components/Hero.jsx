export default function Hero() {
  return (
    <section id="top" className="hero">
      {/* Drifting wisps in the background */}
      <svg className="hero-wisps" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <path className="hw hw-1" d="M-40 640 C 240 520, 480 520, 720 600 S 1180 700, 1480 560" />
        <path className="hw hw-2" d="M-40 700 C 300 600, 560 620, 820 680 S 1220 740, 1480 640" />
        <path className="hw hw-3" d="M-40 300 C 260 240, 520 260, 760 310 S 1160 360, 1480 260" />
        <path className="hw hw-4" d="M520 180 C 720 140, 900 150, 1060 190 S 1300 230, 1480 170" />
      </svg>

      <div className="container hero-inner">
        <p className="eyebrow eyebrow-line reveal">Boutique digital studio</p>

        <h1 className="hero-title reveal">
          Digital craft that <em>elevates</em> your brand.
        </h1>

        <p className="hero-lead reveal">
          Elegant websites, scroll-stopping ads and stories told through marketing and video —
          crafted with care by a small team that treats your vision as its own.
        </p>

        <div className="hero-actions reveal">
          <a href="#contact" className="btn btn-gold">Start a project</a>
          <a href="#services" className="link-arrow">
            Explore our services <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>

      <div className="hero-strip">
        <div className="container hero-strip-inner">
          <span>Websites</span>
          <span className="dot" aria-hidden="true">✦</span>
          <span>Ads &amp; Visuals</span>
          <span className="dot" aria-hidden="true">✦</span>
          <span>Marketing &amp; Sales</span>
          <span className="dot" aria-hidden="true">✦</span>
          <span>Content &amp; Vlogs</span>
        </div>
      </div>
    </section>
  );
}
