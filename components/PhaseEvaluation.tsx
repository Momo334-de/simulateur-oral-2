import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { EvaluationReport } from '../types';

export const PhaseEvaluation: React.FC = () => {
  const { setPhase, resetSimulation, evaluation, setEvaluation } = useStore();
  const [isGenerating, setIsGenerating] = useState(!evaluation);

  useEffect(() => {
    if (!evaluation && isGenerating) {
      // Simulate evaluation generation
      const timer = setTimeout(() => {
        const mockEvaluation: EvaluationReport = {
          presentation: {
            contextualization: {
              category: 'Contextualisation',
              score: 3.5,
              feedback: 'Bonne intégration du sujet dans le curriculum. Liens avec les notions antérieures bien établis.'
            },
            scientificAccuracy: {
              category: 'Exactitude Scientifique',
              score: 3.75,
              feedback: 'Concepts scientifiques correctement énoncés. Quelques imprécisions mineures à corriger.'
            },
            didacticApproach: {
              category: 'Approche Didactique',
              score: 3.25,
              feedback: 'Bonne structure pédagogique. Activités intéressantes proposées mais manque de variété.'
            },
            timeManagement: {
              category: 'Gestion du Temps',
              score: 3.5,
              feedback: 'Respect du temps imparti. Bonne fluidité sans précipitation.'
            }
          },
          softSkills: {
            communication: {
              category: 'Communication & Écoute',
              score: 3.75,
              feedback: 'Expression claire et structurée. Bonne écoute des questions du jury.'
            },
            language: {
              category: 'Qualité de la Langue (FR)',
              score: 3.5,
              feedback: 'Français correct. Vocabulaire scientifique approprié. Quelques petites erreurs.'
            },
            posture: {
              category: 'Posture Professionnelle',
              score: 3.6,
              feedback: 'Comportement professionnel. Bonne présence et assurance face au jury.'
            },
            interaction: {
              category: 'Interaction avec Jury',
              score: 3.4,
              feedback: 'Échanges constructifs. Ouverture aux questions mais réponses parfois trop courtes.'
            }
          },
          finalScore: 14.9,
          generalComment: 'Performance satisfaisante. Vous avez montré une bonne maîtrise du sujet et une approche pédagogique cohérente. Pour améliorer: approfondissez les concepts critiques, variez les stratégies didactiques, et développez vos réponses lors des entretiens. Continuez dans cette direction !'
        };

        setEvaluation(mockEvaluation);
        setIsGenerating(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [evaluation, isGenerating, setEvaluation]);

  const handleRetry = () => {
    resetSimulation();
    setPhase('dashboard');
  };

  if (isGenerating) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Génération du Rapport d'Évaluation</h2>

          <div className="flex justify-center mb-8">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 bg-indigo-100 rounded-full animate-spin" style={{ animation: 'spin 3s linear infinite' }} />
              <div className="absolute inset-1 bg-white rounded-full flex items-center justify-center">
                <span className="text-4xl">⚙️</span>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-700 text-lg mb-4">
            Analyse en cours...
          </p>
          <p className="text-center text-gray-600">
            Le jury évalue votre performance selon les critères officiels du concours.
          </p>

          <style>{`
            @keyframes spin {
              to { transform: rotate(360deg); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  if (!evaluation) return null;

  const presentationItems = Object.values(evaluation.presentation);
  const softSkillsItems = Object.values(evaluation.softSkills);
  const allItems = [...presentationItems, ...softSkillsItems];
  const avgScore = allItems.reduce((sum, item) => sum + item.score, 0) / allItems.length;

  const getScoreColor = (score: number) => {
    if (score >= 3.5) return 'text-green-600 bg-green-50';
    if (score >= 3) return 'text-blue-600 bg-blue-50';
    if (score >= 2.5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Phase 5: Rapport d'Évaluation</h2>

        <div className={`rounded-lg p-6 mb-8 ${evaluation.finalScore >= 14 ? 'bg-green-50 border-2 border-green-400' : evaluation.finalScore >= 12 ? 'bg-blue-50 border-2 border-blue-400' : 'bg-yellow-50 border-2 border-yellow-400'}`}>
          <div className="text-center">
            <p className="text-gray-700 text-sm mb-2">Note Finale</p>
            <p className={`text-6xl font-bold mb-2 ${evaluation.finalScore >= 14 ? 'text-green-600' : evaluation.finalScore >= 12 ? 'text-blue-600' : 'text-yellow-600'}`}>
              {evaluation.finalScore.toFixed(1)} / 20
            </p>
            <div className="w-full bg-gray-300 rounded-full h-3 mb-4">
              <div
                className={`h-3 rounded-full transition-all duration-1000 ${evaluation.finalScore >= 14 ? 'bg-green-500' : evaluation.finalScore >= 12 ? 'bg-blue-500' : 'bg-yellow-500'}`}
                style={{ width: `${(evaluation.finalScore / 20) * 100}%` }}
              />
            </div>
            <p className={`font-semibold ${evaluation.finalScore >= 14 ? 'text-green-700' : evaluation.finalScore >= 12 ? 'text-blue-700' : 'text-yellow-700'}`}>
              {evaluation.finalScore >= 16 ? '🌟 Excellent' : evaluation.finalScore >= 14 ? '✅ Très Bien' : evaluation.finalScore >= 12 ? '👍 Bien' : '📈 À Améliorer'}
            </p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-8">
          <h3 className="font-bold text-gray-900 mb-3">Commentaire Général:</h3>
          <p className="text-gray-700 leading-relaxed">
            {evaluation.generalComment}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">📚 Évaluation de la Présentation</h3>
            <div className="space-y-3">
              {presentationItems.map((item, idx) => (
                <div key={idx} className={`rounded-lg p-4 ${getScoreColor(item.score)}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{item.category}</h4>
                    <span className="text-2xl font-bold">{item.score}/4</span>
                  </div>
                  <p className="text-sm">{item.feedback}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">💬 Compétences Transversales</h3>
            <div className="space-y-3">
              {softSkillsItems.map((item, idx) => (
                <div key={idx} className={`rounded-lg p-4 ${getScoreColor(item.score)}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{item.category}</h4>
                    <span className="text-2xl font-bold">{item.score}/4</span>
                  </div>
                  <p className="text-sm">{item.feedback}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
          <h4 className="font-bold text-indigo-900 mb-2">📊 Analyse Détaillée:</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-indigo-700">Moyenne Présentation</p>
              <p className="text-2xl font-bold text-indigo-600">
                {(presentationItems.reduce((sum, item) => sum + item.score, 0) / presentationItems.length).toFixed(2)}/4
              </p>
            </div>
            <div>
              <p className="text-sm text-indigo-700">Moyenne Compétences</p>
              <p className="text-2xl font-bold text-indigo-600">
                {(softSkillsItems.reduce((sum, item) => sum + item.score, 0) / softSkillsItems.length).toFixed(2)}/4
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleRetry}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Nouvelle Simulation
          </button>
          <button
            onClick={() => window.print()}
            className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Imprimer le Rapport
          </button>
        </div>
      </div>
    </div>
  );
};
