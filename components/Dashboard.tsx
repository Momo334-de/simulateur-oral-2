import React from 'react';
import { useStore } from '../store';
import { AppMode } from '../types';

export const Dashboard: React.FC = () => {
  const { setPhase, setMode, mode } = useStore();

  const handleStartSimulation = (selectedMode: AppMode) => {
    setMode(selectedMode);
    setPhase('draw');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Bienvenue</h2>
          <p className="text-lg text-gray-700">
            Simulateur d'épreuve orale pour le concours d'accès aux CRMEF
          </p>
          <p className="text-gray-600 mt-2">Spécialité: Sciences de la Vie et de la Terre (SVT)</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-indigo-400 cursor-pointer transition"
               onClick={() => handleStartSimulation(AppMode.STRICT)}>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Mode Strict</h3>
            <p className="text-gray-700 mb-4">
              Simulation réaliste sans assistance. Vous êtes évalué comme dans le concours réel.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Jury virtuel exigeant</li>
              <li>✓ Aucune aide fournie</li>
              <li>✓ Évaluation rigoureuse</li>
              <li>✓ Rapport détaillé</li>
            </ul>
            <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 font-medium">
              Commencer
            </button>
          </div>

          <div className="border-2 border-gray-200 rounded-lg p-6 hover:border-green-400 cursor-pointer transition"
               onClick={() => handleStartSimulation(AppMode.COACH)}>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Mode Coach</h3>
            <p className="text-gray-700 mb-4">
              Simulation avec conseils et rétroactions. Idéal pour l'apprentissage et l'amélioration.
            </p>
            <ul className="text-sm text-gray-600 space-y-2">
              <li>✓ Jury bienveillant</li>
              <li>✓ Conseils fournis</li>
              <li>✓ Feedback constructif</li>
              <li>✓ Rapport détaillé</li>
            </ul>
            <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-medium">
              Commencer
            </button>
          </div>
        </div>
      </div>

      <div className="bg-indigo-50 rounded-lg p-6 border border-indigo-200">
        <h3 className="font-bold text-indigo-900 mb-3">📋 Déroulement de la simulation:</h3>
        <ol className="list-decimal list-inside space-y-2 text-indigo-800">
          <li><strong>Tirage du sujet</strong> - Un sujet aléatoire vous est proposé</li>
          <li><strong>Préparation</strong> - Rédigez votre canevas en 20 minutes</li>
          <li><strong>Présentation</strong> - Exposé de 15 minutes devant le jury</li>
          <li><strong>Entretien</strong> - Phase d'échanges avec le jury (30 minutes)</li>
          <li><strong>Évaluation</strong> - Rapport détaillé de votre performance</li>
        </ol>
      </div>

      <div className="bg-yellow-50 rounded-lg p-6 border border-yellow-200">
        <h3 className="font-bold text-yellow-900 mb-2">⚠️ Important:</h3>
        <p className="text-yellow-800 text-sm">
          Cette simulation utilise l'intelligence artificielle (Gemini) comme jury virtuel. Les évaluations sont basées sur les critères officiels du concours d'accès aux CRMEF.
        </p>
      </div>
    </div>
  );
};
