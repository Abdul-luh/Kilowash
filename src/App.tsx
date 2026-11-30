import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Waitlist from './components/Waitlist'
import Contact from './components/Contact'
import Footer from './components/Footer'
import About from './pages/About'
import { usePathname } from './lib/navigation'

export default function App() {
  const pathname = usePathname()

  return (
    <>
      <Navbar />
      <main>
        {pathname === '/about' ? (
          <About />
        ) : (
          <>
            <Hero />
            <Ticker />
            <HowItWorks />
            <Pricing />
            <FAQ />
            <Waitlist />
            <Contact />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
