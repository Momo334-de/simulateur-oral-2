import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Users, BookOpen, FileQuestion } from 'lucide-react';
import { QuestionEditor } from '../components/QuestionEditor';
import type { Question } from '../types';

export const Admin: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'modules' | 'questions' | 'users'>('modules');
  const [showQuestionEditor, setShowQuestionEditor] = useState(false);

  const handleSaveQuestion = (question: Omit<Question, 'id'>) => {
    console.log('New question:', question);
    setShowQuestionEditor(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Console d'administration</h1>
          <p className="text-gray-600">Gérez les modules, questions et utilisateurs</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-ministry-100 rounded-lg">
                <BookOpen className="w-6 h-6 text-ministry-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">12</p>
                <p className="text-sm text-gray-600">Modules actifs</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-nature-100 rounded-lg">
                <FileQuestion className="w-6 h-6 text-nature-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">348</p>
                <p className="text-sm text-gray-600">Questions</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-blue-100 rounded-lg">
                <Users className="w-6 h-6 text-blue-700" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">1,247</p>
                <p className="text-sm text-gray-600">Utilisateurs</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6">
              <button
                onClick={() => setActiveTab('modules')}
                className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'modules'
                    ? 'border-ministry-700 text-ministry-700'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Modules
              </button>
              <button
                onClick={() => setActiveTab('questions')}
                className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'questions'
                    ? 'border-ministry-700 text-ministry-700'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Questions
              </button>
              <button
                onClick={() => setActiveTab('users')}
                className={`py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === 'users'
                    ? 'border-ministry-700 text-ministry-700'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Utilisateurs
              </button>
            </div>
          </div>

          <div className="p-6">
            {activeTab === 'modules' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Gestion des modules</h2>
                  <button className="flex items-center space-x-2 px-4 py-2 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors">
                    <Plus className="w-5 h-5" />
                    <span>Nouveau module</span>
                  </button>
                </div>
                <div className="space-y-3">
                  {['Biologie Cellulaire', 'Génétique', 'Écosystèmes'].map((module, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-ministry-700 transition-colors"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{module}</p>
                        <p className="text-sm text-gray-600">8 leçons • 142 questions</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-ministry-700 hover:bg-ministry-50 rounded-lg transition-colors">
                          <Edit className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'questions' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Banque de questions</h2>
                  <button
                    onClick={() => setShowQuestionEditor(true)}
                    className="flex items-center space-x-2 px-4 py-2 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                    <span>Nouvelle question</span>
                  </button>
                </div>

                {showQuestionEditor ? (
                  <QuestionEditor
                    onSave={handleSaveQuestion}
                    onCancel={() => setShowQuestionEditor(false)}
                  />
                ) : (
                  <div className="space-y-3">
                    {[
                      { q: 'Quelle est la fonction principale de la mitochondrie ?', type: 'MCQ', module: 'Biologie' },
                      { q: 'Expliquez le processus de photosynthèse', type: 'Essay', module: 'Biologie' },
                      { q: 'Combien de chromosomes une cellule humaine possède-t-elle ?', type: 'MCQ', module: 'Génétique' },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-ministry-700 transition-colors"
                      >
                        <div className="flex-1">
                          <p className="font-medium text-gray-900 mb-1">{item.q}</p>
                          <div className="flex items-center space-x-3 text-sm text-gray-600">
                            <span className="px-2 py-1 bg-gray-100 rounded">{item.type}</span>
                            <span>{item.module}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <button className="p-2 text-ministry-700 hover:bg-ministry-50 rounded-lg transition-colors">
                            <Edit className="w-5 h-5" />
                          </button>
                          <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'users' && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Gestion des utilisateurs</h2>
                  <input
                    type="search"
                    placeholder="Rechercher un utilisateur..."
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ministry-500 focus:border-transparent"
                  />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                          Utilisateur
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                          Email
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                          Rôle
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                          Progression
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-600 uppercase">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {[
                        { name: 'Sarah Benani', email: 'sarah@example.com', role: 'Apprenant', progress: 65 },
                        { name: 'Ahmed Alami', email: 'ahmed@example.com', role: 'Apprenant', progress: 42 },
                        { name: 'Fatima Mansouri', email: 'fatima@example.com', role: 'Admin', progress: 100 },
                      ].map((user, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-4">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-ministry-500 rounded-full flex items-center justify-center text-white font-medium">
                                {user.name.split(' ').map((n) => n[0]).join('')}
                              </div>
                              <span className="font-medium text-gray-900">{user.name}</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-gray-600">{user.email}</td>
                          <td className="px-4 py-4">
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-4">
                            <div className="flex items-center space-x-2">
                              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-ministry-700"
                                  style={{ width: `${user.progress}%` }}
                                />
                              </div>
                              <span className="text-sm text-gray-600">{user.progress}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-4">
                            <button className="p-2 text-ministry-700 hover:bg-ministry-50 rounded-lg transition-colors">
                              <Edit className="w-5 h-5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
