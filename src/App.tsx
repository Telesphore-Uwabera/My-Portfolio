import Navbar from './components/Navbar'
import PageBackdrop from './components/PageBackdrop'
import PageTransition from './components/PageTransition'
import SmoothScroll from './components/SmoothScroll'
import ViewCursor from './components/ViewCursor'
import SocialRail from './components/SocialRail'
import Hero from './components/Hero'
import About from './components/About'
import Approach from './components/Approach'
import Projects from './components/Projects'
import Collaborations from './components/Collaborations'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <PageTransition>
      <div className="relative min-h-screen bg-bg text-fg">
        <PageBackdrop />
        <SmoothScroll />
        <ViewCursor />
        <div className="relative z-10">
          <Navbar />
          <SocialRail />
          <main>
            <Hero />
            <Projects />
            <About />
            <Approach />
            <Collaborations />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </PageTransition>
  )
}
