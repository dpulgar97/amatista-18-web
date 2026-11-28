import { useLayoutEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import heroBackground from '../assets/images/meditacion-hero.jpg'

const therapies = ['Reiki', 'Numerología', 'Terapias Holísticas', 'Constelaciones']

export default function HeroLanding() {
  const trackRef = useRef(null)
  const animationRef = useRef(null)

  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      animationRef.current = gsap.to(trackRef.current, {
        xPercent: -100 / 3,
        duration: 32,
        ease: 'none',
        repeat: -1,
      })

      return () => {
        animationRef.current?.kill()
        animationRef.current = null
      }
    })

    return () => media.revert()
  }, [])

  const pauseCarousel = () => animationRef.current?.pause()
  const resumeCarousel = () => animationRef.current?.resume()

  return (
    <section className="relative isolate flex flex-col overflow-hidden bg-[#4d2747]">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 size-full object-cover object-center brightness-[0.6] max-sm:object-[68%_center]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,_rgb(112_55_97_/_90%)_0%,_rgb(112_55_97_/_58%)_43%,_rgb(35_25_34_/_40%)_100%),_linear-gradient(90deg,_rgb(68_31_65_/_20%),_transparent_55%,_rgb(68_31_65_/_15%))]"
      />

      <div className="mx-auto w-full max-w-[1360px] px-5 py-12 text-[#fff8ee] sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="max-w-[760px] text-left">
          <h1 className="m-0 text-[clamp(2.35rem,5.3vw,4.4rem)] leading-[1.12] font-normal tracking-[-0.035em] text-balance max-sm:text-[clamp(2rem,9vw,3rem)]">
            Recupera tu equilibrio
            <br />
            y transforma tu vida
          </h1>
          <p className="mt-6 max-w-[42rem] font-[Arial,sans-serif] text-[clamp(0.95rem,1.35vw,1.15rem)] leading-[1.6] text-[#fff8ee]/[0.88] sm:mt-7">
            Te acompañamos con reiki, numerología y terapias holísticas. Tú logras calma,
            claridad y un bienestar que dura.
          </p>
          <a
            href="#therapies"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#c23288] px-7 py-3 font-[Arial,sans-serif] text-[0.95rem] text-[#fff8ee] no-underline transition duration-200 hover:-translate-y-0.5 hover:bg-[#d1449a] max-sm:px-6"
          >
            Haz tu reserva
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        </div>

        <div
          className="mt-8 w-[min(82vw,420px)] overflow-hidden rounded-2xl sm:mt-10"
          role="region"
          aria-label="Terapias disponibles"
          onMouseEnter={pauseCarousel}
          onMouseLeave={resumeCarousel}
          onFocus={pauseCarousel}
          onBlur={resumeCarousel}
        >
          <div className="flex w-max will-change-transform" ref={trackRef}>
            {[0, 1, 2].map((copy) => (
              <div
                className="flex flex-none gap-4 pr-4"
                key={copy}
                aria-hidden={copy > 0 ? 'true' : undefined}
              >
                {therapies.map((therapy) => (
                  <article
                    className="group relative flex h-[clamp(240px,30vw,300px)] w-[min(82vw,420px)] flex-none items-end overflow-hidden rounded-2xl border border-white/15 bg-[#aa9abc] p-5 text-[#fff8ee] sm:p-6"
                    key={therapy}
                  >
                    <img
                      src={heroBackground}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#291c2b]/85 via-[#291c2b]/15 to-transparent"
                    />
                    <h2 className="relative z-10 m-0 text-[clamp(1.1rem,1.5vw,1.35rem)] leading-[1.35] font-normal">
                      {therapy}
                    </h2>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
