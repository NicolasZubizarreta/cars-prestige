import { ChevronDown } from 'lucide-react'

function ActionButton({ label, variant = 'primary' }) {
  const baseClass =
    'flex min-h-12 w-full items-center justify-center rounded-md px-6 text-sm font-semibold tracking-[0.02em] transition-all duration-300 ease-out sm:flex-1'
  const variantClass =
    variant === 'primary'
      ? 'bg-[#171a20]/82 text-white backdrop-blur-sm hover:bg-[#171a20]'
      : 'bg-white/76 text-[#171a20] backdrop-blur-sm hover:bg-white'

  return <button className={`${baseClass} ${variantClass}`}>{label}</button>
}

export function HeroSection({ index, vehicle }) {
  const {
    description,
    desktopImage,
    id,
    linkHref,
    linkLabel,
    mobileImage,
    name,
    nextHref,
    specs,
  } = vehicle

  return (
    <section
      id={id}
      className="relative flex min-h-screen snap-start flex-col overflow-hidden bg-[#0f1115] text-white"
    >
      <picture className="absolute inset-0">
        <source media="(max-width: 767px)" srcSet={mobileImage} />
        <img
          src={desktopImage}
          alt=""
          aria-hidden="true"
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'auto'}
          className="h-full w-full object-cover object-center"
        />
      </picture>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,10,14,0.18)_0%,rgba(7,10,14,0.12)_32%,rgba(7,10,14,0.34)_58%,rgba(7,10,14,0.74)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(10,12,14,0.5)_0%,rgba(10,12,14,0)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-[linear-gradient(180deg,rgba(10,12,14,0)_0%,rgba(10,12,14,0.16)_22%,rgba(10,12,14,0.82)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-6 pb-8 pt-28 sm:px-10 md:pb-10 md:pt-32 lg:px-14">
        <div className="fade-up flex flex-col items-center text-center">
          <h2 className="max-w-5xl text-5xl font-semibold tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            {name}
          </h2>
          <p className="mt-4 max-w-xl text-sm font-medium leading-6 text-white/90 sm:text-base">
            {description}{' '}
            <a
              href={linkHref}
              className="underline decoration-white/75 underline-offset-4 transition hover:decoration-white"
            >
              {linkLabel}
            </a>
          </p>
        </div>

        <div className="mt-auto pb-3">
          <div
            className="fade-soft mx-auto mb-8 flex w-full max-w-5xl flex-wrap items-start justify-center gap-y-6 rounded-[1.75rem] border border-white/10 bg-black/10 px-4 py-5 text-center backdrop-blur-[2px] sm:px-6 md:mb-10 md:flex-nowrap md:justify-between md:px-8 lg:mb-12"
            style={{ animationDelay: '140ms' }}
          >
            {specs.map((spec) => (
              <div
                key={`${name}-${spec.label}`}
                className="w-1/2 min-w-[132px] px-3 md:w-auto md:flex-1 md:border-l md:border-white/14 md:px-5 first:md:border-l-0"
              >
                <div className="text-[1.7rem] font-semibold tracking-[-0.04em] text-white sm:text-[2rem] lg:text-[2.15rem]">
                  {spec.value}
                </div>
                <div className="mt-1 text-[0.72rem] font-medium tracking-[0.08em] text-white/72 uppercase sm:text-xs">
                  {spec.label}
                </div>
              </div>
            ))}
          </div>

          <div className="fade-up" style={{ animationDelay: '240ms' }}>
            <div className="mx-auto flex w-full max-w-xl flex-col gap-3 sm:flex-row">
              <ActionButton label="Commande personnalisee" />
              <ActionButton label="Stock disponible" variant="secondary" />
            </div>

            {nextHref ? (
              <div className="mt-7 flex justify-center">
                <a
                  href={nextHref}
                  aria-label={`Faire defiler vers la section suivante apres ${name}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/14 text-white transition hover:bg-white/22"
                >
                  <ChevronDown size={18} strokeWidth={2} />
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
