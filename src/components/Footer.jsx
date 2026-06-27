import {
  RiFacebookFill,
  RiInstagramLine,
  RiYoutubeFill,
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
  RiTimeLine,
  RiArrowRightSLine,
} from '@remixicon/react'

const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Tentang Kami', href: '#tentang' },
  { label: 'Program', href: '#program' },
  { label: 'Prestasi', href: '#prestasi' },
  { label: 'Fasilitas', href: '#fasilitas' },
  { label: 'Kontak', href: '#kontak' },
]

const programs = [
  'Akademik',
  'Pembinaan Iman',
  'Ekstrakurikuler',
  'Kegiatan Sekolah',
  'Kegiatan Wali Murid',
]

export default function Footer() {
  return (
    <footer id="kontak" className="bg-gray-900 text-gray-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="./assets/logo-sd.png"
                alt="Logo SD Marsudirini 78 Salatiga"
                className="w-12 h-12 object-contain flex-shrink-0"
              />
              <div>
                <p className="text-white font-extrabold text-sm uppercase">SD Marsudirini 78</p>
                <p className="text-secondary font-semibold text-xs uppercase tracking-widest">Salatiga</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Sekolah Dasar Katolik di bawah naungan Yayasan Marsudirini yang berkomitmen membentuk generasi beriman, cerdas, berkarakter, dan peduli.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center hover:bg-blue-500 transition-colors">
                <RiFacebookFill size={16} className="text-white" />
              </a>
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center hover:opacity-80 transition-opacity">
                <RiInstagramLine size={16} className="text-white" />
              </a>
              <a href="#" aria-label="YouTube" className="w-9 h-9 rounded-full bg-red-600 flex items-center justify-center hover:bg-red-500 transition-colors">
                <RiYoutubeFill size={16} className="text-white" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 border-b border-gray-700 pb-2">Navigasi</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex items-center gap-1 text-gray-400 hover:text-secondary transition-colors text-sm group">
                    <RiArrowRightSLine size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-secondary" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Program */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 border-b border-gray-700 pb-2">Program</h4>
            <ul className="space-y-2">
              {programs.map((p) => (
                <li key={p}>
                  <a href="#program" className="flex items-center gap-1 text-gray-400 hover:text-secondary transition-colors text-sm group">
                    <RiArrowRightSLine size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-secondary" />
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-base mb-5 border-b border-gray-700 pb-2">Informasi</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <RiMapPinLine size={16} className="text-secondary" />
                </div>
                <span className="text-gray-400 text-sm">Jl. Margosari No.1, Kelurahan Salatiga, Kecamatan Sidorejo, Kota Salatiga</span>
              </li>
              <li className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg bg-primary/40 flex items-center justify-center flex-shrink-0">
                  <RiPhoneLine size={16} className="text-secondary" />
                </div>
                <span className="text-gray-400 text-sm">(0298) 321099</span>
              </li>
              <li className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg bg-primary/40 flex items-center justify-center flex-shrink-0">
                  <RiMailLine size={16} className="text-secondary" />
                </div>
                <span className="text-gray-400 text-sm">sdfxmarsudirini78@gmail.com</span>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-8 h-8 rounded-lg bg-primary/40 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <RiTimeLine size={16} className="text-secondary" />
                </div>
                <div className="text-gray-400 text-sm">
                  <p>Senin – Jumat</p>
                  <p>07:00 – 14:00 WIB</p>
                </div>
              </li>
            </ul>

            {/* PPDB Box */}
            <div className="mt-6 bg-primary/30 rounded-xl p-4 border border-primary/50">
              <p className="text-white font-bold text-sm mb-1">PPDB</p>
              <p className="text-blue-300 text-xs mb-3">Informasi Pendaftaran Tahun Ajaran 2025/2026</p>
              <a href="#ppdb" className="inline-flex items-center gap-1.5 bg-secondary text-white font-bold text-xs px-4 py-2 rounded-full hover:bg-yellow-500 transition-colors">
                Info PPDB
                <RiArrowRightSLine size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © 2026 SD Marsudirini 78 Salatiga. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-secondary text-sm transition-colors">Kebijakan Privasi</a>
            <a href="#" className="text-gray-500 hover:text-secondary text-sm transition-colors">Syarat & Ketentuan</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
