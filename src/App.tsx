import Navbar from './components/Navbar'
import PageBackdrop from './components/PageBackdrop'
import ScrollProgress from './components/ScrollProgress'
import SmoothScroll from './components/SmoothScroll'
import BackToTop from './components/BackToTop'
import SocialRail from './components/SocialRail'
import Hero from './components/Hero'
import About from './components/About'
import Process from './components/Process'
import Approach from './components/Approach'
import Projects from './components/Projects'
import Collaborations from './components/Collaborations'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <PageBackdrop />
      <SmoothScroll />
      <ScrollProgress />
      <div className="relative z-10">
        <Navbar />
        <SocialRail />
        <BackToTop />
        <main>
          <Hero />
          <About />
          <Process />
          <Approach />
          <Projects />
          <Collaborations />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
