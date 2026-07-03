import GlobalSpotlight from './components/GlobalSpotlight'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import ProjectsSection from './components/ProjectsSection'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Contact from './components/Contact'
import './App.css'

function App() {
  return (
    <div className="app">
      <GlobalSpotlight />
      <Navbar />
      <Hero />
      <About />
      <ProjectsSection />
      <Experience />
      <Skills />
      <Contact />
    </div>
  )
}

export default App
