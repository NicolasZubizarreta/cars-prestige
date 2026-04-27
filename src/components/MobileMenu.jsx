import { ChevronRight, X } from 'lucide-react'
import { BrandWordmark } from './TeslaWordmark'

const utilityLinks = [
  { label: 'Boutique' },
  { label: 'Compte' },
]

export function MobileMenu({ isOpen, onClose, sectionLinks }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[60] pointer-events-auto transition-all duration-300">
      <button
        type="button"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/35 transition-opacity duration-300 opacity-100"
        aria-label="Fermer le menu"
      />

      <aside
        id="kachow-mobile-menu"
        className="absolute right-0 top-0 flex h-full w-full max-w-sm translate-x-0 flex-col bg-white px-6 pb-8 pt-5 text-slate-900 shadow-[-24px_0_60px_rgba(15,23,42,0.15)] transition-transform duration-300"
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-5">
          <BrandWordmark className="text-slate-900" />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 transition-colors hover:bg-slate-200"
            aria-label="Fermer le menu"
          >
            <X size={18} strokeWidth={2.2} />
          </button>
        </div>

        <div className="mt-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
            Collection
          </p>
          <div className="mt-4 flex flex-col">
            {sectionLinks.map((section) => (
              <a
                key={section.href}
                href={section.href}
                onClick={onClose}
                className="group flex items-center justify-between border-b border-slate-100 py-4 text-base font-semibold tracking-[0.02em] transition-colors hover:text-slate-600"
              >
                {section.label}
                <ChevronRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
            Acces rapide
          </p>
          <div className="mt-4 flex flex-col">
            {utilityLinks.map((link) => (
              <button
                key={link.label}
                type="button"
                className="group flex items-center justify-between border-b border-slate-100 py-4 text-base font-semibold tracking-[0.02em] transition-colors hover:text-slate-600"
              >
                {link.label}
                <ChevronRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-auto rounded-[2rem] bg-slate-50 p-6">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
            Notes
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Remplacez les images temporaires par vos rendus WebP optimises de chaque personnage
            Pixar des qu ils sont prets.
          </p>
        </div>
      </aside>
    </div>
  )
}
