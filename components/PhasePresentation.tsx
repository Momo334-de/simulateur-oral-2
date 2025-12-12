import React, { useState, useEffect } from 'react';
import { useStore } from '../store';
import { LessonPlan } from '../types';

export const PhasePresentation: React.FC = () => {
  const { setPhase, currentTopic, updateLessonPlan, lessonPlan } = useStore();
  const [timeRemaining, setTimeRemaining] = useState(20 * 60); // 20 minutes in seconds
  const [isPreparationPhase, setIsPreparationPhase] = useState(true);
  const [presentationTime, setPresentationTime] = useState(0);
  const [isPresentationActive, setIsPresentationActive] = useState(false);
  const [plan, setPlan] = useState(lessonPlan);

  useEffect(() => {
    if (!isPreparationPhase && isPresentationActive) {
      const interval = setInterval(() => {
        setPresentationTime((prev) => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }

    if (isPreparationPhase) {
      if (timeRemaining <= 0) {
        setIsPreparationPhase(false);
        setIsPresentationActive(true);
        return;
      }

      const interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isPreparationPhase, timeRemaining, isPresentationActive]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlanChange = (field: keyof LessonPlan, value: string) => {
    const updatedPlan = { ...plan, [field]: value };
    setPlan(updatedPlan);
    updateLessonPlan(updatedPlan);
  };

  const handleStartPresentation = () => {
    setIsPreparationPhase(false);
    setIsPresentationActive(true);
  };

  const handleEndPresentation = () => {
    setIsPresentationActive(false);
    updateLessonPlan(plan);
    setPhase('interview');
  };

  const handleSkipToInterview = () => {
    updateLessonPlan(plan);
    setPhase('interview');
  };

  if (isPreparationPhase) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Phase 2: Préparation</h2>
              {currentTopic && (
                <p className="text-gray-600 mt-2">Sujet: <span className="font-semibold text-indigo-600">{currentTopic.title}</span></p>
              )}
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-indigo-600">{formatTime(timeRemaining)}</div>
              <p className="text-sm text-gray-600">Temps restant</p>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
            <p className="text-indigo-900">
              Vous disposez de <strong>20 minutes</strong> pour préparer votre canevas pédagogique. Utilisez cet espace pour organiser votre présentation.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Objectifs pédagogiques:
              </label>
              <textarea
                value={plan.objectives}
                onChange={(e) => handlePlanChange('objectives', e.target.value)}
                className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Définissez les objectifs de votre leçon..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Prérequis:
              </label>
              <textarea
                value={plan.prerequisites}
                onChange={(e) => handlePlanChange('prerequisites', e.target.value)}
                className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Quels sont les prérequis pour les élèves..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Outils didactiques:
              </label>
              <textarea
                value={plan.didacticTools}
                onChange={(e) => handlePlanChange('didacticTools', e.target.value)}
                className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Ressources, matériel, tableaux, etc..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Plan de la leçon:
              </label>
              <textarea
                value={plan.plan}
                onChange={(e) => handlePlanChange('plan', e.target.value)}
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Structurez votre présentation (Introduction, Développement, Conclusion)..."
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8">
            <button
              onClick={handleStartPresentation}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Commencer la Présentation (15 min)
            </button>
            <button
              onClick={handleSkipToInterview}
              className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Passer directement à l'Entretien
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isPresentationActive) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Phase 3: Présentation</h2>
              {currentTopic && (
                <p className="text-gray-600 mt-2">Sujet: <span className="font-semibold text-indigo-600">{currentTopic.title}</span></p>
              )}
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold text-red-600">{formatTime(presentationTime)}</div>
              <p className="text-sm text-gray-600">Temps écoulé</p>
              <p className="text-xs text-gray-500 mt-1">Max: 15 minutes</p>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-900">
              <strong>En direct:</strong> Vous êtes en train de présenter votre leçon. Le jury vous écoute attentivement. Vous disposez de <strong>15 minutes maximum</strong>.
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-8 mb-6 min-h-96 flex flex-col items-center justify-center">
            <p className="text-gray-600 text-center mb-4">
              🎥 Zone de présentation<br/>
              <span className="text-sm">(En simulation réelle, le jury vous verrait ici)</span>
            </p>
            <div className="text-6xl mb-4">📊</div>
            <p className="text-gray-700 text-center max-w-2xl">
              Présentez votre leçon au jury comme vous l'aviez préparée. Couvrez les objectifs, prérequis, outils didactiques et le plan de votre leçon.
            </p>
          </div>

          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <p className="text-yellow-900 text-sm">
              💡 Conseil: Restez dans le temps imparti. Une présentation structurée et fluide est plus importante qu'une présentation longue.
            </p>
          </div>

          <button
            onClick={handleEndPresentation}
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Terminer la Présentation et Passer à l'Entretien
          </button>
        </div>
      </div>
    );
  }

  return null;
};
