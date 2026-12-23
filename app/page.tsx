import Navbar from '@/components/layout/Navbar'
import Hero from '@/components/sections/Hero'
import BentoGrid from '@/components/sections/BentoGrid'
import Proceso from '@/components/sections/Proceso'
import ShowcaseCarousel from '@/components/sections/ShowcaseCarousel'
import QuoteWizard from '@/components/sections/QuoteWizard'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <>
      <a className="saltar" href="#contenido">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <BentoGrid />
        <Proceso />
        <ShowcaseCarousel />
        <QuoteWizard />
      </main>
      <Footer />
    </>
  )
}
