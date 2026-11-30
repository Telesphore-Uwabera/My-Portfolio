import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import Cursor from './components/Cursor'
import BackToTop from './components/BackToTop'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import Skills from './components/Skills'
import Process from './components/Process'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-fg noise">
      <ScrollProgress />
      <Cursor />
      <Navbar />
      <BackToTop />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Process />
        <Skills />
        <Projects />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
