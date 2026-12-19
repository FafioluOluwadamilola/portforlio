import Footer from "./Components/Footer"
import Header from "./Components/Header"
import About from "./Pages/About"
import Contact from "./Pages/Contact"
import Hero from "./Pages/Hero"
import Projects from "./Pages/Projects"
import Skills from "./Pages/Skills"


const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App