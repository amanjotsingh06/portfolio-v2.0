import Arrow from './Arrow'
import Star from './Star'

type Project = {
  number: string
  name: string
  type: string
  description: string
  image: string
  alt: string
  github: string
  demo?: string
  color: string
}

const projects: Project[] = [
  { number: '01', name: 'AI Resume Coach', type: 'AI / CAREER TOOLS', description: 'A practical way to sharpen a resume and make the next application stronger.', image: '/Ai-resume-coach.png', alt: 'AI Resume Coach project screenshot', github: 'https://github.com/amanjotsingh06/ai-resume-coach', color: 'red' },
  { number: '02', name: 'Watchparty', type: 'SOCIAL / WEB APP', description: 'A shared viewing space designed to make watching together feel easy.', image: '/Watchparty.png', alt: 'Watchparty project screenshot', github: 'https://github.com/amanjotsingh06/watchparty', demo: 'https://watchparty06.vercel.app/', color: 'blue' },
  { number: '03', name: 'Hand Cricket', type: 'GAME / INTERACTIVE', description: 'A familiar playground game brought to the browser with a quick, playful interface.', image: '/handcricket.png', alt: 'Hand Cricket project screenshot', github: 'https://github.com/amanjotsingh06/handcricket', demo: 'https://hand-cricket06.vercel.app/', color: 'yellow' },
]

export default function Projects() {
  return (
    <section className="work section" id="work">
      <div className="section-top" data-reveal>
        <div>
          <p className="kicker">01 / THE GOOD STUFF</p>
          <h2>SELECTED<br /><i>PROJECTS.</i></h2>
        </div>
        <p className="aside-note">Three things made with curiosity,<br />care, and a little stubbornness.</p>
        <div className="section-star"><Star /></div>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project ${project.color}`} key={project.number} data-reveal>
            <div className="project-head">
              <span>{project.number} / {project.type}</span>
              <a aria-label={`Email about ${project.name}`} href={`mailto:amanjot.singh06.dev@gmail.com?subject=${encodeURIComponent(project.name)}`}><Arrow /></a>
            </div>
            <div className="project-art project-art-image">
              <img className="project-image" src={project.image} alt={project.alt} loading="lazy" />
            </div>
            <div className="project-info">
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <div className="project-links">
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">LIVE DEMO <Arrow /></a>}
                <a href={project.github} target="_blank" rel="noreferrer">SOURCE CODE <Arrow /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="project-footnote">A FEW THINGS I&apos;VE BUILT. ASK ME ABOUT THE DETAILS.</p>
    </section>
  )
}
