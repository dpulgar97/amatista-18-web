import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/images/centro-holistico-logo.png'

const navigationLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Terapias', href: '#therapies' },
  { label: 'Formaciones', href: '#therapies-heading' },
  { label: 'Programas', href: '#upcoming-events-heading' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-[1240px] -translate-x-1/2">
      <nav
        aria-label="Navegación principal"
        className="relative flex min-h-16 items-center justify-between rounded-full border border-white/70 bg-[#f7f4ed]/95 px-4 shadow-[0_8px_28px_rgba(59,52,54,0.14)] backdrop-blur-lg sm:px-6"
      >
        <a
          href="#inicio"
          className="flex min-w-0 items-center gap-2.5 text-[#3b3436] no-underline"
          onClick={() => setMenuOpen(false)}
        >
          <img src={logo} alt="" className="size-9 shrink-0 object-contain" />
          <span className="truncate text-[0.9rem] tracking-[-0.02em] sm:text-[1rem]">
            Centro Holístico Amatista
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {navigationLinks.map((link, index) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={index === 0 ? 'page' : undefined}
              className={`font-[Arial,sans-serif] text-[0.92rem] no-underline transition-colors hover:text-[#c23288] ${
                index === 0 ? 'text-[#ed81c8]' : 'text-[#625c60]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((current) => !current)}
          className="flex size-10 shrink-0 items-center justify-center rounded-full text-[#3b3436] transition-colors hover:bg-[#ffc4eb]/50 md:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <div
          id="mobile-navigation"
          className={`absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-[1.5rem] border border-white/70 bg-[#f7f4ed]/[0.98] p-3 shadow-[0_8px_28px_rgba(59,52,54,0.14)] backdrop-blur-lg transition duration-200 md:hidden ${
            menuOpen
              ? 'visible translate-y-0 opacity-100'
              : 'invisible -translate-y-2 opacity-0'
          }`}
        >
          <div className="flex flex-col">
            {navigationLinks.map((link, index) => (
              <a
                key={link.label}
                href={link.href}
                aria-current={index === 0 ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 font-[Arial,sans-serif] text-sm no-underline transition-colors hover:bg-[#ffc4eb]/40 ${
                  index === 0 ? 'text-[#c23288]' : 'text-[#625c60]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}
