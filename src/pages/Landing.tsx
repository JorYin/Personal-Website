import Nav from "../components/Navigation/Nav"
import Hero from "../components/Sections/Hero"
import Footer from "../components/Sections/Footer"

const LandingPage = () => {

  return(
    <div className="relative min-h-screen bg-primary">
      <div className="relative z-10">
        <Nav />
        <Hero />
        <Footer />
      </div>
    </div>
  )
}

export default LandingPage