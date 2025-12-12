import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../store';

export const PhaseInterview: React.FC = () => {
  const { setPhase, currentTopic, chatHistory, addMessage, mode } = useStore();
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [interviewStarted, setInterviewStarted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30 * 60); // 30 minutes
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (interviewStarted && timeRemaining > 0) {
      const interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [interviewStarted, timeRemaining]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startInterview = async () => {
    setInterviewStarted(true);
    
    // Add initial jury question
    const initialQuestion = `Bonjour Monsieur le candidat. Merci pour cette présentation sur "${currentTopic?.title}". Pour commencer l'entretien, pouvez-vous nous donner une définition scientifique précise de ce sujet ? Concentrez-vous sur les concepts clés.`;
    
    addMessage({
      id: Date.now().toString(),
      role: 'model',
      content: initialQuestion,
      timestamp: Date.now()
    });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    // Add user message
    addMessage({
      id: Date.now().toString(),
      role: 'user',
      content: userInput,
      timestamp: Date.now()
    });

    setUserInput('');
    setIsLoading(true);

    // Simulate jury response with a delay
    setTimeout(() => {
      const responses = [
        "C'est intéressant. Pouvez-vous préciser comment vous aborderiez ce concept en classe avec des élèves de cet âge ?",
        "Excellente réponse. Et d'un point de vue didactique, quelles situations-problèmes pourriez-vous proposer ?",
        "D'accord. Maintenant, parlons des difficultés d'apprentissage. Quels obstacles pédagogiques anticipez-vous ?",
        "Bien vu. Comment structureriez-vous votre leçon pour assurer la compréhension progressive ?",
        "Merci. Et comment évalueriez-vous l'atteinte de vos objectifs pédagogiques ?"
      ];

      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      addMessage({
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: randomResponse,
        timestamp: Date.now()
      });

      setIsLoading(false);
    }, 1000);
  };

  const handleEndInterview = () => {
    setPhase('evaluation');
  };

  if (!interviewStarted) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Phase 4: Entretien avec le Jury</h2>
          {currentTopic && (
            <p className="text-gray-600 mb-6">Sujet: <span className="font-semibold text-indigo-600">{currentTopic.title}</span></p>
          )}

          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4 mb-6">
            <p className="text-indigo-900">
              L'entretien dure <strong>30 minutes</strong>. Le jury vous posera des questions sur le sujet, l'approche didactique, et vos compétences professionnelles. Répondez de manière claire et structurée.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Mode {mode}:</h3>
              <p className="text-gray-700 text-sm">
                {mode === 'STRICT' 
                  ? 'Le jury est exigeant et n\'offre aucune aide. Préparez des réponses précises et bien documentées.'
                  : 'Le jury vous offre des conseils bienveillants pour améliorer votre performance. Profitez de cet apprentissage.'}
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Types de questions:</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Maîtrise scientifique (30%)</li>
                <li>• Approche didactique (50%)</li>
                <li>• Compétences professionnelles (20%)</li>
              </ul>
            </div>
          </div>

          <button
            onClick={startInterview}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-lg transition text-lg"
          >
            Démarrer l'Entretien
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Phase 4: Entretien</h2>
            {currentTopic && (
              <p className="text-gray-600 mt-2">Sujet: <span className="font-semibold text-indigo-600">{currentTopic.title}</span></p>
            )}
          </div>
          <div className="text-right">
            <div className={`text-4xl font-bold ${timeRemaining > 300 ? 'text-indigo-600' : 'text-red-600'}`}>
              {formatTime(timeRemaining)}
            </div>
            <p className="text-sm text-gray-600">Temps restant</p>
          </div>
        </div>

        <div className="mb-6">
          <div 
            ref={scrollRef}
            className="bg-gray-50 rounded-lg p-4 h-96 overflow-y-auto border border-gray-300 space-y-4"
          >
            {chatHistory.length === 0 ? (
              <div className="flex items-center justify-center h-full text-gray-500">
                <p>L'entretien va commencer...</p>
              </div>
            ) : (
              chatHistory.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                      message.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'bg-white border border-gray-300 text-gray-900'
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <p className={`text-xs mt-1 ${message.role === 'user' ? 'text-indigo-100' : 'text-gray-500'}`}>
                      {new Date(message.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))
            )}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-300 px-4 py-3 rounded-lg">
                  <p className="text-sm text-gray-500">Le jury réfléchit...</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={handleSendMessage} className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Tapez votre réponse..."
              disabled={isLoading}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100"
            />
            <button
              type="submit"
              disabled={isLoading || !userInput.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Envoyer
            </button>
          </div>
        </form>

        <button
          onClick={handleEndInterview}
          className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition"
        >
          Terminer l'Entretien et Obtenir l'Évaluation
        </button>
      </div>
    </div>
  );
};
