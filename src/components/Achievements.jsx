import {
  RiTrophyLine,
  RiMedalLine,
  RiStarSmileLine,
  RiAwardLine,
  RiCupLine,
} from '@remixicon/react'

const stats = [
  {
    Icon: RiTrophyLine,
    iconColor: 'text-secondary',
    bg: 'bg-yellow-400/20',
    value: '100+',
    label: 'Prestasi Akademik',
  },
  {
    Icon: RiMedalLine,
    iconColor: 'text-secondary',
    bg: 'bg-yellow-400/20',
    value: '50+',
    label: 'Prestasi Non-Akademik',
  },
  {
    Icon: RiStarSmileLine,
    iconColor: 'text-secondary',
    bg: 'bg-yellow-400/20',
    value: '10+',
    label: 'Tahun Akreditasi Unggul Meraih Prestasi',
  },
  {
    Icon: RiAwardLine,
    iconColor: 'text-secondary',
    bg: 'bg-yellow-400/20',
    value: 'Juara 1',
    label: 'Olimpiade Sains Tingkat Kota',
  },
  {
    Icon: RiCupLine,
    iconColor: 'text-secondary',
    bg: 'bg-yellow-400/20',
    value: 'Juara Umum',
    label: 'Lomba Sekolah Sehat Tingkat Kota',
  },
]

export default function Achievements() {
  return (
    <section id="prestasi" className="py-20 bg-gradient-to-br from-primary to-blue-800 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-16 -left-16 w-64 h-64 bg-white/5 rounded-full" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-white/5 rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-0.5 w-12 bg-secondary" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">Prestasi Membanggakan</h2>
            <span className="h-0.5 w-12 bg-secondary" />
          </div>
          <p className="text-blue-200 mt-2 text-sm">Berbagai pencapaian yang membanggakan seluruh keluarga SD Marsudirini 78</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {stats.map((s, i) => {
            const Icon = s.Icon
            return (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/10 backdrop-blur border border-white/20 hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 transform"
              >
                <div className={`w-16 h-16 rounded-2xl ${s.bg} flex items-center justify-center mb-4`}>
                  <Icon size={36} className={s.iconColor} />
                </div>
                <p className="text-white font-black text-2xl mb-1">{s.value}</p>
                <p className="text-blue-200 text-xs leading-relaxed">{s.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
