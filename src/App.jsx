import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Values from './components/Values'
import About from './components/About'
import Programs from './components/Programs'
import Achievements from './components/Achievements'
import Facilities from './components/Facilities'
import PPDB from './components/PPDB'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Values />
      <About />
      <Programs />
      <Achievements />
      <Facilities />
      <PPDB />
      <Footer />
    </div>
  )
}

export default App
