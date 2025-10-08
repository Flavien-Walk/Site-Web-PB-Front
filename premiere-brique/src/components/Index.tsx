import '../styles/index.css';

export default function Index() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Investir l'équivalent d'un café par mois pour bâtir demain
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl mb-10 text-white/90 leading-relaxed">
              Chaque euro compte. Soutenez des entrepreneurs locaux qui créent des emplois et font vivre votre région.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-all active:scale-95 shadow-lg focus-ring">
                Découvrir les projets
              </button>
              <button className="bg-white/10 backdrop-blur text-white border-2 border-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all active:scale-95 focus-ring">
                Proposer un projet
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Preuve Sociale */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                10 000+
              </div>
              <div className="text-lg text-gray-600">
                Membres engagés
              </div>
            </div>
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                2,3 M€
              </div>
              <div className="text-lg text-gray-600">
                Investis dans les projets
              </div>
            </div>
            <div className="text-center p-8 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                850
              </div>
              <div className="text-lg text-gray-600">
                Emplois créés
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coup de Cœur - Projets */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Nos coups de cœur
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Projet 1 */}
            <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-green-400 to-green-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">
                  BioFerme Lyon
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Agriculture urbaine en plein cœur de Lyon. Production locale de fruits et légumes bio accessibles à tous.
                </p>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all active:scale-95 focus-ring">
                  Voir la fiche
                </button>
              </div>
            </article>

            {/* Projet 2 */}
            <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">
                  TechRecycle
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Reconditionnement d'appareils électroniques. Donnons une seconde vie aux smartphones et ordinateurs.
                </p>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all active:scale-95 focus-ring">
                  Voir la fiche
                </button>
              </div>
            </article>

            {/* Projet 3 */}
            <article className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-orange-400 to-orange-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-3">
                  Éco-Mobilité
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  Flotte de vélos-cargo électriques en libre-service pour une livraison verte et responsable en ville.
                </p>
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-primary-dark transition-all active:scale-95 focus-ring">
                  Voir la fiche
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Comment ça marche */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Comment ça marche ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Étape 1 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                Publie ton projet
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Entrepreneurs, soumettez votre projet en quelques clics. Notre équipe vous accompagne pour maximiser vos chances.
              </p>
            </div>

            {/* Étape 2 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-secondary rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                Investis localement
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Citoyens, découvrez des projets près de chez vous et investissez à partir de 10€. Chaque geste compte.
              </p>
            </div>

            {/* Étape 3 */}
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-accent rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">
                Suis l'impact
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Recevez des nouvelles régulières, voyez l'impact concret de votre soutien et participez à la communauté.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-gray-400">
                © {new Date().getFullYear()} Première Brique. Tous droits réservés.
              </p>
            </div>
            <div className="flex gap-6">
              <a 
                href="#mentions" 
                className="text-gray-400 hover:text-white transition-colors focus-ring rounded"
              >
                Mentions légales
              </a>
              <a 
                href="#confidentialite" 
                className="text-gray-400 hover:text-white transition-colors focus-ring rounded"
              >
                Confidentialité
              </a>
              <a 
                href="#contact" 
                className="text-gray-400 hover:text-white transition-colors focus-ring rounded"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}