function Footer() {
  return (
    <footer className="relative w-full bg-white border-t border-gray-100">
      <div className="w-full px-6 md:px-12 lg:px-20 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

          {/* ===== Logo + Nom (gauche) ===== */}
          <div className="flex items-center gap-3">
            <div className="text-2xl font-extrabold leading-none flex items-baseline">
              <span className="bg-gradient-to-b from-blue-400 to-blue-600 bg-clip-text text-transparent">
                M
              </span>
              <span className="text-gray-900 -ml-1.5">F</span>
            </div>
            <div className="leading-tight">
              <p className="font-bold text-gray-900 text-xs md:text-sm">Mamady FANGAMOU</p>
              <p className="text-[10px] md:text-xs text-gray-500">Développeur Web & Logiciel</p>
            </div>
          </div>

          {/* ===== Copyright (centre) ===== */}
          <p className="text-[10px] md:text-xs text-gray-500 text-center order-3 md:order-2">
            © 2025 Mamady FANGAMOU. Tous droits réservés.
          </p>

          {/* ===== Icônes sociales + Retour en haut (droite) ===== */}
          <div className="flex items-center gap-4 order-2 md:order-3">

            {/* GitHub */}
            <a
              href="https://github.com/fangamoum"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/>
                <path d="M9 18c-4.51 2-5-2-7-2"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/mamady-fangamou/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect width="4" height="12" x="2" y="9"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>

            {/* Email */}
            <a
              href="mailto:mamadyfangamou0@gmail.com"
              aria-label="Email"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>

            {/* Séparateur */}
            <div className="w-px h-5 bg-gray-200 mx-1"></div>

            {/* Retour en haut */}
            <a
              href="#accueil"
              aria-label="Retour en haut"
              className="flex items-center gap-1.5 text-xs md:text-sm text-gray-500 hover:text-primary transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m18 15-6-6-6 6"/>
              </svg>
              <span className="hidden md:inline">Retour en haut</span>
            </a>

          </div>

        </div>
      </div>
    </footer>
  )
}

export default Footer