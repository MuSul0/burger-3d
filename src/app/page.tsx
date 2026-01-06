import Hero from '@/components/sections/Hero'
import Menu from '@/components/sections/Menu'
import Features from '@/components/sections/Features'
import Contact from '@/components/sections/Contact'
import Navbar from '@/components/ui/Navbar'
import Footer from '@/components/ui/Footer'

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Menu />
      <Features />
      <Contact />
      <Footer />
    </main>
  )
}
