import React, { useState } from 'react';
import { useGenerateQuestions } from '../hooks/useAI';
import { Loader, AlertCircle, Zap } from 'lucide-react';
import { DifficultyLevel, QuestionType } from '../types';

interface AIQuestionGeneratorProps {
  module: string;
  lesson: string;
  onQuestionGenerated?: (questions: any[]) => void;
}

export const AIQuestionGenerator: React.FC<AIQuestionGeneratorProps> = ({
  module,
  lesson,
  onQuestionGenerated,
}) => {
  const { loading, error, data, generateQuestions } = useGenerateQuestions();
  const [isOpen, setIsOpen] = useState(false);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [type, setType] = useState<QuestionType>('mcq');
  const [count, setCount] = useState(3);

  const handleGenerate = async () => {
    const result = await generateQuestions(module, lesson, difficulty, type, count);
    if (result && onQuestionGenerated) {
      onQuestionGenerated(result.questions);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-colors border border-purple-200"
      >
        <Zap size={18} />
        <span className="text-sm font-medium">Generate Practice Questions</span>
      </button>
    );
  }

  return (
    <div className="mt-4 p-4 bg-purple-50 rounded-lg border border-purple-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-purple-900 flex items-center gap-2">
          <Zap size={18} />
          Generate Practice Questions
        </h3>
        <button
          onClick={() => setIsOpen(false)}
          className="text-purple-600 hover:text-purple-900 font-medium text-sm"
        >
          Close
        </button>
      </div>

      {!data && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Question Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as QuestionType)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="mcq">Multiple Choice Questions</option>
              <option value="essay">Essay Questions</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Difficulty Level
            </label>
            <div className="flex gap-2">
              {(['easy', 'medium', 'hard'] as const).map((level) => (
                <button
                  key={level}
                  onClick={() => setDifficulty(level)}
                  className={`px-4 py-2 rounded-lg border transition-all ${
                    difficulty === level
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                  }`}
                >
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Questions: {count}
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={count}
              onChange={(e) => setCount(parseInt(e.target.value))}
              className="w-full"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading}
            className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader size={18} className="animate-spin" />
                Generating...
              </>
            ) : (
              'Generate Questions'
            )}
          </button>
        </div>
      )}

      {loading && (
        <div className="flex items-center gap-2 text-purple-700">
          <Loader size={18} className="animate-spin" />
          <span>Generating questions...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {data && !loading && (
        <div className="space-y-3">
          <p className="text-sm text-purple-900 font-medium">
            Generated {data.questions?.length || 0} questions
          </p>
          <div className="space-y-2">
            {data.questions?.map((q: MCQQuestion | EssayQuestion, idx: number) => (
              <div
                key={q.id}
                className="p-3 bg-white rounded-lg border border-purple-200 text-sm"
              >
                <p className="font-medium text-gray-800 mb-2">
                  Q{idx + 1}: {q.question}
                </p>
                {'options' in q && (
                  <div className="ml-2 space-y-1">
                    {q.options?.map((opt: any) => (
                      <p
                        key={opt.id}
                        className={`text-sm ${
                          opt.isCorrect ? 'text-green-700 font-medium' : 'text-gray-600'
                        }`}
                      >
                        {opt.isCorrect && '✓ '}
                        {opt.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={() => {
              setIsOpen(false);
            }}
            className="w-full px-3 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm font-medium transition-colors"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
};
