import { Menu, X } from 'lucide-react'
import { BrandWordmark } from './TeslaWordmark'

const leftLinks = [
  { label: 'Modeles', href: '#flash-mcqueen' },
  { label: 'Boutique' },
]

const rightLinks = [{ label: 'Compte' }]

export function Navbar({ isMenuOpen, isScrolled, onMenuToggle }) {
  const isSolid = isScrolled || isMenuOpen
  const chromeClass = isSolid
    ? 'bg-white/94 text-slate-900 shadow-[0_18px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl'
    : 'bg-transparent text-white'
  const pillClass = isSolid
    ? 'hover:bg-slate-900/5'
    : 'hover:bg-white/14'

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        className={`pointer-events-auto mx-auto flex w-full max-w-[1600px] items-center rounded-full px-4 py-3 transition-all duration-300 sm:px-6 ${chromeClass}`}
      >
        <div className="hidden flex-1 items-center gap-2 md:flex">
          {leftLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              className={`rounded-full px-4 py-2 text-[0.78rem] font-semibold tracking-[0.14em] transition-colors duration-200 ${pillClass}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex flex-1 justify-center md:flex-none">
          <a href="#flash-mcqueen" className="rounded-full px-2 py-1">
            <BrandWordmark />
          </a>
        </div>

        <div className="hidden flex-1 items-center justify-end gap-2 md:flex">
          {rightLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              className={`rounded-full px-4 py-2 text-[0.78rem] font-semibold tracking-[0.14em] transition-colors duration-200 ${pillClass}`}
            >
              {link.label}
            </button>
          ))}

          <button
            type="button"
            onClick={onMenuToggle}
            aria-controls="kachow-mobile-menu"
            aria-expanded={isMenuOpen}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.78rem] font-semibold tracking-[0.14em] transition-colors duration-200 ${pillClass}`}
          >
            {isMenuOpen ? 'Fermer' : 'Menu'}
            {isMenuOpen ? <X size={16} strokeWidth={2} /> : <Menu size={16} strokeWidth={2} />}
          </button>
        </div>

        <div className="flex flex-1 justify-end md:hidden">
          <button
            type="button"
            onClick={onMenuToggle}
            aria-controls="kachow-mobile-menu"
            aria-expanded={isMenuOpen}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.78rem] font-semibold tracking-[0.16em] transition-colors duration-200 ${pillClass}`}
          >
            {isMenuOpen ? 'Fermer' : 'Menu'}
            {isMenuOpen ? <X size={16} strokeWidth={2} /> : <Menu size={16} strokeWidth={2} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
