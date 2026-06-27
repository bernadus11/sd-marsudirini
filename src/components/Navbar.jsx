import { useState, useEffect } from 'react'
import { RiMenuLine, RiCloseLine, RiArrowRightSLine } from '@remixicon/react'

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Program', href: '#program' },
  { label: 'Prestasi', href: '#prestasi' },
  { label: 'Fasilitas', href: '#fasilitas' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white/95 shadow-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
              <img
                src="./assets/logo-sd.png"
                alt="Logo SD Marsudirini 78 Salatiga"
                className="w-full h-10 object-contain"
              />
            </div>
            <div className="leading-tight">
              <p className="text-primary font-extrabold text-sm uppercase tracking-wide">SD Marsudirini 78</p>
              <p className="text-secondary font-semibold text-xs uppercase tracking-widest">Salatiga</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-700 hover:text-primary font-medium text-sm px-3 py-2 rounded-md transition-colors hover:bg-blue-50"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* PPDB Button */}
          <div className="hidden lg:block">
            <a
              href="#ppdb"
              className="bg-primary text-white font-bold text-sm px-5 py-2 rounded-full hover:bg-blue-800 transition-colors flex items-center gap-1"
            >
              PPDB
              <RiArrowRightSLine size={18} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-primary"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <RiCloseLine size={24} /> : <RiMenuLine size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-gray-100 px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-gray-700 hover:text-primary font-medium border-b border-gray-50"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#ppdb"
            onClick={() => setOpen(false)}
            className="mt-3 block text-center bg-primary text-white font-bold px-5 py-2 rounded-full"
          >
            PPDB
          </a>
        </div>
      )}
    </nav>
  )
}
