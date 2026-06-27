import {
  RiDoorOpenLine,
  RiFlaskLine,
  RiBookMarkedLine,
  RiComputerLine,
  RiFootballLine,
  RiRestaurantLine,
} from '@remixicon/react'

const facilities = [
  {
    Icon: RiDoorOpenLine,
    label: 'Ruang Kelas Nyaman',
    bg: 'bg-blue-50',
    color: 'text-blue-600',
  },
  {
    Icon: RiFlaskLine,
    label: 'Laboratorium IPA',
    bg: 'bg-green-50',
    color: 'text-green-600',
  },
  {
    Icon: RiBookMarkedLine,
    label: 'Perpustakaan',
    bg: 'bg-amber-50',
    color: 'text-amber-600',
  },
  {
    Icon: RiComputerLine,
    label: 'Ruang Komputer',
    bg: 'bg-indigo-50',
    color: 'text-indigo-600',
  },
  {
    Icon: RiFootballLine,
    label: 'Lapangan Olahraga',
    bg: 'bg-teal-50',
    color: 'text-teal-600',
  },
  {
    Icon: RiRestaurantLine,
    label: 'Kantin Sehat',
    bg: 'bg-rose-50',
    color: 'text-rose-600',
  },
]

// Pexels images more relevant to school facilities
const facilityImages = [
  {
    src: 'https://images.pexels.com/photos/8613310/pexels-photo-8613310.jpeg?auto=compress&cs=tinysrgb&w=500',
    alt: 'Ruang Kelas',
  },
  {
    src: 'https://images.pexels.com/photos/159775/library-la-trobe-study-students-159775.jpeg?auto=compress&cs=tinysrgb&w=500',
    alt: 'Perpustakaan',
  },
  {
    src: 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=500',
    alt: 'Kegiatan Bersama',
  },
]

export default function Facilities() {
  return (
    <section id="fasilitas" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-4 mb-3">
            <span className="h-0.5 w-12 bg-secondary" />
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Fasilitas Lengkap & Modern</h2>
            <span className="h-0.5 w-12 bg-secondary" />
          </div>
          <p className="text-gray-500 mt-2 text-sm">Sarana dan prasarana untuk mendukung proses belajar mengajar yang optimal</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 mb-10">
          {facilities.map((f, i) => {
            const Icon = f.Icon
            return (
              <div
                key={i}
                className="flex flex-col items-center text-center p-5 rounded-2xl bg-white shadow-sm hover:shadow-md border border-gray-100 hover:-translate-y-1 transform transition-all duration-300 group cursor-default"
              >
                <div className={`w-16 h-16 rounded-2xl ${f.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                  <Icon size={30} className={f.color} />
                </div>
                <p className="text-gray-700 font-semibold text-sm leading-snug">{f.label}</p>
              </div>
            )
          })}
        </div>

        {/* Facility images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {facilityImages.map((img, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-md h-52 group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = 'https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=500'
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
