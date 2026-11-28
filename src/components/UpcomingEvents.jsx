const events = [
  {
    day: '08',
    month: 'Enero',
    title: 'Círculo de Mujeres: Luna Nueva',
    facilitator: 'María González',
  },
  {
    day: '15',
    month: 'Enero',
    title: 'Meditación Guiada y Sonoterapia',
    facilitator: 'Carlos Ruiz',
  },
  {
    day: '23',
    month: 'Enero',
    title: 'Taller de Yoga Restaurativo',
    facilitator: 'Ana Martínez',
  },
  {
    day: '02',
    month: 'Febrero',
    title: 'Constelaciones Familiares',
    facilitator: 'Laura Peña',
  },
]

export default function UpcomingEvents() {
  return (
    <section
      aria-labelledby="upcoming-events-heading"
      className="bg-[#f7f4ed] px-5 py-16 text-[#3b3436] sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1140px]">
        <header className="mb-12 text-center sm:mb-[68px]">
          <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-[50px] bg-[#c9b5cc]" />
            <span className="size-[8px] rotate-45 bg-[#c23288]" />
            <span className="h-px w-[50px] bg-[#c9b5cc]" />
          </div>
          <h2
            id="upcoming-events-heading"
            className="m-0 text-[clamp(2rem,3.6vw,2.55rem)] leading-tight font-normal tracking-[-0.03em]"
          >
            Próximos Eventos
          </h2>
        </header>

        <div>
          {events.map((event) => (
            <article
              key={`${event.day}-${event.month}`}
              className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-5 gap-y-4 border-b border-[#e5dfe3] py-7 first:pt-0 last:border-b-0 last:pb-0 sm:grid-cols-[100px_minmax(0,1fr)_100px] sm:gap-x-5 sm:py-10"
            >
              <div className="row-span-2 flex flex-col sm:row-span-1">
                <span className="font-[Georgia,serif] text-[2rem] leading-none text-[#9a939c] sm:text-[2.1rem]">
                  {event.day}
                </span>
                <span className="mt-1 font-[Arial,sans-serif] text-[0.82rem] tracking-[0.14em] text-[#9a939c]">
                  {event.month}
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="m-0 font-[Georgia,serif] text-[1.15rem] leading-snug font-normal sm:text-[1.35rem]">
                  {event.title}
                </h3>
                <p className="mb-0 mt-2 font-[Arial,sans-serif] text-[0.82rem] leading-snug text-[#8864a2]">
                  Facilita: {event.facilitator}
                </p>
              </div>

              <a
                href="#contacto"
                className="col-start-2 inline-flex min-h-[40px] w-fit items-center justify-center rounded-md bg-[#ffc4eb] px-6 font-[Arial,sans-serif] text-[0.82rem] font-semibold text-[#3b3436] no-underline transition-colors hover:bg-[#f4addb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d5483] sm:col-start-3 sm:row-start-1"
              >
                Más Info
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
