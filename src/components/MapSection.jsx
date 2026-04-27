import { MapPinned, Wrench } from 'lucide-react'

const stats = [
  {
    icon: MapPinned,
    value: '148',
    label: 'Etapes panoramiques',
  },
  {
    icon: Wrench,
    value: '24',
    label: 'Garages de service',
  },
]

export function MapSection() {
  return (
    <section id="radiator-springs-network" className="bg-white text-[#171a20]">
      <div className="mx-auto max-w-[1600px] px-4 py-14 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
        <div className="overflow-hidden rounded-[2rem] bg-[#f4f4f2] shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
          <img
            src="/RadiatorSpring.webp"
            alt="Vue aerienne de Radiator Springs"
            className="h-[280px] w-full object-cover object-center sm:h-[380px] lg:h-[520px]"
            loading="lazy"
          />
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(320px,0.9fr)] lg:items-end">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-slate-500">
              Reseau Radiator Springs
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">
              Trouvez votre itineraire
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Explorez la boucle principale, les arrets clefs et les garages de Radiator
              Springs avant de reprendre la Route 66.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#171a20] px-8 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0f1115]"
              >
                Voir le reseau
              </button>
              <button
                type="button"
                className="inline-flex min-h-12 items-center justify-center rounded-md bg-[#f2f2f2] px-8 text-sm font-semibold text-[#171a20] transition-colors duration-300 hover:bg-[#e8e8e8]"
              >
                En savoir plus
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-[0_12px_32px_rgba(15,23,42,0.05)]"
              >
                <div className="flex items-center gap-3 text-[#171a20]">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#171a20] text-white">
                    <Icon size={20} strokeWidth={2.1} />
                  </span>
                  <span className="text-4xl font-semibold tracking-[-0.05em]">{value}</span>
                </div>
                <p className="mt-3 text-base text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
