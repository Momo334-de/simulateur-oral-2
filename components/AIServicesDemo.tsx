import React, { useState } from 'react';
import { AILessonContext } from './AILessonContext';
import { AdminQuestionEditor } from './AdminQuestionEditor';
import { useAIHealthCheck } from '../hooks/useAI';
import { CheckCircle, AlertCircle, Zap } from 'lucide-react';

export const AIServicesDemo: React.FC = () => {
  const { isHealthy, provider } = useAIHealthCheck();
  const [activeTab, setActiveTab] = useState<'lesson' | 'admin' | 'about'>('lesson');

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          🤖 AI Tutoring Services Demo
        </h1>
        <p className="text-gray-600 mb-4">
          Interactive demonstration of AI-powered educational tools
        </p>

        <div
          className={`inline-flex items-center gap-3 px-4 py-3 rounded-lg border ${
            isHealthy
              ? 'bg-green-50 border-green-200 text-green-700'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {isHealthy ? (
            <CheckCircle size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          <div>
            <p className="font-semibold">Backend Status</p>
            <p className="text-sm">
              {isHealthy ? (
                <>
                  Connected to <span className="font-semibold uppercase">{provider}</span> provider
                </>
              ) : (
                'Backend service not available. Start with: npm run dev:server'
              )}
            </p>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mb-6 border-b border-gray-200">
        {(['lesson', 'admin', 'about'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === tab
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {tab === 'lesson' && '📚 Lesson Context'}
            {tab === 'admin' && '⚙️ Admin Editor'}
            {tab === 'about' && 'ℹ️ About'}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {activeTab === 'lesson' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Lesson Context with AI Assistant
              </h2>
              <p className="text-gray-600 mb-4">
                Students can ask questions about lesson content and get AI-powered explanations. They can also generate practice questions.
              </p>
            </div>

            <AILessonContext
              module="Biologie"
              lesson="Photosynthèse"
              level="2AC"
            />

            <AILessonContext
              module="Géologie"
              lesson="Tectonique des plaques"
              level="3AC"
            />
          </div>
        )}

        {activeTab === 'admin' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Admin Question Editor
              </h2>
              <p className="text-gray-600 mb-4">
                Teachers and administrators can use this tool to generate AI-created questions for their courses. Questions can be MCQ or essay format.
              </p>
            </div>

            <AdminQuestionEditor
              onSaveQuestion={(question) => {
                alert(`Question saved: ${question.question.substring(0, 50)}...`);
              }}
            />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                About AI Tutoring Services
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-blue-900 mb-2 flex items-center gap-2">
                    <Zap size={18} />
                    Concept Explanations
                  </h3>
                  <p className="text-sm text-blue-800">
                    Get AI-powered explanations of educational concepts with real-world examples and related topics.
                  </p>
                </div>

                <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                  <h3 className="font-semibold text-purple-900 mb-2 flex items-center gap-2">
                    <Zap size={18} />
                    Question Generation
                  </h3>
                  <p className="text-sm text-purple-800">
                    Generate unlimited practice questions in multiple formats (MCQ, essay) with various difficulty levels.
                  </p>
                </div>

                <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-semibold text-green-900 mb-2 flex items-center gap-2">
                    <Zap size={18} />
                    Essay Scoring
                  </h3>
                  <p className="text-sm text-green-800">
                    Get instant AI-powered feedback on essays with rubric-based scoring and improvement suggestions.
                  </p>
                </div>

                <div className="p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h3 className="font-semibold text-orange-900 mb-2 flex items-center gap-2">
                    <Zap size={18} />
                    Real-time Streaming
                  </h3>
                  <p className="text-sm text-orange-800">
                    Experience smooth, real-time streaming of explanations for better user experience.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Technical Details</h3>

              <div className="space-y-3 text-sm">
                <div>
                  <p className="font-medium text-gray-900">Supported AI Providers:</p>
                  <p className="text-gray-600">Google Gemini (default) and OpenAI</p>
                </div>

                <div>
                  <p className="font-medium text-gray-900">Features:</p>
                  <ul className="text-gray-600 list-disc list-inside">
                    <li>Smart caching (5-minute TTL)</li>
                    <li>Rate limiting (100 req/15min)</li>
                    <li>Input validation</li>
                    <li>Streaming support</li>
                    <li>Error handling</li>
                  </ul>
                </div>

                <div>
                  <p className="font-medium text-gray-900">Documentation:</p>
                  <ul className="text-gray-600 list-disc list-inside">
                    <li><a href="../../server/README.md" className="text-blue-600 hover:underline">Backend API Docs</a></li>
                    <li><a href="../../INTEGRATION_GUIDE.md" className="text-blue-600 hover:underline">Integration Guide</a></li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> To use the AI services, ensure the backend is running with{' '}
                <code className="bg-white px-2 py-1 rounded">npm run dev:server</code> and valid API keys are configured in <code className="bg-white px-2 py-1 rounded">.env.local</code>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
