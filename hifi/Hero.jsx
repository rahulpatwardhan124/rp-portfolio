// Hero.jsx — eyebrow + 3-line display + supporting copy + CTAs.
// Right side: animated upward trend curve with floating dot.
function Hero({ onPrimary, onSecondary }) {
  return (
    <section className="rp-hero" id="home">
      <div className="rp-hero__copy">
        <span className="eyebrow">Lead Data Analyst</span>
        <h1 className="rp-display">
          Data-Driven.<br/>
          Product-Focused.<br/>
          <span className="hl">Impact-Oriented.</span>
        </h1>
        <p className="rp-hero__lede">
          I turn complex data into actionable insights and build solutions that drive better product decisions, user value, and business growth.
        </p>
        <div className="rp-hero__actions">
          <button className="btn btn-primary" data-cursor onClick={onPrimary}>
            View My Work <Icon name="arrow-right" size={16} />
          </button>
          <button className="btn btn-ghost" data-cursor onClick={onSecondary}>
            Let's Connect <Icon name="arrow-right" size={16} />
          </button>
        </div>
      </div>
      <div className="rp-hero__art" aria-hidden="true">
        <img src="assets/hero-curve.svg" alt="" />
      </div>
    </section>
  );
}
window.Hero = Hero;
