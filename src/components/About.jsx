import {
  RiUserStarLine,
  RiLightbulbFlashLine,
  RiShieldCheckLine,
  RiMedalLine,
  RiArrowRightLine,
} from '@remixicon/react'

const features = [
  { icon: RiUserStarLine, label: 'Guru Profesional' },
  { icon: RiLightbulbFlashLine, label: 'Pembelajaran Aktif & Kreatif' },
  { icon: RiShieldCheckLine, label: 'Lingkungan Aman' },
  { icon: RiMedalLine, label: 'Fokus pada Karakter' },
]

export default function About() {
  return (
    <section id="tentang" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left — Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="./assets/2.jpg"
                alt="Gedung SD Marsudirini 78 Salatiga"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-3xl" />
            </div>
            {/* Accent box */}
            <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-secondary/20 rounded-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-3xl -z-10" />
            {/* Cross badge */}
            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur rounded-xl p-3 shadow-lg">
              <svg className="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11 2h2v8h8v2h-8v8h-2v-8H3v-2h8V2z"/>
              </svg>
            </div>
          </div>

          {/* Right — Content */}
          <div>
            <p className="text-secondary font-semibold uppercase tracking-widest text-sm mb-2">Tentang Kami</p>
            <h2 className="text-3xl md:text-4xl font-black text-gray-800 leading-tight mb-5">
              Pendidikan Berkualitas<br />
              <span className="text-primary">Berlandaskan Kasih</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              SD Marsudirini 78 Salatiga merupakan sekolah dasar yang berada di bawah naungan Yayasan Marsudirini, hadir dengan semangat pendidikan yang menanamkan nilai-nilai Kristiani, akademis berkualitas, dan pembentukan karakter sejak dini.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((f, i) => {
                const Icon = f.icon
                return (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 shadow-sm">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Icon size={20} className="text-primary" />
                    </div>
                    <span className="text-gray-700 text-sm font-medium leading-snug">{f.label}</span>
                  </div>
                )
              })}
            </div>

            <a
              href="#program"
              className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
            >
              Selengkapnya
              <RiArrowRightLine size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
