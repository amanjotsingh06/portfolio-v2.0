import { useRef, useState, type KeyboardEvent } from 'react'
import Arrow from './Arrow'

const links = [
  { href: '#work', label: 'THE WORK' },
  { href: '#stack', label: 'TOOLBOX' },
  { href: '#about', label: 'THE HUMAN' },
  { href: '#contact', label: 'SAY HELLO' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  function closeMenu() {
    setMenuOpen(false)
    if (window.matchMedia('(max-width: 850px)').matches) menuButtonRef.current?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && menuOpen) {
      closeMenu()
    }
  }

  return (
    <>
      <div className="tape tape-nav" aria-hidden="true" />
      <header className="nav" onKeyDown={handleKeyDown}>
        <a className="logo" href="#home" aria-label="Amanjot Singh home" onClick={() => setMenuOpen(false)}>AS<span>&#10038;</span></a>
        <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>{link.label}</a>
          ))}
          <a className="mobile-nav-cta" href="mailto:amanjot.singh06.dev@gmail.com" onClick={closeMenu}>
            HIRE / COLLAB <Arrow />
          </a>
        </nav>
        <a className="nav-cta" href="mailto:amanjot.singh06.dev@gmail.com">HIRE / COLLAB <Arrow /></a>
        <button
          ref={menuButtonRef}
          className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>
    </>
  )
}
