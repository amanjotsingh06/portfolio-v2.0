import Star from './Star'

export default function About() {
  return (
    <section className="manifesto" id="about">
      <div className="manifesto-inner" data-reveal>
        <p className="kicker">03 / THE HUMAN BEHIND THE PIXELS</p>
        <h2>GOOD SOFTWARE<br />SHOULD FEEL LIKE<br /><span>SOMEONE CARED.</span></h2>
        <div className="manifesto-bottom">
          <p>I&apos;m a developer who likes useful ideas, clear interfaces, and the little decisions that make a product feel right. I learn by building, and I&apos;d rather make something real than talk about making it.</p>
          <div className="manifesto-tags">
            <span>01 &mdash; FRONTEND</span>
            <span>02 &mdash; PRODUCT THINKING</span>
            <span>03 &mdash; ALWAYS LEARNING</span>
          </div>
        </div>
        <span className="manifesto-scrawl">keep it human</span>
      </div>
    </section>
  )
}
