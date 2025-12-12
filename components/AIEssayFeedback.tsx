import React, { useState } from 'react';
import { useScoreEssay } from '../hooks/useAI';
import { Loader, AlertCircle, CheckCircle, Lightbulb } from 'lucide-react';
import { RubricCriterion } from '../types';

interface AIEssayFeedbackProps {
  essay: string;
  question: string;
  rubric: RubricCriterion[];
  context?: string;
  onFeedbackReceived?: (feedback: any) => void;
}

export const AIEssayFeedback: React.FC<AIEssayFeedbackProps> = ({
  essay,
  question,
  rubric,
  context,
  onFeedbackReceived,
}) => {
  const { loading, error, data, scoreEssay } = useScoreEssay();
  const [hasRequested, setHasRequested] = useState(false);

  const handleRequestFeedback = async () => {
    setHasRequested(true);
    const result = await scoreEssay(essay, question, rubric, context);
    if (result && onFeedbackReceived) {
      onFeedbackReceived(result);
    }
  };

  if (!hasRequested) {
    return (
      <button
        onClick={handleRequestFeedback}
        className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
      >
        <Lightbulb size={18} />
        <span className="text-sm font-medium">Get AI Feedback</span>
      </button>
    );
  }

  return (
    <div className="mt-4 p-4 bg-green-50 rounded-lg border border-green-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-green-900 flex items-center gap-2">
          <CheckCircle size={18} />
          AI Essay Feedback
        </h3>
        <button
          onClick={() => setHasRequested(false)}
          className="text-green-600 hover:text-green-900 font-medium text-sm"
        >
          Close
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-green-700">
          <Loader size={18} className="animate-spin" />
          <span>Analyzing your essay...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {data && !loading && (
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-900 mb-2">Scoring</h4>
            <div className="text-2xl font-bold text-green-700 mb-3">
              {data.totalScore} / {data.maxTotalScore} points
            </div>
            <div className="space-y-2">
              {data.scores?.map((score: any, idx: number) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <div className="flex-1">
                    <p className="font-medium text-gray-700">{score.criterionName}</p>
                    <p className="text-xs text-gray-600">{score.feedback}</p>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">
                      {score.score}/{score.maxScore}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-green-200 pt-3">
            <h4 className="font-semibold text-gray-900 mb-2">Overall Feedback</h4>
            <p className="text-sm text-gray-700 leading-relaxed">{data.overallFeedback}</p>
          </div>

          {data.suggestions && data.suggestions.length > 0 && (
            <div className="border-t border-green-200 pt-3 bg-white rounded p-3">
              <h4 className="font-semibold text-gray-900 mb-2">Suggestions for Improvement</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                {data.suggestions.map((suggestion: string, idx: number) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-green-600">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
