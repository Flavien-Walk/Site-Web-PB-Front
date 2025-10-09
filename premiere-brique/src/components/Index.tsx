import '../styles/index.css';
import Navbar from './Navbar';
import { useState, useEffect } from 'react';

export default function Index() {
  const [animatedStats, setAnimatedStats] = useState({ 
    members: 0, 
    invested: '0.0', 
    jobs: 0 
  });

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      
      setAnimatedStats({
        members: Math.floor(12847 * progress),
        invested: (3.2 * progress).toFixed(1),
        jobs: Math.floor(1247 * progress)
      });
      
      if (currentStep >= steps) clearInterval(timer);
    }, interval);
    
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main>
        {/* Hero Section avec image de fond */}
        <section className="relative overflow-hidden pt-20 pb-32 sm:pt-32 sm:pb-40">
          {/* Background image avec overlay */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=1600&h=900&fit=crop&q=80" 
              alt="Community collaboration"
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-white to-blue-50"></div>
          </div>

          {/* Floating badges - Social Proof */}
          <div className="absolute top-24 right-10 hidden lg:block z-10 animate-float">
            <div className="bg-white rounded-2xl shadow-xl p-4 border-2 border-emerald-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">247 personnes</div>
                  <div className="text-xs text-gray-600">investissent maintenant</div>
                </div>
              </div>
            </div>
          </div>

          <div className="absolute top-40 left-10 hidden lg:block z-10 animate-float-delayed">
            <div className="bg-white rounded-2xl shadow-xl p-4 border-2 border-blue-200">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                <div>
                  <div className="text-sm font-bold text-gray-900">89% de réussite</div>
                  <div className="text-xs text-gray-600">taux de financement</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-5xl mx-auto">
              {/* Badge au-dessus du titre */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-50 to-blue-50 border-2 border-emerald-200 rounded-full px-6 py-2 mb-8">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-semibold text-gray-900">
                  +2 847 projets financés depuis 2020
                </span>
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-blue-600 to-purple-600 leading-tight mb-8 tracking-tight">
                Transformez 10€ en Impact Réel
              </h1>
              
              <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                Le crowdfunding qui <span className="text-emerald-600">change vraiment</span> votre territoire
              </p>
              
              <p className="text-xl text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed">
                Rejoignez <span className="font-bold text-emerald-600">12 847 citoyens engagés</span> qui investissent dans des projets locaux vérifiés. 
                <span className="block mt-2 text-gray-600">Dès 10€, créez des emplois et de la valeur près de chez vous.</span>
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <a
                  href="#projets"
                  className="group w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-lg font-bold rounded-2xl hover:from-emerald-700 hover:to-emerald-600 transition-all shadow-2xl hover:shadow-emerald-500/50 hover:scale-105 transform"
                >
                  Voir les projets du moment
                  <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </a>
                <a
                  href="#guide"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-10 py-5 bg-white text-gray-900 text-lg font-bold rounded-2xl border-3 border-gray-300 hover:border-emerald-500 hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl"
                >
                  <svg className="mr-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z"/>
                  </svg>
                  Guide gratuit investisseur
                </a>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">Plateforme agréée AMF</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">100% projets vérifiés</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  <span className="font-semibold">Paiement sécurisé 3D Secure</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats animées - Social Proof fort */}
        <section className="relative py-20 bg-gradient-to-br from-gray-900 via-emerald-900 to-blue-900 overflow-hidden">
          {/* Particules décoratives */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-emerald-500 rounded-full filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-3">
                L'impact que nous créons <span className="text-emerald-400">ensemble</span>
              </h2>
              <p className="text-emerald-100 text-lg">En temps réel, chaque jour</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 transform">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-5xl sm:text-6xl font-black text-white mb-2">
                  {animatedStats.members.toLocaleString()}+
                </div>
                <div className="text-emerald-200 text-lg font-semibold">Citoyens investisseurs</div>
                <div className="text-emerald-300 text-sm mt-2">+340 ce mois-ci</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 transform">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  </div>
                </div>
                <div className="text-5xl sm:text-6xl font-black text-white mb-2">
                  {animatedStats.invested}M€
                </div>
                <div className="text-blue-200 text-lg font-semibold">Investis dans l'économie réelle</div>
                <div className="text-blue-300 text-sm mt-2">Rendement moyen : 6,2%/an</div>
              </div>

              <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all hover:scale-105 transform">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z" clipRule="evenodd"/><path d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z"/>
                    </svg>
                  </div>
                </div>
                <div className="text-5xl sm:text-6xl font-black text-white mb-2">
                  {animatedStats.jobs.toLocaleString()}
                </div>
                <div className="text-purple-200 text-lg font-semibold">Emplois créés ou sauvés</div>
                <div className="text-purple-300 text-sm mt-2">Dans votre région</div>
              </div>
            </div>
          </div>
        </section>

        {/* Projets avec vraies images et urgence */}
        <section id="projets" className="py-24 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-red-50 border-2 border-red-200 rounded-full px-5 py-2 mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-sm font-bold text-red-800">
                  ⚡ 3 projets se terminent dans moins de 48h
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mb-4">
                Projets <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600">en vedette</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Des entrepreneurs passionnés, des projets vérifiés, un impact mesurable
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Projet 1 - Ferme Urbaine */}
              <article className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-emerald-300 hover:-translate-y-2">
                {/* Image avec overlay */}
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=800&h=600&fit=crop&q=80"
                    alt="Ferme urbaine avec légumes bio"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Badges flottants */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-lg">
                      ✓ Vérifié
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-blue-500 text-white shadow-lg">
                      🏆 Incubé
                    </span>
                  </div>
                  {/* Urgence badge */}
                  <div className="absolute top-4 right-4">
                    <div className="bg-red-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse">
                      ⏰ 28h restantes
                    </div>
                  </div>
                  {/* Investisseurs */}
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-3 py-2 shadow-lg">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+142 investisseurs</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors">
                    La Ferme Urbaine Bio
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Production locale de fruits et légumes bio en permaculture. 
                    <span className="font-semibold text-emerald-600"> 5 emplois créés</span> et 
                    <span className="font-semibold text-blue-600"> 200 familles</span> alimentées.
                  </p>

                  {/* Progress bar stylée */}
                  <div className="mb-5">
                    <div className="flex justify-between text-sm font-bold text-gray-900 mb-3">
                      <span className="text-emerald-600">72% financé</span>
                      <span>18 500€ / 25 000€</span>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full shadow-lg"
                        style={{ width: '72%' }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-600">
                      <span>📈 +12% cette semaine</span>
                      <span className="font-semibold text-emerald-600">Il reste 7 000€</span>
                    </div>
                  </div>

                  {/* ROI et CTA */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-center">
                      <div className="text-xs text-gray-600 mb-1">Rendement estimé</div>
                      <div className="text-lg font-black text-emerald-600">7,5%</div>
                    </div>
                    <a 
                      href="#" 
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-bold rounded-xl hover:from-emerald-700 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl text-center"
                    >
                      Investir dès 10€
                    </a>
                  </div>
                </div>
              </article>

              {/* Projet 2 - TechRepair */}
              <article className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-blue-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop&q=80"
                    alt="Atelier de réparation électronique"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-lg">
                      ✓ Vérifié
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-orange-500 text-white shadow-lg">
                      🌱 Eco-responsable
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-3 py-2 shadow-lg">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-red-400 to-red-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-white"></div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+89 investisseurs</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    TechRepair - Atelier Vert
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Réparation d'électronique accessible. 
                    <span className="font-semibold text-orange-600"> -2 tonnes de déchets/an</span> et 
                    <span className="font-semibold text-blue-600"> formation aux métiers durables</span>.
                  </p>

                  <div className="mb-5">
                    <div className="flex justify-between text-sm font-bold text-gray-900 mb-3">
                      <span className="text-blue-600">45% financé</span>
                      <span>9 000€ / 20 000€</span>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-500 to-blue-400 rounded-full shadow-lg"
                        style={{ width: '45%' }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-600">
                      <span>📈 Momentum fort</span>
                      <span className="font-semibold text-blue-600">11 000€ à collecter</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="text-center">
                      <div className="text-xs text-gray-600 mb-1">Rendement estimé</div>
                      <div className="text-lg font-black text-blue-600">6,8%</div>
                    </div>
                    <a 
                      href="#" 
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-bold rounded-xl hover:from-blue-700 hover:to-blue-600 transition-all shadow-lg hover:shadow-xl text-center"
                    >
                      Investir dès 10€
                    </a>
                  </div>
                </div>
              </article>

              {/* Projet 3 - Librairie */}
              <article className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-gray-100 hover:border-purple-300 hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=600&fit=crop&q=80"
                    alt="Librairie indépendante chaleureuse"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-500 text-white shadow-lg">
                      ✓ Vérifié
                    </span>
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold bg-purple-500 text-white shadow-lg">
                      ❤️ Impact Social
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                      🔥 Quasi-financé !
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2 bg-white/95 backdrop-blur rounded-full px-3 py-2 shadow-lg">
                      <div className="flex -space-x-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 border-2 border-white"></div>
                      </div>
                      <span className="text-xs font-bold text-gray-900">+203 investisseurs</span>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                    Librairie du Quartier
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    Lieu culturel indépendant au cœur du quartier. 
                    <span className="font-semibold text-purple-600"> Événements mensuels</span>, 
                    <span className="font-semibold text-pink-600"> rencontres d'auteurs</span>.
                  </p>

                  <div className="mb-5">
                    <div className="flex justify-between text-sm font-bold text-gray-900 mb-3">
                      <span className="text-purple-600">88% financé</span>
                      <span>13 200€ / 15 000€</span>
                    </div>
                    <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div 
                        className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 to-purple-400 rounded-full shadow-lg"
                        style={{ width: '88%' }}
                      >
                        <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
                      </div>
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-gray-600">
                      <span>🚀 Presque là !</span>
                      <span className="font-semibold text-purple-600">Plus que 1 800€</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div className="text-center">
                      <div className="text-xs text-gray-600 mb-1">Rendement estimé</div>
                      <div className="text-lg font-black text-purple-600">5,5%</div>
                    </div>
                    <a 
                      href="#" 
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white font-bold rounded-xl hover:from-purple-700 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl text-center"
                    >
                      Investir dès 10€
                    </a>
                  </div>
                </div>
              </article>
            </div>

            {/* CTA pour voir plus */}
            <div className="text-center mt-12">
              <a 
                href="#tous-projets" 
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
              >
                Voir les 47 projets actifs
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section id="communaute" className="relative py-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&h=900&fit=crop&q=80"
              alt="Community working together"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/95 via-blue-900/95 to-purple-900/95"></div>
          </div>

          <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur border-2 border-white/40 rounded-full px-6 py-3 mb-8">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400"></span>
              </span>
              <span className="text-sm font-bold text-white">
                🎉 Offre de lancement : 0€ de frais sur vos 3 premiers investissements
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
              Prêt à transformer <span className="text-emerald-400">10€ en impact</span> ?
            </h2>
            
            <p className="text-xl sm:text-2xl text-emerald-100 mb-4 font-semibold">
              Rejoignez 12 847 citoyens qui changent leur territoire
            </p>
            
            <p className="text-lg text-white/90 mb-12 max-w-2xl mx-auto">
              Créez votre compte en 2 minutes et commencez à investir dans des projets qui ont du sens. Sans frais, sans engagement.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <a
                href="#inscription"
                className="group w-full sm:w-auto inline-flex items-center justify-center px-12 py-6 bg-white text-gray-900 text-xl font-black rounded-2xl hover:bg-emerald-50 transition-all shadow-2xl hover:shadow-3xl hover:scale-110 transform"
              >
                Commencer maintenant
                <svg className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a
                href="#demo"
                className="w-full sm:w-auto inline-flex items-center justify-center px-12 py-6 bg-transparent text-white text-xl font-black rounded-2xl border-3 border-white hover:bg-white/10 transition-all backdrop-blur"
              >
                <svg className="mr-3 w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"/>
                </svg>
                Voir la démo
              </a>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-8 text-white/90 text-sm">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="font-semibold">Sans frais d'inscription</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="font-semibold">Sans engagement</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="font-semibold">Retirez quand vous voulez</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer moderne */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-xl">PB</span>
              </div>
              <div className="text-xl font-black text-white">Première Brique</div>
            </div>
            <p className="text-sm text-gray-400 mb-8">
              La plateforme de crowdfunding qui transforme votre territoire
            </p>
            
            <div className="border-t border-gray-700 pt-8 text-sm text-gray-400">
              © {new Date().getFullYear()} Première Brique. Tous droits réservés.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}