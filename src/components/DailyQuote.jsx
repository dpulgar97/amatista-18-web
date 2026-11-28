export default function DailyQuote() {
  return (
    <section
      aria-label="Frase inspiradora"
      className="bg-[#ffc4eb] px-5 py-16 text-center text-[#3b3436] sm:px-10 sm:py-20 lg:px-14 lg:py-[88px]"
    >
      <div className="mx-auto flex w-full max-w-[850px] flex-col items-center">
        <div aria-hidden="true" className="mb-10 flex items-center justify-center gap-3">
          <span className="h-px w-[50px] bg-[#c9a8c4]" />
          <span className="size-[8px] rotate-45 bg-[#c23288]" />
          <span className="h-px w-[50px] bg-[#c9a8c4]" />
        </div>

        <blockquote className="m-0 font-[Georgia,serif] text-[clamp(1.55rem,3vw,2.15rem)] leading-[1.5] tracking-[-0.025em] italic">
          “Si buscas fracaso, tu cerebro ignorará los éxitos; si buscas
          oportunidades, el paisaje entero cambiará.”
        </blockquote>

        <div className="mt-10 flex items-center justify-center gap-3">
          <span aria-hidden="true" className="h-px w-[22px] bg-[#c9a8c4]" />
          <p className="m-0 font-[Arial,sans-serif] text-[0.68rem] font-semibold tracking-[0.2em]">
            CENTRO HOLÍSTICO AMATISTA 18
          </p>
          <span aria-hidden="true" className="h-px w-[22px] bg-[#c9a8c4]" />
        </div>
      </div>
    </section>
  )
}
