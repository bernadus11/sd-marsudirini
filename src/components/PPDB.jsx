import { RiArrowRightLine, RiStarFill, RiCalendarEventLine, RiUserAddLine } from '@remixicon/react'

export default function PPDB() {
  return (
    <section id="ppdb" className="py-20 bg-primary relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-blue-700/40 rounded-full -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-blue-800/40 rounded-full translate-y-1/3 -translate-x-1/4" />
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-secondary text-white font-bold px-4 py-1.5 rounded-full text-sm mb-5 uppercase tracking-widest">
              <RiCalendarEventLine size={16} />
              Pendaftaran Terbuka
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              PPDB<br />
              <span className="text-secondary">Tahun Ajaran 2025/2026</span>
            </h2>
            <p className="text-blue-200 leading-relaxed mb-8">
              Bergabunglah bersama kami dan wujudkan impian masa depan melalui pendidikan yang dilandasi iman, kasih, dan ilmu pengetahuan di SD Marsudirini 78 Salatiga.
            </p>

            {/* Info list */}
            <ul className="space-y-3 mb-8">
              {[
                'Pendaftaran online & offline tersedia',
                'Seleksi berkas dan wawancara',
                'Kuota terbatas — daftar sekarang!',
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-blue-100 text-sm">
                  <div className="w-5 h-5 rounded-full bg-secondary/30 flex items-center justify-center flex-shrink-0">
                    <RiStarFill size={12} className="text-secondary" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href="#kontak"
              className="inline-flex items-center gap-2 bg-secondary text-white font-bold px-8 py-3 rounded-full hover:bg-yellow-500 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
            >
              <RiUserAddLine size={18} />
              Daftar Sekarang
              <RiArrowRightLine size={18} />
            </a>
          </div>

          {/* Right — image + floating badge */}
          <div className="relative flex justify-center">
            <div className="relative w-80">
              <img
                src="https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Siswa SD Marsudirini"
                className="w-full rounded-3xl shadow-2xl"
                onError={(e) => {
                  e.target.src = 'https://images.pexels.com/photos/8471939/pexels-photo-8471939.jpeg?auto=compress&cs=tinysrgb&w=500'
                }}
              />
              {/* Floating card */}
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl p-4 shadow-xl text-center max-w-[130px]">
                <p className="text-primary font-black text-xs leading-tight">Ayo Sekolah di</p>
                <p className="text-primary font-black text-xs leading-tight">SD Marsudirini</p>
                <p className="text-secondary font-bold text-xs">78 Salatiga!</p>
              </div>
              {/* Star decoration */}
              <div className="absolute -bottom-4 -left-4 bg-secondary rounded-xl p-3 shadow-lg">
                <RiStarFill size={24} className="text-white" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
