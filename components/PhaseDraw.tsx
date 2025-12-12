import React, { useState } from 'react';
import { useStore } from '../store';
import { SVT_TOPICS } from '../constants';
import { Topic } from '../types';

export const PhaseDraw: React.FC = () => {
  const { setPhase, setTopic, currentTopic } = useStore();
  const [selectedLevel, setSelectedLevel] = useState<'1AC' | '2AC' | '3AC' | null>(null);
  const [drawnTopic, setDrawnTopic] = useState<Topic | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  const handleDraw = () => {
    setIsDrawing(true);
    
    const topics = selectedLevel 
      ? SVT_TOPICS.filter(t => t.level === selectedLevel)
      : SVT_TOPICS;

    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    
    setTimeout(() => {
      setDrawnTopic(randomTopic);
      setTopic(randomTopic);
      setIsDrawing(false);
    }, 800);
  };

  const handleContinue = () => {
    if (drawnTopic) {
      setPhase('presentation');
    }
  };

  const filteredTopics = selectedLevel
    ? SVT_TOPICS.filter(t => t.level === selectedLevel)
    : SVT_TOPICS;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Phase 1: Tirage du Sujet</h2>

        <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
          <p className="text-indigo-900">
            Sélectionnez le niveau scolaire pour le tirage du sujet, ou laissez vide pour un tirage parmi tous les sujets.
          </p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-4">
            Sélectionner le niveau (optionnel):
          </label>
          <div className="grid grid-cols-3 gap-4">
            {['1AC', '2AC', '3AC'].map((level) => (
              <button
                key={level}
                onClick={() => setSelectedLevel(selectedLevel === level ? null : level as '1AC' | '2AC' | '3AC')}
                className={`py-3 px-4 rounded-lg font-semibold transition ${
                  selectedLevel === level
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
          {selectedLevel && (
            <p className="text-sm text-gray-600 mt-2">
              {filteredTopics.length} sujet(s) disponible(s) pour {selectedLevel}
            </p>
          )}
        </div>

        <button
          onClick={handleDraw}
          disabled={isDrawing}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
        >
          {isDrawing ? '🎲 Tirage en cours...' : '🎲 Procéder au Tirage'}
        </button>
      </div>

      {drawnTopic && (
        <div className="bg-white rounded-lg shadow-lg p-8 border-2 border-green-400">
          <div className="text-center mb-6">
            <p className="text-gray-600 text-sm mb-2">Sujet tiré au sort:</p>
            <h3 className="text-3xl font-bold text-green-600 mb-4">{drawnTopic.title}</h3>
            <div className="flex justify-center gap-4">
              <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold">
                {drawnTopic.level}
              </span>
              <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                {drawnTopic.domain}
              </span>
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4 mb-6">
            <p className="text-green-900">
              ✓ Le sujet a été tiré au sort. Vous disposez de <strong>20 minutes</strong> pour préparer votre canevas pédagogique avant la présentation.
            </p>
          </div>

          <button
            onClick={handleContinue}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition"
          >
            Continuer vers la Préparation →
          </button>
        </div>
      )}

      <div className="bg-gray-50 rounded-lg p-6">
        <h4 className="font-semibold text-gray-900 mb-4">Liste des sujets possibles:</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTopics.map((topic) => (
            <div
              key={topic.id}
              className="bg-white p-4 rounded-lg border border-gray-200 hover:border-indigo-400 transition cursor-pointer"
              onClick={() => {
                setDrawnTopic(topic);
                setTopic(topic);
              }}
            >
              <p className="font-medium text-gray-900">{topic.title}</p>
              <div className="flex gap-2 mt-2">
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                  {topic.level}
                </span>
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                  {topic.domain}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
