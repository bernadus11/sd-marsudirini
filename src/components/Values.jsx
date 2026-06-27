import {
  RiHeartFill,
  RiMentalHealthLine,
  RiShieldStarLine,
  RiHandHeartLine,
  RiHomeSmileLine,
} from '@remixicon/react'

const values = [
  {
    icon: RiHeartFill,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    title: 'Beriman',
    desc: 'Menanamkan iman dan nilai-nilai Kristiani dalam kehidupan sehari-hari.',
  },
  {
    icon: RiMentalHealthLine,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    title: 'Cerdas',
    desc: 'Mengembangkan potensi akademik siswa dan intelektual secara optimal.',
  },
  {
    icon: RiShieldStarLine,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    title: 'Berkarakter',
    desc: 'Membentuk karakter positif dan jiwa berkarakter dalam pergaulan.',
  },
  {
    icon: RiHandHeartLine,
    color: 'text-green-500',
    bg: 'bg-green-50',
    title: 'Peduli',
    desc: 'Menumbuhkan kepedulian terhadap sesama dan lingkungan.',
  },
  {
    icon: RiHomeSmileLine,
    color: 'text-primary',
    bg: 'bg-indigo-50',
    title: 'Lingkungan Nyaman',
    desc: 'Sebuah lingkungan yang aman, nyaman dan mendukung.',
  },
]

export default function Values() {
  return (
    <section className="py-20 bg-white" id="nilai">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-0.5 w-12 bg-secondary" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Nilai yang Kami Tanamkan</h2>
            <span className="h-0.5 w-12 bg-secondary" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {values.map((v, i) => {
            const Icon = v.icon
            return (
              <div
                key={i}
                className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transform transition-all duration-300 group"
              >
                <div className={`w-16 h-16 rounded-2xl ${v.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className={v.color} />
                </div>
                <h3 className="font-bold text-gray-800 mb-2 text-base">{v.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{v.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
