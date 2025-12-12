import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, AlertCircle, ChevronRight } from 'lucide-react';
import { mockQuestions } from '../lib/mockData';
import type { Question } from '../types';

export const Practice: React.FC = () => {
  const { moduleId, lessonId } = useParams<{ moduleId: string; lessonId?: string }>();
  const navigate = useNavigate();
  
  const [questions] = useState<Question[]>(mockQuestions);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const currentAnswer = answers[currentQuestion.id];

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: answer });
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  const calculateScore = () => {
    let correct = 0;
    let totalPoints = 0;

    questions.forEach((q) => {
      totalPoints += q.points;
      if (q.type === 'mcq' && answers[q.id] === q.correctAnswer) {
        correct += q.points;
      }
    });

    return { correct, totalPoints };
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (isSubmitted) {
    const { correct, totalPoints } = calculateScore();
    const percentage = Math.round((correct / totalPoints) * 100);

    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl border border-gray-200 p-8 text-center"
          >
            <div
              className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
                percentage >= 70 ? 'bg-green-100' : 'bg-yellow-100'
              }`}
            >
              {percentage >= 70 ? (
                <CheckCircle className="w-12 h-12 text-green-600" />
              ) : (
                <AlertCircle className="w-12 h-12 text-yellow-600" />
              )}
            </div>

            <h2 className="text-3xl font-bold text-gray-900 mb-2">Test terminé !</h2>
            <p className="text-gray-600 mb-8">Voici vos résultats</p>

            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900">{correct}</p>
                <p className="text-sm text-gray-600">Points obtenus</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900">{percentage}%</p>
                <p className="text-sm text-gray-600">Score</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-3xl font-bold text-gray-900">{formatTime(timeElapsed)}</p>
                <p className="text-sm text-gray-600">Temps</p>
              </div>
            </div>

            <div className="flex space-x-4 justify-center">
              <button
                onClick={() => navigate('/dashboard')}
                className="px-6 py-3 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors"
              >
                Retour au tableau de bord
              </button>
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  setCurrentQuestionIndex(0);
                  setAnswers({});
                  setTimeElapsed(0);
                }}
                className="px-6 py-3 border border-ministry-700 text-ministry-700 rounded-lg hover:bg-ministry-50 transition-colors"
              >
                Recommencer
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress header */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-sm text-gray-600">
                Question {currentQuestionIndex + 1} sur {questions.length}
              </p>
              <div className="flex items-center space-x-2 mt-1">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">
                  {formatTime(timeElapsed)}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">
                {Object.keys(answers).length} / {questions.length} répondues
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-ministry-700 transition-all duration-300"
              style={{
                width: `${((currentQuestionIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {/* Question card */}
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white rounded-xl border border-gray-200 p-8 mb-6"
        >
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 bg-ministry-100 text-ministry-700 rounded-full text-sm font-medium">
                {currentQuestion.type === 'mcq'
                  ? 'QCM'
                  : currentQuestion.type === 'short-answer'
                  ? 'Réponse courte'
                  : 'Dissertation'}
              </span>
              <span className="text-sm text-gray-600">{currentQuestion.points} points</span>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Answer options */}
          {currentQuestion.type === 'mcq' && currentQuestion.options ? (
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(option.id)}
                  className={`w-full p-4 border-2 rounded-lg text-left transition-colors ${
                    currentAnswer === option.id
                      ? 'border-ministry-700 bg-ministry-50'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        currentAnswer === option.id
                          ? 'border-ministry-700 bg-ministry-700'
                          : 'border-gray-300'
                      }`}
                    >
                      {currentAnswer === option.id && (
                        <div className="w-3 h-3 bg-white rounded-full" />
                      )}
                    </div>
                    <span className="text-gray-900">{option.text}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <textarea
              value={(currentAnswer as string) || ''}
              onChange={(e) => handleAnswer(e.target.value)}
              rows={currentQuestion.type === 'essay' ? 8 : 4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
              placeholder="Entrez votre réponse..."
            />
          )}
        </motion.div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Précédent
          </button>

          {isLastQuestion ? (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== questions.length}
              className="flex items-center space-x-2 px-6 py-3 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <span>Soumettre le test</span>
              <CheckCircle className="w-5 h-5" />
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center space-x-2 px-6 py-3 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors"
            >
              <span>Suivant</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Question navigator */}
        <div className="mt-6 bg-white rounded-xl border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-700 mb-3">Navigation rapide</p>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
            {questions.map((q, index) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestionIndex(index)}
                className={`aspect-square rounded-lg text-sm font-medium transition-colors ${
                  index === currentQuestionIndex
                    ? 'bg-ministry-700 text-white'
                    : answers[q.id]
                    ? 'bg-green-100 text-green-700'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
