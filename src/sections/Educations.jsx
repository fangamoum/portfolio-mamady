function Education() {
  const steps = [
    {
      period: '2025 — 2026',
      status: 'En cours',
      title: 'BUT Informatique',
      subtitle: "Parcours Réalisation d'applications : conception, développement, validation",
      school: "IUT d'Arles — Aix-Marseille Université",
      current: true,
    },
    {
      period: '2023 — 2025',
      status: null,
      title: 'Ingénierie des Systèmes Informatiques',
      subtitle: "Formation en ingénierie informatique et systèmes d'information",
      school: 'École Supérieure de Management Informatique et Télécommunication (SUMPTI), Meknès',
      current: false,
    },
    {
      period: '2021 — 2023',
      status: null,
      title: 'Génie Informatique',
      subtitle: 'Formation en génie informatique et technologies du numérique',
      school: 'Institut Supérieur de Technologie de Mamou, Conakry',
      current: false,
    },
    {
      period: '2020 — 2021',
      status: null,
      title: 'Baccalauréat unique SEMYG 2',
      subtitle: 'Série Sciences Expérimentales',
      school: 'Conakry',
      current: false,
    },
  ]

  return (
    <section id="parcours" className="relative w-full px-6 md:px-12 lg:px-20 -pt-10 pb-20 bg-white">
      <div className="max-w-6xl mx-auto">

        {/* ===== EN-TÊTE ===== */}
        <div className="flex flex-col gap-3 mb-12">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-primary"></span>
            <span className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
              Mon parcours
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900">
            Études & Formations
          </h2>
        </div>

        {/* ===== GRILLE 2x2 ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative bg-white border rounded-2xl p-5 hover:shadow-lg transition-all duration-300 ${
                step.current ? 'border-blue-200 bg-blue-50/30' : 'border-gray-100 hover:border-blue-100'
              }`}
            >
              {/* Badge "En cours" en haut à droite */}
              {step.status && (
                <div className="absolute -top-2 -right-2 flex items-center gap-1.5 bg-primary text-white text-[10px] font-semibold px-3 py-1.5 rounded-full shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  {step.status}
                </div>
              )}

              {/* Période */}
              <span className={`text-xs font-semibold ${step.current ? 'text-primary' : 'text-blue-500'}`}>
                {step.period}
              </span>

              {/* Titre du diplôme */}
              <h3 className="text-base md:text-lg font-bold text-gray-900 leading-tight mt-1.5 mb-1">
                {step.title}
              </h3>

              {/* Sous-titre */}
              <p className="text-[11px] md:text-xs text-gray-500 italic leading-relaxed mb-2">
                {step.subtitle}
              </p>

              {/* Établissement */}
              <p className="text-xs md:text-sm text-gray-700 leading-relaxed">
                {step.school}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Education