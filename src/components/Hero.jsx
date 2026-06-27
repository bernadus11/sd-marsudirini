import { RiArrowRightLine, RiPlayCircleFill } from '@remixicon/react'

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-100"
    >
      {/* Background decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-bl-[120px] -z-0" />
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl" />
      <div className="absolute top-20 right-20 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1">
            <p className="text-secondary font-semibold text-lg mb-2 italic">Selamat Datang di</p>
            <h1 className="text-5xl md:text-6xl font-black text-primary leading-tight uppercase mb-4">
              SD Marsudirini 78<br />Salatiga
            </h1>
            <p className="text-secondary font-bold text-lg tracking-widest uppercase mb-4">
              BERIMAN, CERDAS, BERKARAKTER, PEDULI
            </p>
            <p className="text-gray-600 text-base leading-relaxed mb-8 max-w-lg">
              Kami hadir untuk membentuk generasi yang beriman, berdiri, bersemangat dan siap menghadapi masa depan dengan hati yang peduli.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#tentang"
                className="inline-flex items-center gap-2 bg-primary text-white font-bold px-8 py-3 rounded-full hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
              >
                Kenali Kami
                <RiArrowRightLine size={18} />
              </a>
              <a
                href="#program"
                className="flex items-center gap-3 text-primary font-bold px-6 py-3 rounded-full border-2 border-primary hover:bg-primary hover:text-white transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-primary group-hover:bg-white flex items-center justify-center transition-colors">
                  <RiPlayCircleFill size={20} className="text-white group-hover:text-primary transition-colors" />
                </div>
                Tonton Video
              </a>
            </div>
          </div>

          {/* Right — school image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="./assets/1.jpg"
                alt="Siswa SD Marsudirini 78 Salatiga"
                className="w-full h-[420px] object-cover"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
              {/* Badge */}
              <div className="absolute top-4 right-4 bg-white rounded-2xl px-4 py-2 shadow-lg">
                <p className="text-primary font-black text-sm">SD MARSUDIRINI 78</p>
                <p className="text-secondary font-bold text-xs text-center">SALATIGA</p>
              </div>
            </div>
            {/* Floating stats */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl border border-gray-100">
              <p className="text-3xl font-black text-primary">100+</p>
              <p className="text-gray-500 text-xs font-medium">Prestasi Akademik</p>
            </div>
            <div className="absolute -top-4 -right-4 bg-secondary rounded-2xl p-4 shadow-xl">
              <p className="text-3xl font-black text-white">50+</p>
              <p className="text-white text-xs font-medium">Tahun Berdiri</p>
            </div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0V60Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
