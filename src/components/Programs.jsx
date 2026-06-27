import {
  RiBookOpenLine,
  RiCommunityLine,
  RiPaletteLine,
  RiPlantLine,
} from '@remixicon/react'

const programs = [
  {
    Icon: RiBookOpenLine,
    color: 'bg-blue-500',
    // Pexels: children studying classroom
    image: 'https://images.pexels.com/photos/8613165/pexels-photo-8613165.jpeg?auto=compress&cs=tinysrgb&w=500',
    title: 'Akademik Unggul',
    desc: 'Pembelajaran berkualitas untuk mengembangkan potensi akademik siswa secara maksimal.',
  },
  {
    Icon: RiCommunityLine,
    color: 'bg-green-500',
    // Pexels: children praying together
    image: 'https://images.pexels.com/photos/8363186/pexels-photo-8363186.jpeg?auto=compress&cs=tinysrgb&w=500',
    title: 'Pembinaan Iman',
    desc: 'Pembinaan nilai-nilai Kristiani dalam kehidupan sehari-hari dan kegiatan rohani.',
  },
  {
    Icon: RiPaletteLine,
    color: 'bg-amber-500',
    // Pexels: children art crafts
    image: 'https://images.pexels.com/photos/8612991/pexels-photo-8612991.jpeg?auto=compress&cs=tinysrgb&w=500',
    title: 'Kreativitas & Talenta',
    desc: 'Mengembangkan potensi dan bakat siswa melalui berbagai kegiatan ekstrakurikuler.',
  },
  {
    Icon: RiPlantLine,
    color: 'bg-teal-500',
    // Pexels: children outdoor planting
    image: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=500',
    title: 'Peduli Lingkungan',
    desc: 'Menanamkan kepedulian terhadap sesama dan lingkungan melalui aksi nyata.',
  },
]

export default function Programs() {
  return (
    <section id="program" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-0.5 w-12 bg-secondary" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Program Unggulan</h2>
            <span className="h-0.5 w-12 bg-secondary" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, i) => {
            const Icon = p.Icon
            return (
              <div
                key={i}
                className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 transform bg-white"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=500'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  {/* Title overlay */}
                  <div className="absolute bottom-3 left-3">
                    <span className="text-white font-bold text-sm drop-shadow">{p.title}</span>
                  </div>
                </div>
                <div className="p-5 border-t-4 border-primary relative">
                  <div className={`w-11 h-11 ${p.color} rounded-xl flex items-center justify-center mb-3 -mt-9 shadow-lg border-2 border-white`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <h3 className="font-bold text-gray-800 mb-1">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
