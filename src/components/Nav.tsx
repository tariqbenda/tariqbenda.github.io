import { MoonIcon, SunIcon } from './icons'
import { openToWork } from '../data'

type NavProps = {
  isDark: boolean
  onToggleTheme: () => void
}

const links = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav({ isDark, onToggleTheme }: NavProps) {
  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-line bg-[var(--navbg)] px-5 py-3.5 backdrop-blur-md transition-colors duration-500 sm:px-7">
      <a href="#top" className="text-xl font-bold tracking-[-0.5px]">
        tariq<span className="text-accent">.</span>
      </a>

      <div className="hidden items-center gap-[22px] font-mono text-xs uppercase tracking-[1.5px] sm:flex">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="opacity-80 transition-opacity hover:opacity-100 hover:text-accent"
          >
            {link.label}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {openToWork && (
          <span className="hidden items-center gap-[7px] rounded-full border border-line px-[13px] py-[7px] font-mono text-[11px] uppercase tracking-[1px] text-muted sm:flex">
            <span className="h-[7px] w-[7px] rounded-full bg-[#3DD68C] shadow-[0_0_8px_#3DD68C]" />
            Open to work
          </span>
        )}
        <button
          type="button"
          onClick={onToggleTheme}
          title="Toggle theme"
          aria-label="Toggle color theme"
          className="grid h-9 w-9 place-items-center rounded-full border border-line bg-transparent text-text transition-transform duration-300 hover:rotate-[40deg] hover:border-accent"
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>
    </nav>
  )
}
