import React, { useState } from 'react';
import { AIExplanation } from './AIExplanation';
import { AIQuestionGenerator } from './AIQuestionGenerator';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface AILessonContextProps {
  module: string;
  lesson: string;
  level?: '1AC' | '2AC' | '3AC';
}

export const AILessonContext: React.FC<AILessonContextProps> = ({
  module,
  lesson,
  level = '2AC',
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [studentQuestion, setStudentQuestion] = useState('');

  return (
    <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 overflow-hidden">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-blue-100 transition-colors"
      >
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <span className="text-lg">🤖</span>
          AI Learning Assistant
        </h3>
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>

      {isExpanded && (
        <div className="p-4 border-t border-blue-200 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ask a question about this lesson
            </label>
            <textarea
              value={studentQuestion}
              onChange={(e) => setStudentQuestion(e.target.value)}
              placeholder="What would you like to understand better? e.g., 'Can you explain the concept of photosynthesis in detail?'"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows={3}
            />
          </div>

          {studentQuestion.trim() && (
            <div className="space-y-3">
              <AIExplanation
                module={module}
                lesson={lesson}
                studentQuestion={studentQuestion}
                context={`Level: ${level}, Module: ${module}`}
              />
            </div>
          )}

          <div className="border-t border-blue-200 pt-4">
            <h4 className="font-medium text-gray-900 mb-3">Practice & Assessment</h4>
            <AIQuestionGenerator
              module={module}
              lesson={lesson}
              onQuestionGenerated={(questions) => {
                console.log('Questions generated:', questions);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
