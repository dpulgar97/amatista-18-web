import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

const therapies = [
  {
    title: 'Reiki',
    tags: 'Canalización Energética • Sanación • Equilibrio Chakra',
    description:
      'Armoniza tu energía vital mediante la imposición de manos para liberar bloqueos emocionales, reducir el estrés y promover una profunda autosanación.',
  },
  {
    title: 'Numerología',
    tags: 'Autoconocimiento • Mapeo Natal • Propósito de Vida',
    description:
      'Descubre los patrones y aprendizajes que acompañan tu camino. Tu mapa numerológico te brinda claridad sobre tus talentos, ciclos personales y propósito de vida.',
  },
  {
    title: 'Constelaciones Familiares',
    tags: 'Sanación Sistémica • Lector de Patrones • Reconciliación',
    description:
      'Explora los vínculos y patrones heredados que influyen en tu presente, para comprenderlos, honrar tu historia y abrir espacio a relaciones más libres y conscientes.',
  },
  {
    title: 'Masajes Terapéuticos',
    tags: 'Descontracturante • Alivio Corporal • Relajación Profunda',
    description:
      'Libera tensiones acumuladas con un masaje personalizado que ayuda a aliviar molestias musculares, recuperar movilidad y reconectar con el bienestar de tu cuerpo.',
  },
  {
    title: 'Biodanza',
    tags: 'Movimiento Consciente • Vitalidad • Expresión Corporal',
    description:
      'A través de la música, el movimiento y el encuentro grupal, despierta tu vitalidad, expresa tus emociones y fortalece la conexión contigo y con los demás.',
  },
]

export default function TherapiesLanding() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section
      id="therapies"
      aria-labelledby="therapies-heading"
      className="bg-[#f7f4ed] px-5 py-16 text-[#3b3436] sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[782px]">
        <div className="mb-10 text-center sm:mb-12">
          <div aria-hidden="true" className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#c9b5cc]" />
            <span className="size-[7px] rotate-45 bg-[#c23288]" />
            <span className="h-px w-10 bg-[#c9b5cc]" />
          </div>
          <h2
            id="therapies-heading"
            className="m-0 text-[clamp(1.75rem,3.2vw,2.15rem)] leading-tight font-normal tracking-[-0.025em] text-balance"
          >
            Terapias y Formaciones Holísticas
          </h2>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-[10px]">
          {therapies.map((therapy, index) => {
            const isOpen = openIndex === index
            const panelId = `therapy-panel-${index + 1}`
            const buttonId = `therapy-button-${index + 1}`
            const Icon = isOpen ? Minus : Plus

            return (
              <article
                key={therapy.title}
                className={`overflow-hidden rounded-[15px] border transition-colors duration-300 ${
                  isOpen
                    ? 'border-[#ffc4eb] bg-[#ffc4eb]'
                    : 'border-[#eeece9] bg-white'
                }`}
              >
                <h3 className="m-0">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="grid min-h-[82px] w-full grid-cols-[24px_minmax(0,1fr)_24px] items-center gap-3 px-5 py-4 text-left sm:min-h-[82px] sm:grid-cols-[24px_minmax(0,1fr)_28px] sm:gap-4 sm:px-[30px]"
                  >
                    <span className="font-[Arial,sans-serif] text-[0.7rem] tracking-[0.14em] text-[#8864a2]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[1.25rem] leading-tight font-medium tracking-[-0.025em] sm:text-[1.35rem]">
                        {therapy.title}
                      </span>
                      <span className="mt-1 block font-[Arial,sans-serif] text-[0.72rem] leading-relaxed text-[#827a80] sm:text-[0.75rem]">
                        {therapy.tags}
                      </span>
                    </span>
                    <Icon
                      aria-hidden="true"
                      size={17}
                      strokeWidth={1.5}
                      className={`justify-self-end ${
                        isOpen ? 'text-[#3b3436]' : 'text-[#9a939c]'
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`pl-[60px] pr-5 font-[Arial,sans-serif] text-[0.85rem] leading-[1.55] sm:pl-[67px] sm:pr-10 ${
                        isOpen ? 'pb-6 sm:pb-[26px]' : 'pb-0'
                      }`}
                    >
                      <p className="m-0 max-w-[650px]">{therapy.description}</p>
                      <a
                        href="#contacto"
                        className="mt-4 inline-flex min-h-[36px] items-center justify-center rounded-full border border-[#d59ac2] px-[22px] text-[0.62rem] font-semibold tracking-[0.15em] text-[#3b3436] no-underline transition-colors hover:bg-white/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8d5483]"
                      >
                        AGENDAR SESIÓN
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
