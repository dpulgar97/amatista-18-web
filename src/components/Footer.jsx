import logo from '../assets/images/centro-holistico-logo.png'

export default function Footer() {
  return (
    <footer className="bg-[#3b3436] px-5 py-7 text-[#fff8ee] sm:px-10 sm:py-8 lg:px-14">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 text-[#fff8ee] no-underline"
        >
          <img src={logo} alt="" className="size-8 object-contain" />
          <span className="text-sm">Centro Holístico Amatista 18</span>
        </a>
        <p className="m-0 font-[Arial,sans-serif] text-xs text-[#fff8ee]/70">
          © {new Date().getFullYear()} Centro Holístico Amatista 18
        </p>
      </div>
    </footer>
  )
}
