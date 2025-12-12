import React, { useState } from 'react';
import { Plus, X, Check, GripVertical } from 'lucide-react';
import type { Question, QuestionOption } from '../types';

interface QuestionEditorProps {
  question?: Question;
  onSave: (question: Omit<Question, 'id'>) => void;
  onCancel: () => void;
}

export const QuestionEditor: React.FC<QuestionEditorProps> = ({
  question,
  onSave,
  onCancel,
}) => {
  const [type, setType] = useState<'mcq' | 'short-answer' | 'essay'>(
    question?.type || 'mcq'
  );
  const [questionText, setQuestionText] = useState(question?.question || '');
  const [points, setPoints] = useState(question?.points || 1);
  const [options, setOptions] = useState<QuestionOption[]>(
    question?.options || [
      { id: 'a', text: '' },
      { id: 'b', text: '' },
    ]
  );
  const [correctAnswer, setCorrectAnswer] = useState<string>(
    (question?.correctAnswer as string) || 'a'
  );
  const [sampleAnswer, setSampleAnswer] = useState(question?.sampleAnswer || '');
  const [explanation, setExplanation] = useState(question?.explanation || '');

  const handleAddOption = () => {
    const nextId = String.fromCharCode(97 + options.length); // a, b, c, d...
    setOptions([...options, { id: nextId, text: '' }]);
  };

  const handleRemoveOption = (id: string) => {
    if (options.length <= 2) return; // Minimum 2 options
    setOptions(options.filter((opt) => opt.id !== id));
    if (correctAnswer === id) {
      setCorrectAnswer(options[0].id);
    }
  };

  const handleOptionChange = (id: string, text: string) => {
    setOptions(options.map((opt) => (opt.id === id ? { ...opt, text } : opt)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const baseQuestion = {
      type,
      question: questionText,
      points,
      explanation: explanation || undefined,
    };

    if (type === 'mcq') {
      onSave({
        ...baseQuestion,
        options,
        correctAnswer,
      });
    } else {
      onSave({
        ...baseQuestion,
        sampleAnswer: sampleAnswer || undefined,
      });
    }
  };

  const isValid = () => {
    if (!questionText.trim()) return false;
    if (type === 'mcq') {
      return options.every((opt) => opt.text.trim()) && correctAnswer;
    }
    return true;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        {question ? 'Modifier la question' : 'Nouvelle question'}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Question Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type de question
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setType('mcq')}
              className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-colors ${
                type === 'mcq'
                  ? 'border-ministry-700 bg-ministry-50 text-ministry-700'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              QCM
            </button>
            <button
              type="button"
              onClick={() => setType('short-answer')}
              className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-colors ${
                type === 'short-answer'
                  ? 'border-ministry-700 bg-ministry-50 text-ministry-700'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              Réponse courte
            </button>
            <button
              type="button"
              onClick={() => setType('essay')}
              className={`px-4 py-3 border-2 rounded-lg text-sm font-medium transition-colors ${
                type === 'essay'
                  ? 'border-ministry-700 bg-ministry-50 text-ministry-700'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              Dissertation
            </button>
          </div>
        </div>

        {/* Question Text */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Question *
          </label>
          <textarea
            value={questionText}
            onChange={(e) => setQuestionText(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
            placeholder="Entrez votre question..."
            required
          />
        </div>

        {/* Points */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Points
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={points}
            onChange={(e) => setPoints(parseInt(e.target.value) || 1)}
            className="w-24 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
          />
        </div>

        {/* MCQ Options */}
        {type === 'mcq' && (
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-gray-700">
                Options de réponse
              </label>
              <button
                type="button"
                onClick={handleAddOption}
                className="flex items-center space-x-1 text-sm text-ministry-700 hover:text-ministry-800"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter une option</span>
              </button>
            </div>
            <div className="space-y-3">
              {options.map((option, index) => (
                <div key={option.id} className="flex items-center space-x-3">
                  <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
                  <div className="flex items-center space-x-2 flex-1">
                    <input
                      type="radio"
                      name="correctAnswer"
                      checked={correctAnswer === option.id}
                      onChange={() => setCorrectAnswer(option.id)}
                      className="w-4 h-4 text-ministry-700 focus:ring-ministry-500"
                    />
                    <input
                      type="text"
                      value={option.text}
                      onChange={(e) => handleOptionChange(option.id, e.target.value)}
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
                      placeholder={`Option ${String.fromCharCode(65 + index)}`}
                      required
                    />
                  </div>
                  {options.length > 2 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveOption(option.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Cochez la bonne réponse
            </p>
          </div>
        )}

        {/* Sample Answer (for short-answer and essay) */}
        {(type === 'short-answer' || type === 'essay') && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Exemple de réponse
            </label>
            <textarea
              value={sampleAnswer}
              onChange={(e) => setSampleAnswer(e.target.value)}
              rows={type === 'essay' ? 6 : 3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
              placeholder="Entrez un exemple de réponse correcte..."
            />
          </div>
        )}

        {/* Explanation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Explication (optionnel)
          </label>
          <textarea
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
            placeholder="Ajoutez une explication pour aider les apprenants..."
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={!isValid()}
            className="px-6 py-2 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {question ? 'Mettre à jour' : 'Créer'}
          </button>
        </div>
      </form>
    </div>
  );
};
