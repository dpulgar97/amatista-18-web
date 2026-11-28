import { Image } from 'lucide-react'

const facilitators = [
  {
    name: 'Elena Morales',
    quote:
      'El cuerpo sana cuando la mente se silencia y la energía vuelve a fluir libremente.',
  },
  {
    name: 'Mateo Benítez',
    quote:
      'Los números no determinan tu destino, revelan el mapa de tus mayores talentos.',
  },
  {
    name: 'Valeria Ramos',
    quote:
      'Honrar a quienes estuvieron antes es la clave para caminar hacia tu propio futuro.',
  },
  {
    name: 'Carlos Mendoza',
    quote:
      'Tu cuerpo guarda las memorias que tus palabras a veces no pueden expresar.',
  },
  {
    name: 'Sofía Linares',
    quote:
      'Bailar es recordar el gozo de estar vivos y reconectar con nuestro ritmo natural.',
  },
  {
    name: 'Gabriel Arismendi',
    quote:
      'Aprender a habitar tu respiración es el primer paso para dominar tu mundo interior.',
  },
]

export default function Teachers() {
  return (
    <section
      aria-labelledby="teachers-heading"
      className="bg-[#f7f4ed] px-5 py-10 text-[#3b3436] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
    >
      <div className="mx-auto w-full max-w-[1140px]">
        <header className="mb-10 text-center sm:mb-[58px]">
          <h2
            id="teachers-heading"
            className="m-0 text-[clamp(2rem,3.5vw,2.55rem)] leading-tight font-normal tracking-[-0.03em]"
          >
            Guías y Facilitadores
          </h2>
          <p className="mx-auto mb-0 mt-5 max-w-[760px] font-[Arial,sans-serif] text-[0.95rem] leading-relaxed text-[#777176]">
            Un equipo de profesionales dedicados a sostener tu proceso de sanación y
            evolución personal.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {facilitators.map((facilitator, index) => (
            <article
              key={facilitator.name}
              className="overflow-hidden rounded-[16px] bg-white shadow-[0_8px_20px_rgba(59,52,54,0.12)] transition-[box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,196,235,0.85)]"
            >
              <div
                role="img"
                aria-label={`Placeholder para la foto de ${facilitator.name}`}
                className="relative aspect-[1.47] overflow-hidden border-b border-[#ded3e4] bg-white"
              >
                <span className="absolute left-3.5 top-3 font-[Arial,sans-serif] text-[0.6rem] tracking-[0.14em] text-[#a994b9]">
                  IMG {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      'linear-gradient(to top right, transparent calc(50% - 0.5px), #ded3e4 50%, transparent calc(50% + 0.5px)), linear-gradient(to bottom right, transparent calc(50% - 0.5px), #ded3e4 50%, transparent calc(50% + 0.5px))',
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white"
                >
                  <Image size={21} strokeWidth={1.8} className="text-[#b39bc4]" />
                </span>
              </div>
              <div className="px-5 pb-5 pt-[21px] sm:px-6 sm:pb-6">
                <h3 className="m-0 text-[1.15rem] leading-tight font-medium tracking-[-0.02em]">
                  {facilitator.name}
                </h3>
                <blockquote className="mb-0 mt-3 font-[Georgia,serif] text-[0.9rem] leading-[1.65] text-[#888187] italic">
                  “{facilitator.quote}”
                </blockquote>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
