import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { Award, TrendingUp, Clock, Target } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';
import { CircularProgress } from '../components/ProgressBar';

export const Results: React.FC = () => {
  const { analytics, isLoading } = useAnalytics();

  if (isLoading || !analytics) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-300 rounded w-1/3 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-300 rounded-xl" />
              ))}
            </div>
            <div className="h-96 bg-gray-300 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      label: 'Temps total',
      value: `${Math.floor(analytics.totalStudyTime / 60)}h ${analytics.totalStudyTime % 60}m`,
      icon: <Clock className="w-6 h-6 text-ministry-700" />,
      color: 'ministry',
    },
    {
      label: 'Modules complétés',
      value: analytics.completedModules,
      icon: <Award className="w-6 h-6 text-nature-700" />,
      color: 'nature',
    },
    {
      label: 'Score moyen',
      value: `${analytics.averageScore}%`,
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      color: 'blue',
    },
    {
      label: 'Série actuelle',
      value: `${analytics.currentStreak} jours`,
      icon: <Target className="w-6 h-6 text-orange-600" />,
      color: 'orange',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Résultats & Statistiques</h1>
          <p className="text-gray-600">Suivez votre progression et identifiez vos points d'amélioration</p>
        </motion.div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gray-50 rounded-lg">{stat.icon}</div>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Score evolution chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Évolution des scores</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analytics.scoreHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Overall proficiency */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Score moyen</h2>
            <div className="flex flex-col items-center">
              <CircularProgress
                value={analytics.averageScore}
                size={180}
                strokeWidth={12}
                color="#3b82f6"
              />
              <p className="text-sm text-gray-600 mt-4 text-center">
                Vous êtes au-dessus de la moyenne !
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Module progress */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Progression par module</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.moduleProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="moduleId" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="progress" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weak areas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Points à améliorer</h2>
            <div className="space-y-4">
              {analytics.weakAreas.map((area, index) => (
                <div key={area.topic}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{area.topic}</span>
                    <span className="text-sm text-gray-600">{area.score}%</span>
                  </div>
                  <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${area.score}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                      className={`h-full rounded-full ${
                        area.score < 60
                          ? 'bg-red-500'
                          : area.score < 80
                          ? 'bg-yellow-500'
                          : 'bg-green-500'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-900">
                💡 Conseil : Concentrez-vous sur vos points faibles pour une progression optimale
              </p>
            </div>
          </motion.div>
        </div>

        {/* Recent tests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 bg-white rounded-xl border border-gray-200 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Tests récents</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {[
              { module: 'Biologie Cellulaire', lesson: 'Structure de la cellule', score: 18, total: 20, date: 'Il y a 2h' },
              { module: 'Génétique', lesson: 'Hérédité mendélienne', score: 15, total: 20, date: 'Hier' },
              { module: 'Biologie Cellulaire', lesson: 'Mitochondries', score: 19, total: 20, date: 'Il y a 2j' },
            ].map((test, index) => (
              <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{test.lesson}</p>
                    <p className="text-sm text-gray-600">{test.module}</p>
                  </div>
                  <div className="flex items-center space-x-6">
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        {test.score}/{test.total}
                      </p>
                      <p className="text-xs text-gray-600">
                        {Math.round((test.score / test.total) * 100)}%
                      </p>
                    </div>
                    <div className="text-right min-w-[80px]">
                      <p className="text-sm text-gray-600">{test.date}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
