import Header from './sections/Header'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Educations from './sections/Educations'
import Contact from './sections/Contact'
import Footer from './sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white w-full">
      <Header />
      {/* pt-16 = hauteur approximative du header (64px) */}
      <main className="pt-16 sm:pt-[72px]">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Educations />
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App   