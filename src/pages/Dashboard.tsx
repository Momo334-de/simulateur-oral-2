import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Clock,
  Award,
  TrendingUp,
  ChevronRight,
  Calendar,
  Target,
} from 'lucide-react';
import { useAppStore, selectUser } from '../store';
import { CircularProgress, ProgressBar } from '../components/ProgressBar';
import { LearningCard } from '../components/LearningCard';
import { useModules } from '../hooks/useModules';
import { mockAnalytics } from '../lib/mockData';

export const Dashboard: React.FC = () => {
  const user = useAppStore(selectUser);
  const { modules, isLoading } = useModules();
  const enrolledModules = modules.filter((m) => m.enrolled);

  useEffect(() => {
    // Load analytics
    useAppStore.setState({ analytics: mockAnalytics });
  }, []);

  const stats = [
    {
      label: 'Temps d\'étude',
      value: `${Math.floor((mockAnalytics?.totalStudyTime || 0) / 60)}h`,
      icon: <Clock className="w-6 h-6 text-ministry-700" />,
      color: 'ministry',
    },
    {
      label: 'Modules complétés',
      value: mockAnalytics?.completedModules || 0,
      icon: <BookOpen className="w-6 h-6 text-nature-700" />,
      color: 'nature',
    },
    {
      label: 'Score moyen',
      value: `${mockAnalytics?.averageScore || 0}%`,
      icon: <Award className="w-6 h-6 text-yellow-600" />,
      color: 'yellow',
    },
    {
      label: 'Série actuelle',
      value: `${mockAnalytics?.currentStreak || 0} jours`,
      icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
      color: 'blue',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bonjour, {user?.firstName} ! 👋
          </h1>
          <p className="text-gray-600">
            Continuez votre progression et atteignez vos objectifs
          </p>
        </motion.div>

        {/* Stats Grid */}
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

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Proficiency Level */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl border border-gray-200"
          >
            <h2 className="text-lg font-semibold text-gray-900 mb-6">
              Niveau de compétence
            </h2>
            <div className="flex flex-col items-center">
              <CircularProgress
                value={user?.proficiencyLevel || 0}
                size={160}
                color="#3b82f6"
                label="Proficiency"
              />
              <p className="text-sm text-gray-600 mt-4 text-center">
                Vous êtes au niveau{' '}
                <span className="font-semibold text-ministry-700">
                  {user?.proficiencyLevel && user.proficiencyLevel > 80
                    ? 'Avancé'
                    : user?.proficiencyLevel && user.proficiencyLevel > 50
                    ? 'Intermédiaire'
                    : 'Débutant'}
                </span>
              </p>
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Activité récente</h2>
              <Link
                to="/results"
                className="text-sm text-ministry-700 hover:text-ministry-800 flex items-center"
              >
                Voir tout
                <ChevronRight className="w-4 h-4 ml-1" />
              </Link>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Award className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Test réussi - Génétique
                  </p>
                  <p className="text-xs text-gray-600">Score: 18/20</p>
                </div>
                <span className="text-xs text-gray-500">Il y a 2h</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <BookOpen className="w-5 h-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Leçon complétée - Structure cellulaire
                  </p>
                  <p className="text-xs text-gray-600">Biologie Cellulaire</p>
                </div>
                <span className="text-xs text-gray-500">Hier</span>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="p-2 bg-purple-100 rounded-lg">
                  <Target className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    Nouvel objectif atteint
                  </p>
                  <p className="text-xs text-gray-600">5 leçons cette semaine</p>
                </div>
                <span className="text-xs text-gray-500">Il y a 3j</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Continue Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Continuer l'apprentissage</h2>
            <Link
              to="/modules"
              className="text-sm text-ministry-700 hover:text-ministry-800 flex items-center"
            >
              Tous les modules
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-gray-200 animate-pulse"
                >
                  <div className="h-48 bg-gray-300" />
                  <div className="p-5">
                    <div className="h-6 bg-gray-300 rounded mb-2" />
                    <div className="h-4 bg-gray-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : enrolledModules.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledModules.slice(0, 3).map((module) => (
                <LearningCard key={module.id} module={module} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Aucun module en cours
              </h3>
              <p className="text-gray-600 mb-6">
                Explorez notre catalogue et inscrivez-vous à votre premier module
              </p>
              <Link
                to="/modules"
                className="inline-flex items-center px-6 py-3 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors"
              >
                Explorer les modules
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
            </div>
          )}
        </motion.div>

        {/* Weekly Goal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-r from-ministry-700 to-ministry-900 rounded-xl p-8 text-white"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold mb-2">Objectif hebdomadaire</h2>
              <p className="text-ministry-100">5 leçons terminées sur 7</p>
            </div>
            <Calendar className="w-12 h-12 text-ministry-100" />
          </div>
          <ProgressBar value={71} showPercentage={false} color="nature" size="lg" />
          <p className="text-sm text-ministry-100 mt-4">
            Plus que 2 leçons pour atteindre votre objectif cette semaine !
          </p>
        </motion.div>
      </div>
    </div>
  );
};
