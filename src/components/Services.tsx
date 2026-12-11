import Arrow from './Arrow'

type WorkOption = {
  tier: string
  title: string
  description: string
  link: string
  subject: string
  featured?: boolean
}

const waysToWork: WorkOption[] = [
  { tier: '01 / QUICK HIT', title: 'One focused fix', description: 'A small interface update, a bug to chase, or a rough edge that needs smoothing.', link: 'ASK ABOUT A SMALL PROJECT', subject: 'Quick project' },
  { tier: '02 / THE MAIN EVENT', title: 'Build it together', description: 'A new web experience shaped around your idea, your people, and what needs to work.', link: 'TALK THROUGH AN IDEA', subject: "Let's build", featured: true },
  { tier: '03 / LONG PLAY', title: 'Keep making it better', description: 'Ongoing collaboration to refine, extend, and care for a product as it grows.', link: 'ASK ABOUT WORKING TOGETHER', subject: 'Ongoing work' },
]

export default function Services() {
  return (
    <section className="pricing section">
      <div className="section-top compact" data-reveal>
        <div>
          <p className="kicker">06 / WAYS TO WORK TOGETHER</p>
          <h2>LET&apos;S MAKE<br /><i>A THING.</i></h2>
        </div>
        <p className="aside-note">No rate card or fake packages.<br />Every good project starts with a chat.</p>
      </div>
      <div className="pricing-grid">
        {waysToWork.map((option) => (
            <article className={option.featured ? 'featured' : undefined} key={option.tier} data-reveal>
            <span className="tier">{option.tier}</span>
            {option.featured && <div className="sticker">GOOD<br />STUFF</div>}
            <h3>{option.title}</h3>
            <p>{option.description}</p>
            <a href={`mailto:amanjot.singh06.dev@gmail.com?subject=${encodeURIComponent(option.subject)}`}>
              {option.link} <Arrow />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
