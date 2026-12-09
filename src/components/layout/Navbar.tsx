import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../../data/navigation'
import { links, licenseBadge } from '../../data/links'
import { Button } from '../ui/Button'
import { GithubIcon } from '../ui/GithubIcon'
import emblem from '../../assets/logo-real.png'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? 'border-line bg-white/95 backdrop-blur' : 'border-transparent bg-page/80 backdrop-blur'
      }`}
    >
      <nav aria-label="Navigasi utama" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex min-h-11 items-center gap-2.5">
          <img src={emblem} alt="" width={40} height={37} className="h-9 w-auto" />
          <span className="text-lg font-extrabold tracking-tight text-indigo-deep">
            Kios <span className="text-accent">Bersama</span>
          </span>
          <span className="hidden rounded-full border border-line bg-white px-2 py-0.5 text-xs font-semibold text-muted sm:inline">
            {licenseBadge}
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-slate-100 hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href={links.repo} variant="secondary">
            <GithubIcon /> GitHub
          </Button>
          <Button href="#pricing">Coba Cloud</Button>
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="grid size-11 place-items-center rounded-lg text-ink hover:bg-slate-100 lg:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </nav>

      <div id="mobile-menu" hidden={!open} className="border-t border-line bg-white lg:hidden">
        <ul className="mx-auto max-w-7xl space-y-1 px-4 py-3 sm:px-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium text-ink hover:bg-slate-100"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="grid grid-cols-2 gap-2 pt-2">
            <Button href={links.repo} variant="secondary" onClick={() => setOpen(false)}>
              <GithubIcon /> GitHub
            </Button>
            <Button href="#pricing" onClick={() => setOpen(false)}>
              Coba Cloud
            </Button>
          </li>
        </ul>
      </div>
    </header>
  )
}
