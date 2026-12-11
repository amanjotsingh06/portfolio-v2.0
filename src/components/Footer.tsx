export default function Footer() {
  return (
    <footer className="footer" data-reveal>
      <a className="logo" href="#home">AS<span>&#10038;</span></a>
      <span className="copyright">&copy; 2026 AMANJOT SINGH. ALL SIGNAL, NO STATIC.</span>
      <nav aria-label="Footer navigation">
        <a href="#work">WORK</a>
        <a href="#stack">TOOLBOX</a>
        <a href="#about">ABOUT</a>
        <a href="mailto:amanjot.singh06.dev@gmail.com">CONTACT</a>
      </nav>
      <div className="socials">
        <a href="https://github.com/amanjotsingh06" aria-label="GitHub">GH</a>
        <a href="https://linkedin.com/in/amanjot-singh06" aria-label="LinkedIn">IN</a>
      </div>
      <span className="footer-location">MADE WITH INTENT / INDIA</span>
    </footer>
  )
}
