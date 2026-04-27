import { useEffect, useEffectEvent, useState } from 'react'
import { HeroSection } from './components/HeroSection'
import { MapSection } from './components/MapSection'
import { MobileMenu } from './components/MobileMenu'
import { Navbar } from './components/Navbar'
import { vehicleSections } from './data/vehicleSections'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 32)

  const sectionLinks = vehicleSections.map((vehicle) => ({
    label: vehicle.name,
    href: `#${vehicle.id}`,
  }))

  sectionLinks.push({
    label: 'Carte de Radiator Springs',
    href: '#radiator-springs-network',
  })

  const syncScrollState = useEffectEvent(() => {
    setIsScrolled(window.scrollY > 32)
  })

  const closeMenuOnEscape = useEffectEvent((event) => {
    if (event.key === 'Escape') {
      setIsMenuOpen(false)
    }
  })

  const closeMenuOnDesktop = useEffectEvent(() => {
    if (window.innerWidth >= 768) {
      setIsMenuOpen(false)
    }
  })

  useEffect(() => {
    const handleScroll = () => {
      syncScrollState()
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      closeMenuOnDesktop()
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined
    }

    const handleKeyDown = (event) => {
      closeMenuOnEscape(event)
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isMenuOpen])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  return (
    <>
      <Navbar
        isMenuOpen={isMenuOpen}
        isScrolled={isScrolled}
        onMenuToggle={() => setIsMenuOpen((open) => !open)}
      />

      <main className="bg-white">
        <h1 className="sr-only">Ka-chow, collection automobile de Radiator Springs</h1>
        <div className="snap-y snap-mandatory">
          {vehicleSections.map((vehicle, index) => (
            <HeroSection key={vehicle.id} index={index} vehicle={vehicle} />
          ))}
        </div>
        <MapSection />
      </main>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        sectionLinks={sectionLinks}
      />
    </>
  )
}

export default App
