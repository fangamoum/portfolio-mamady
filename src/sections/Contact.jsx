function Contact() {
  return (
    <section id="contact" className="relative w-full overflow-hidden bg-gradient-to-br from-blue-50/60 via-white to-blue-50/40 -pt-10">
      
      {/* Vague décorative en bas à droite */}
      <div className="absolute bottom-0 right-0 w-[280px] h-[200px] sm:w-[400px] sm:h-[260px] bg-blue-100/50 rounded-full blur-3xl pointer-events-none overflow-hidden"></div>
      <div className="absolute top-1/2 right-1/4 w-[200px] h-[200px] bg-blue-100/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative w-full px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

          {/* ===== CARTE CONTACT (2/3 de largeur) ===== */}
          <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl shadow-xl p-8 md:p-10">
            
            {/* Label */}
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-0.5 bg-primary"></span>
              <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                Restons en contact
              </span>
            </div>

            {/* Titre */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3">
              Une question ? <br />
              <span className="text-primary">Un projet ?</span>
            </h2>

            {/* Sous-titre */}
            <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              N'hésite pas à me contacter, je serai ravi d'échanger avec toi !
            </p>

            {/* 3 infos de contact */}
            <div className="flex flex-col gap-4 mb-8">

              {/* Email */}
              <a
                href="mailto:mamadyfangamou0@gmail.com"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                </div>
                <span className="text-sm md:text-base text-gray-700 group-hover:text-primary transition-colors">
                  mamadyfangamou0@gmail.com
                </span>
              </a>

              {/* Téléphone */}
              <a
                href="tel:+33751339711"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <span className="text-sm md:text-base text-gray-700 group-hover:text-primary transition-colors">
                  +33 7 51 33 97 11
                </span>
              </a>

              {/* Localisation */}
              <div className="flex items-center gap-4 w-fit">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <span className="text-sm md:text-base text-gray-700">
                  Arles, France
                </span>
              </div>

            </div>

            {/* Bouton Me contacter */}
            <a
              href="mailto:mamadyfangamou0@gmail.com"
              className="inline-flex items-center gap-2 bg-primary-dark text-white font-medium px-6 py-3 rounded-full hover:bg-primary transition-colors shadow-lg"
            >
              Me contacter
              <span>→</span>
            </a>

          </div>

          {/* ===== MESSAGE MANUSCRIT (1/3 de largeur) ===== */}
          <div className="hidden lg:flex flex-col items-center justify-center gap-4 text-center">
            <p
              className="text-primary text-2xl md:text-3xl leading-snug rotate-[-6deg]"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              Merci <br />
              pour votre <br />
              visite !
            </p>
            
            {/* Smiley */}
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="rotate-[-6deg]">
              <circle cx="12" cy="12" r="10"/>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
              <line x1="9" x2="9.01" y1="9" y2="9"/>
              <line x1="15" x2="15.01" y1="9" y2="9"/>
            </svg>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Contact