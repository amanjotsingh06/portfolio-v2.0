import './index.css'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Learning from './components/Learning'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import ScrollAnimations from './components/ScrollAnimations'
import Services from './components/Services'
import TechStack from './components/TechStack'
import Testimonials from './components/Testimonials'

export default function App() {
  return (
    <>
      <ScrollAnimations />
      <div className="zine">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <TechStack />
          <About />
          <Learning />
          <Testimonials />
          <Services />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
