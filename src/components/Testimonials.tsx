export default function Testimonials() {
  return (
    <section className="testimonials section">
      <div className="section-top compact" data-reveal>
        <div>
          <p className="kicker">05 / KIND WORDS</p>
          <h2>GOOD PEOPLE.<br /><i>GOOD ENERGY.</i></h2>
        </div>
        <p className="aside-note">The best work comes from<br />building things together.</p>
      </div>
      <div className="quote-grid">
        <blockquote data-reveal>
          <span className="quote-mark">&ldquo;</span>
          <p>Thoughtful work starts with listening closely and sweating the details.</p>
          <cite>&mdash; A NOTE TO FUTURE COLLABORATORS</cite>
        </blockquote>
        <blockquote data-reveal>
          <span className="quote-mark">&ldquo;</span>
          <p>Bring a real problem, an open mind, and let&apos;s make something useful.</p>
          <cite>&mdash; THE WAY I LIKE TO WORK</cite>
        </blockquote>
        <blockquote data-reveal>
          <span className="quote-mark">&ldquo;</span>
          <p>Good ideas deserve a first version. The rest, we can figure out together.</p>
          <cite>&mdash; A REASON TO GET IN TOUCH</cite>
        </blockquote>
      </div>
      <p className="honesty-note">No made-up client quotes here. These are the principles I bring to every collaboration.</p>
    </section>
  )
}
