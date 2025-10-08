import { useState } from 'react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <nav 
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" 
        aria-label="Navigation principale"
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="/" 
              className="text-xl sm:text-2xl font-bold text-primary hover:text-primary-dark transition-colors focus-ring rounded"
            >
              🧱 Première Brique
            </a>
          </div>

          {/* Navigation Desktop */}
          <div className="hidden md:flex md:items-center md:space-x-6">
            <a 
              href="#decouvrir" 
              className="text-gray-700 hover:text-primary font-medium transition-colors focus-ring rounded px-3 py-2"
            >
              Découvrir
            </a>
            <a 
              href="#communaute" 
              className="text-gray-700 hover:text-primary font-medium transition-colors focus-ring rounded px-3 py-2"
            >
              Communauté
            </a>
            <a 
              href="#profil" 
              className="text-gray-700 hover:text-primary font-medium transition-colors focus-ring rounded px-3 py-2"
            >
              Profil
            </a>
            <button 
              className="bg-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-all active:scale-95 focus-ring"
            >
              Proposer un projet
            </button>
          </div>

          {/* Bouton Menu Mobile */}
          <button
            onClick={toggleMobileMenu}
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors focus-ring"
            aria-controls="mobile-menu"
            aria-expanded={mobileMenuOpen}
            aria-label="Menu de navigation"
          >
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" 
                />
              ) : (
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M4 6h16M4 12h16M4 18h16" 
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu Mobile */}
        <div
          id="mobile-menu"
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-2 border-t border-gray-100">
            <a 
              href="#decouvrir" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-primary font-medium rounded-lg transition-colors focus-ring"
            >
              Découvrir
            </a>
            <a 
              href="#communaute" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-primary font-medium rounded-lg transition-colors focus-ring"
            >
              Communauté
            </a>
            <a 
              href="#profil" 
              className="block px-4 py-2.5 text-gray-700 hover:bg-gray-50 hover:text-primary font-medium rounded-lg transition-colors focus-ring"
            >
              Profil
            </a>
            <button 
              className="w-full mt-2 bg-primary text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-primary-dark transition-all active:scale-95 focus-ring"
            >
              Proposer un projet
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}