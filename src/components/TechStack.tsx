import { useState } from 'react'

const stackGroups = [
  {
    name: 'LANGUAGES',
    items: [
      { name: 'JavaScript (ES6+)', note: 'The language I use to bring interactions and browser experiences to life.' },
      { name: 'TypeScript', note: 'Typed JavaScript for building clearer, more maintainable applications.' },
      { name: 'Python', note: 'A versatile language for scripting, backends, and AI projects.' },
      { name: 'Java', note: 'Part of my programming foundation and problem solving practice.' },
    ],
  },
  {
    name: 'FRONTEND',
    items: [
      { name: 'React.js', note: 'A component based approach for building interactive user interfaces.' },
      { name: 'Next.js', note: 'A React framework for building full stack web applications.' },
      { name: 'HTML5', note: 'The structure behind the experiences I build for the web.' },
      { name: 'CSS3', note: 'I use CSS to make interfaces readable, responsive, and full of character.' },
      { name: 'Tailwind CSS', note: 'A utility first way to move quickly from layout ideas to polished screens.' },
    ],
  },
  {
    name: 'BACKEND',
    items: [
      { name: 'Node.js', note: 'JavaScript beyond the browser, for server side tools and app logic.' },
      { name: 'Express.js', note: 'A lightweight Node.js framework for building web servers and APIs.' },
      { name: 'REST APIs', note: 'Interfaces for connecting applications and exchanging data.' },
      { name: 'WebSockets', note: 'Real time, two way communication between clients and servers.' },
      { name: 'OAuth 2.0', note: 'A standard for delegated authorization and secure sign in flows.' },
    ],
  },
  {
    name: 'DATABASES',
    items: [
      { name: 'MongoDB', note: 'A document database for flexible, JSON like data.' },
      { name: 'PostgreSQL', note: 'A relational database for reliable, structured application data.' },
      { name: 'MySQL', note: 'A relational database used to store and query structured data.' },
      { name: 'Redis', note: 'An in memory store for fast data access and caching.' },
    ],
  },
  {
    name: 'AI / LLM',
    items: [
      { name: 'Ollama', note: 'A way to run and experiment with language models locally.' },
      { name: 'Mistral', note: 'An open model family for language model experiments and integrations.' },
      { name: 'LLM Integration', note: 'Connecting language models to useful product features and workflows.' },
      { name: 'Prompt Engineering', note: 'Designing clear prompts to guide language model outputs.' },
    ],
  },
  {
    name: 'TOOLS & DEVOPS',
    items: [
      { name: 'Git', note: 'Version control for keeping projects organized and tracking change.' },
      { name: 'GitHub', note: 'A home for sharing code and collaborating on software projects.' },
      { name: 'Postman', note: 'A tool for building, sending, and inspecting API requests.' },
      { name: 'Docker', note: 'Packaging applications and their dependencies into containers.' },
      { name: 'Dokploy', note: 'A self hosted platform for deploying and managing applications.' },
      { name: 'VS Code', note: 'My everyday editor for writing and navigating code.' },
    ],
  },
]

const techStack = stackGroups.flatMap(({ name, items }) => items.map((item) => ({ ...item, group: name })))

export default function TechStack() {
  const [activeTechName, setActiveTechName] = useState(techStack[0].name)
  const activeTech = techStack.find((item) => item.name === activeTechName) ?? techStack[0]

  return (
    <section className="stack-section section" id="stack">
      <div className="section-top compact" data-reveal>
        <div>
          <p className="kicker">02 / THE TOOLBOX</p>
          <h2>TOOLS OF<br /><i>THE TRADE.</i></h2>
        </div>
        <p className="aside-note">A closer look at the tools<br />behind the things I build.</p>
      </div>

      <div className="stack-interactive" data-reveal>
        <div className="stack-groups">
          {stackGroups.map((group) => (
            <div className="stack-group" key={group.name}>
              <h3>{group.name}</h3>
              <div className="stack-tags">
                {group.items.map((item) => {
                  const index = techStack.findIndex((entry) => entry.name === item.name) + 1
                  const isActive = activeTech.name === item.name

                  return (
                    <button
                      type="button"
                      key={item.name}
                      className={`stack-chip ${isActive ? 'is-active' : ''}`}
                      onClick={() => setActiveTechName(item.name)}
                      onMouseEnter={() => setActiveTechName(item.name)}
                      aria-pressed={isActive}
                    >
                      <span className="chip-index">{String(index).padStart(2, '0')}</span>
                      {item.name}
                      <span className="chip-plus" aria-hidden="true">+</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <aside className="tech-detail" aria-live="polite">
          <div className="tech-detail-top">
            <span>IN THE TOOLBOX</span>
            <span>{String(techStack.findIndex((item) => item.name === activeTech.name) + 1).padStart(2, '0')} / {String(techStack.length).padStart(2, '0')}</span>
          </div>
          <strong>{activeTech.name}</strong>
          <p>{activeTech.note}</p>
          <span className="tech-detail-group">{activeTech.group}</span>
        </aside>
      </div>

      <p className="stack-note" data-reveal>Choose any tool to see how it fits into my toolkit.</p>
    </section>
  )
}
