import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-200">
      <nav 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        aria-label="Navigation principale"
      >
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="/" 
              className="flex items-center gap-3 group"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110 transform">
                <span className="text-white font-black text-xl">PB</span>
              </div>
              <div>
                <div className="text-xl font-black text-gray-900 group-hover:text-emerald-600 transition-colors">
                  Première Brique
                </div>
                <div className="text-xs text-gray-600 font-semibold">
                  Investir avec impact
                </div>
              </div>
            </a>
          </div>

          {/* Navigation desktop */}
          <div className="hidden md:flex md:items-center md:space-x-2">
            <a 
              href="#projets" 
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-bold transition-all hover:bg-emerald-50 rounded-lg"
            >
              Projets
            </a>
            <a 
              href="#comment" 
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-bold transition-all hover:bg-emerald-50 rounded-lg"
            >
              Comment ça marche
            </a>
            <a 
              href="#communaute" 
              className="px-4 py-2 text-gray-700 hover:text-emerald-600 font-bold transition-all hover:bg-emerald-50 rounded-lg"
            >
              Communauté
            </a>
            
            {/* Séparateur */}
            <div className="w-px h-6 bg-gray-300 mx-2"></div>
            
            {/* Boutons d'action */}
            <a
              href="#connexion"
              className="px-5 py-2.5 text-gray-700 font-bold hover:bg-gray-100 rounded-lg transition-all"
            >
              Connexion
            </a>
            <a
              href="#inscription"
              className="px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-black rounded-xl hover:from-emerald-700 hover:to-emerald-600 transition-all shadow-lg hover:shadow-xl hover:scale-105 transform"
            >
              Créer un compte
            </a>
          </div>

          {/* Burger menu mobile */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden inline-flex items-center justify-center p-2.5 rounded-xl text-gray-700 hover:text-emerald-600 hover:bg-emerald-50 transition-all"
            aria-controls="mobile-menu"
            aria-expanded={isOpen}
            aria-label="Menu principal"
          >
            <svg
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
              aria-hidden="true"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {isOpen && (
          <div 
            id="mobile-menu" 
            className="md:hidden py-6 space-y-3 border-t border-gray-200 animate-in slide-in-from-top duration-200"
          >
            <a
              href="#projets"
              className="block px-4 py-3 text-gray-900 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl font-bold transition-all"
              onClick={() => setIsOpen(false)}
            >
              🚀 Découvrir les projets
            </a>
            <a
              href="#comment"
              className="block px-4 py-3 text-gray-900 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl font-bold transition-all"
              onClick={() => setIsOpen(false)}
            >
              💡 Comment ça marche
            </a>
            <a
              href="#communaute"
              className="block px-4 py-3 text-gray-900 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl font-bold transition-all"
              onClick={() => setIsOpen(false)}
            >
              👥 Communauté
            </a>
            
            <div className="border-t border-gray-200 pt-3 mt-3 space-y-3">
              <a
                href="#connexion"
                className="block px-4 py-3 text-gray-900 bg-gray-100 text-center font-bold rounded-xl hover:bg-gray-200 transition-all"
                onClick={() => setIsOpen(false)}
              >
                Connexion
              </a>
              <a
                href="#inscription"
                className="block px-4 py-4 bg-gradient-to-r from-emerald-600 to-emerald-500 text-white text-center font-black rounded-xl hover:from-emerald-700 hover:to-emerald-600 transition-all shadow-lg"
                onClick={() => setIsOpen(false)}
              >
                Créer un compte gratuitement
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}