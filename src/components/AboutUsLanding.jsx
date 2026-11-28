import { Image } from 'lucide-react'

const imagePlaceholders = ['IMG 01', 'IMG 02', 'IMG 03', 'IMG 04']

export default function AboutUsLanding() {
  return (
    <section
      aria-labelledby="about-us-heading"
      className="bg-[#f7f4ed] px-5 py-14 text-[#3b3436] sm:px-10 sm:py-16 lg:px-14 lg:py-[62px]"
    >
      <div className="mx-auto grid w-full max-w-[1190px] items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.14fr)] lg:gap-16">
        <div className="max-w-[510px]">
          <p className="mb-7 flex items-center gap-3 font-[Arial,sans-serif] text-[0.75rem] font-semibold tracking-[0.22em] text-[#c23288]">
            <span aria-hidden="true" className="h-[2px] w-7 bg-[#c23288]" />
            NUESTRA ESENCIA
          </p>
          <h2
            id="about-us-heading"
            className="m-0 text-[clamp(2rem,3.3vw,2.65rem)] leading-[1.36] font-normal tracking-[-0.035em] text-balance"
          >
            Transformamos tu energía para sanar cuerpo, mente y alma desde la raíz.
          </h2>
          <p className="mt-7 max-w-[490px] font-[Arial,sans-serif] text-[1.05rem] leading-[1.72] text-[#696367]">
            Combinamos sabiduría ancestral y herramientas de sanación consciente
            para ayudarte a soltar las cargas diarias y habitar tu presente con
            claridad.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3.5 sm:gap-[18px]">
          {imagePlaceholders.map((label) => (
            <div
              key={label}
              role="img"
              aria-label={`Placeholder para ${label.toLowerCase()}`}
              className="relative aspect-[1.2] overflow-hidden rounded-[17px] border border-[#ded3e4] bg-white"
            >
              <span className="absolute left-3.5 top-3 font-[Arial,sans-serif] text-[0.62rem] tracking-[0.14em] text-[#a994b9]">
                {label}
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
          ))}
        </div>
      </div>
    </section>
  )
}
