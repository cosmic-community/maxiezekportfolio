import { getSiteSettings, getAboutSection, getServices, getBenefits, getProcessSteps } from '@/lib/cosmic'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Services from '@/components/Services'
import Benefits from '@/components/Benefits'
import Process from '@/components/Process'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default async function HomePage() {
  const [settings, about, services, benefits, steps] = await Promise.all([
    getSiteSettings(),
    getAboutSection(),
    getServices(),
    getBenefits(),
    getProcessSteps(),
  ])

  return (
    <main className="min-h-screen bg-white">
      <Navbar settings={settings} />
      <Hero settings={settings} />
      <About about={about} />
      <Services services={services} />
      <Benefits benefits={benefits} />
      <Process steps={steps} />
      <Contact settings={settings} />
      <Footer settings={settings} />
    </main>
  )
}