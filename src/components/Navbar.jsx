import { useState } from 'react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

function Navbar({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 px-[5%] py-4 backdrop-blur transition-colors duration-300 md:px-[8%] dark:border-slate-800 dark:bg-[#0b1220]/95">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <a href="#home" className="text-2xl font-extrabold text-slate-900 no-underline md:text-[28px] dark:text-white" onClick={closeMenu}>
          Yash<span className="text-sky-400">.</span>
        </a>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-300 text-slate-800 md:hidden dark:border-slate-700 dark:text-white"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className={`h-0.5 w-5 bg-current transition ${isMenuOpen ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-5 bg-current transition ${isMenuOpen ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-5 bg-current transition ${isMenuOpen ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>

        <div className={`${isMenuOpen ? 'flex' : 'hidden'} absolute left-0 top-full w-full flex-col items-center gap-5 border-b border-slate-200 bg-white px-5 py-5 md:static md:flex md:w-auto md:flex-row md:gap-7 md:border-0 md:bg-transparent md:p-0 dark:border-slate-800 dark:bg-[#0b1220] md:dark:bg-transparent`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu} className="text-sm font-medium text-slate-600 no-underline transition hover:text-sky-500 dark:text-slate-300">
              {label}
            </a>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-lg transition hover:border-sky-400 hover:text-sky-500 dark:border-slate-700"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
