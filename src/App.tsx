import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'
import SmoothScroll from './components/SmoothScroll'
import BackToTop from './components/BackToTop'
import Hero from './components/Hero'
import TechMarquee from './components/TechMarquee'
import About from './components/About'
import Approach from './components/Approach'
import Awards from './components/Awards'
import Process from './components/Process'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <SmoothScroll />
      <ScrollProgress />
      <Navbar />
      <BackToTop />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Process />
        <Approach />
        <Projects />
        <Testimonials />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
