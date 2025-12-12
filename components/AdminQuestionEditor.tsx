import React, { useState } from 'react';
import { useGenerateQuestions } from '../hooks/useAI';
import { Loader, AlertCircle, Save, Copy } from 'lucide-react';
import { DifficultyLevel, QuestionType } from '../types';

interface AdminQuestionEditorProps {
  onSaveQuestion?: (question: any) => void;
}

export const AdminQuestionEditor: React.FC<AdminQuestionEditorProps> = ({ onSaveQuestion }) => {
  const { loading, error, data, generateQuestions } = useGenerateQuestions();
  const [module, setModule] = useState('');
  const [lesson, setLesson] = useState('');
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('medium');
  const [type, setType] = useState<QuestionType>('mcq');
  const [count, setCount] = useState(1);
  const [selectedQuestions, setSelectedQuestions] = useState<Set<string>>(new Set());

  const handleGenerate = async () => {
    if (!module.trim() || !lesson.trim()) {
      alert('Please enter module and lesson names');
      return;
    }
    await generateQuestions(module, lesson, difficulty, type, count);
  };

  const toggleQuestionSelection = (questionId: string) => {
    const newSelected = new Set(selectedQuestions);
    if (newSelected.has(questionId)) {
      newSelected.delete(questionId);
    } else {
      newSelected.add(questionId);
    }
    setSelectedQuestions(newSelected);
  };

  const handleSaveSelected = () => {
    if (data?.questions) {
      const selected = data.questions.filter((q: any) => selectedQuestions.has(q.id));
      selected.forEach((q: any) => {
        if (onSaveQuestion) {
          onSaveQuestion({
            ...q,
            module,
            lesson,
            difficulty,
          });
        }
      });
      setSelectedQuestions(new Set());
      alert(`${selected.length} questions saved successfully`);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">AI Question Editor</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Module Name</label>
          <input
            type="text"
            value={module}
            onChange={(e) => setModule(e.target.value)}
            placeholder="e.g., Biologie"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Lesson Name</label>
          <input
            type="text"
            value={lesson}
            onChange={(e) => setLesson(e.target.value)}
            placeholder="e.g., Respiration cellulaire"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Question Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as QuestionType)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="mcq">Multiple Choice</option>
            <option value="essay">Essay</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Difficulty Level</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Number of Questions
          </label>
          <input
            type="number"
            min="1"
            max="10"
            value={count}
            onChange={(e) => setCount(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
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

      {error && (
        <div className="mt-4 flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {data && !loading && (
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">
              Generated Questions ({data.questions?.length || 0})
            </h3>
            {selectedQuestions.size > 0 && (
              <button
                onClick={handleSaveSelected}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Save size={18} />
                Save {selectedQuestions.size} selected
              </button>
            )}
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {data.questions?.map((q: any) => (
              <div
                key={q.id}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                  selectedQuestions.has(q.id)
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
                onClick={() => toggleQuestionSelection(q.id)}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selectedQuestions.has(q.id)}
                    onChange={() => toggleQuestionSelection(q.id)}
                    className="mt-1 w-4 h-4 rounded cursor-pointer"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900 mb-2">{q.question}</p>

                    {q.type === 'mcq' && q.options && (
                      <div className="ml-4 space-y-1 text-sm">
                        {q.options.map((opt: any) => (
                          <p
                            key={opt.id}
                            className={opt.isCorrect ? 'text-green-700 font-medium' : 'text-gray-600'}
                          >
                            {opt.isCorrect && '✓ '}
                            {opt.text}
                          </p>
                        ))}
                      </div>
                    )}

                    {q.type === 'essay' && q.rubric && (
                      <div className="ml-4 space-y-1 text-sm text-gray-600">
                        <p className="font-medium text-gray-700">Rubric:</p>
                        {q.rubric.map((r: any, idx: number) => (
                          <p key={idx}>• {r.name} ({r.maxScore} pts)</p>
                        ))}
                      </div>
                    )}

                    {q.explanation && (
                      <div className="mt-2 text-xs text-gray-600 italic">
                        <details>
                          <summary className="cursor-pointer hover:text-gray-900">
                            View explanation
                          </summary>
                          <p className="mt-1 whitespace-pre-wrap">{q.explanation}</p>
                        </details>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      copyToClipboard(JSON.stringify(q, null, 2));
                      alert('Question copied to clipboard');
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <Copy size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
