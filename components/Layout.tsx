import React from 'react';
import { useStore } from '../store';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { currentPhase, mode } = useStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Simulateur Oral SVT</h1>
              <p className="text-sm text-gray-600 mt-1">CRMEF - Concours d'Accès</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-gray-700">
                Mode: <span className="text-indigo-600 font-semibold">{mode}</span>
              </span>
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
                <span className="text-lg font-bold text-indigo-600">👤</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <div className="flex items-center px-1 py-2">
              <span className={`text-sm font-medium ${currentPhase === 'dashboard' ? 'text-indigo-600' : 'text-gray-600'}`}>
                Accueil
              </span>
            </div>
            <div className="flex items-center px-1 py-2">
              <span className={`text-sm font-medium ${currentPhase === 'draw' ? 'text-indigo-600' : 'text-gray-600'}`}>
                Tirage
              </span>
            </div>
            <div className="flex items-center px-1 py-2">
              <span className={`text-sm font-medium ${currentPhase === 'presentation' ? 'text-indigo-600' : 'text-gray-600'}`}>
                Présentation
              </span>
            </div>
            <div className="flex items-center px-1 py-2">
              <span className={`text-sm font-medium ${currentPhase === 'interview' ? 'text-indigo-600' : 'text-gray-600'}`}>
                Entretien
              </span>
            </div>
            <div className="flex items-center px-1 py-2">
              <span className={`text-sm font-medium ${currentPhase === 'evaluation' ? 'text-indigo-600' : 'text-gray-600'}`}>
                Évaluation
              </span>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-gray-600">
            © 2024 Simulateur Oral Taalim. Tous droits réservés.
          </p>
        </div>
      </footer>
    </div>
  );
};
