import { Image } from 'lucide-react'

const galleryImages = Array.from({ length: 6 }, (_, index) => index + 1)

export default function GalleryLanding() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="bg-[#f7f4ed] px-5 py-16 text-[#3b3436] sm:px-10 sm:py-20 lg:px-14 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1140px]">
        <header className="mb-10 text-center sm:mb-[54px]">
          <div aria-hidden="true" className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-[50px] bg-[#c9b5cc]" />
            <span className="size-[8px] rotate-45 bg-[#c23288]" />
            <span className="h-px w-[50px] bg-[#c9b5cc]" />
          </div>
          <h2
            id="gallery-heading"
            className="m-0 text-[clamp(2rem,3.6vw,2.55rem)] leading-tight font-normal tracking-[-0.03em] text-balance"
          >
            Galería de Momentos y Espacios
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {galleryImages.map((imageNumber) => (
            <div
              key={imageNumber}
              role="img"
              aria-label={`Placeholder de galería ${String(imageNumber).padStart(2, '0')}`}
              className="relative aspect-[1.31] overflow-hidden rounded-[16px] border border-[#ded3e4] bg-white"
            >
              <span className="absolute left-3.5 top-3 font-[Arial,sans-serif] text-[0.6rem] tracking-[0.14em] text-[#a994b9]">
                IMG {String(imageNumber).padStart(2, '0')}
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
