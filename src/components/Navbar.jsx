import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { profile } from '../data/profileData'

const navItems = [
  { id: 'perfil', label: 'Inicio' },
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'trayectoria', label: 'Trayectoria' },
  { id: 'stack', label: 'Stack & Educación' },
  { id: 'faq', label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('perfil')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const sections = navItems
        .map((n) => document.getElementById(n.id))
        .filter(Boolean)
      const scrollPos = window.scrollY + 180
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPos) {
          setActiveId(sections[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'border-b border-white/10 bg-[#10120f]/92 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-4 sm:px-8">
        {/* Signature Wordmark: dark/lime disc with offset dot */}
        <a
          href="#perfil"
          className="flex items-center gap-3 rounded-full focus-visible:outline-2"
          aria-label={profile.name}
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#d4f56a]">
            <span className="h-3 w-3 translate-x-1 -translate-y-0.5 rounded-full bg-[#151613]" />
          </span>
          <span className="text-[15px] font-bold tracking-tight text-[#f3f4ee]">
            {profile.name}
          </span>
        </a>

        {/* Centered Nav Tray (Lime-frame signature) */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-[#171a15] p-1.5 lg:flex"
        >
          {navItems.map((item) => {
            const active = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? 'bg-[#d4f56a] font-semibold text-[#151613]'
                    : 'text-[#a6a99f] hover:text-[#f3f4ee]'
                }`}
              >
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right Primary Pill */}
        <div className="hidden lg:block">
          <a href="#contacto" className="pill-btn pill-ghost">
            <span>Hablemos</span>
            <span className="pill-disc">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-[#171a15] text-[#f3f4ee] lg:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Sheet */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#141712] px-5 py-5 lg:hidden">
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 text-base font-medium ${
                    activeId === item.id
                      ? 'bg-[#d4f56a] font-semibold text-[#151613]'
                      : 'text-[#d4d7cd] hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-3 border-t border-white/10 pt-4">
            <a
              href="#contacto"
              onClick={() => setMenuOpen(false)}
              className="pill-btn pill-lime"
            >
              <span>Hablemos</span>
              <span className="pill-disc">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
