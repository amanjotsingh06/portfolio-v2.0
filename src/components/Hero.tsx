import Arrow from './Arrow'
import Star from './Star'

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-stamp">INDEPENDENT<br />WEB DEVELOPER<br /><b>INDIA &middot; 2026</b></div>
      <div className="hero-copy">
        <p className="kicker"><span className="red-dot" /> NOISE DOWN. IDEAS UP.</p>
        <h1>AMANJOT<br /><span>SINGH.</span></h1>
        <p className="hero-sub">I build thoughtful digital products with a sharp eye for the details.</p>
        <div className="actions">
          <a className="button primary" href="#work">SEE WHAT I MAKE <Arrow /></a>
          <a className="button secondary" href="mailto:amanjot.singh06.dev@gmail.com">TALK TO ME <Arrow /></a>
        </div>
      </div>
      <div className="hero-collage" aria-label="Abstract typographic artwork">
        <div className="collage-paper">
          <span className="scribble">NO<br />RULES<br />JUST<br />GOOD<br />WORK</span>
          <span className="collage-side">INTERNET / PERSONAL / PROJECTS</span>
          <Star />
          <div className="collage-black">BUILD<br />BETTER<br /><em>STUFF.</em></div>
          <span className="collage-number">AS&mdash;001</span>
        </div>
        <div className="collage-tag">CUT / PASTE / SHIP</div>
      </div>
      <div className="hero-footer">
        <span>PORTFOLIO &mdash; VOL. 01</span>
        <a className="hero-scroll-cue" href="#work">LET&apos;S SCROLL <b aria-hidden="true">&darr;</b></a>
        <span>30&deg;54&prime;N &middot; 75&deg;51&prime;E</span>
      </div>
    </section>
  )
}
