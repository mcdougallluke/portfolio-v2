import Ambient from './components/Ambient.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Work from './components/Work.jsx'
import Stack from './components/Stack.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { useReveal } from './lib/useReveal.js'

export default function App() {
  useReveal()

  return (
    <>
      <Ambient />
      <Nav />
      <main id="main">
        <Hero />
        <Work />
        <Stack />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
