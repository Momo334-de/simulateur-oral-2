import React, { useState } from 'react';
import { useExplainConceptStream } from '../hooks/useAI';
import { Loader, AlertCircle, Lightbulb } from 'lucide-react';

interface AIExplanationProps {
  module: string;
  lesson: string;
  studentQuestion: string;
  context?: string;
}

export const AIExplanation: React.FC<AIExplanationProps> = ({
  module,
  lesson,
  studentQuestion,
  context,
}) => {
  const { loading, error, data, explainStream } = useExplainConceptStream();
  const [isOpen, setIsOpen] = useState(false);

  const handleExplain = async () => {
    setIsOpen(true);
    await explainStream(module, lesson, studentQuestion, context);
  };

  if (!isOpen) {
    return (
      <button
        onClick={handleExplain}
        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors border border-blue-200"
      >
        <Lightbulb size={18} />
        <span className="text-sm font-medium">Get AI Explanation</span>
      </button>
    );
  }

  return (
    <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-blue-900 flex items-center gap-2">
          <Lightbulb size={18} />
          AI Explanation
        </h3>
        <button
          onClick={() => {
            setIsOpen(false);
          }}
          className="text-blue-600 hover:text-blue-900 font-medium text-sm"
        >
          Close
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-blue-700">
          <Loader size={18} className="animate-spin" />
          <span>Generating explanation...</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 rounded-lg border border-red-200">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      {data && !loading && (
        <div className="prose prose-sm max-w-none text-gray-700">
          <div className="whitespace-pre-wrap text-sm leading-relaxed">{data}</div>
        </div>
      )}
    </div>
  );
};
