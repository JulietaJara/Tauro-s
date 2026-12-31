import Header from "./components/Header"
import Hero from "./components/Hero"
import Services from "./components/Services"
import Gallery from "./components/Gallery"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Location from "./components/Location"
import About from "./components/About"
import Espacios from "./components/Espacios"
import FloatingChatButton from "./components/floating-chat-button"


export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <main>
        <Hero />
        <Espacios />
        <Services />
        <Gallery />
        <About />
        <Location />
        <Contact />
      </main>
      <Footer />
      <FloatingChatButton />
    </div>
  )
}