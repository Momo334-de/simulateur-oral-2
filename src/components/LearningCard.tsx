import React from 'react';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Award, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProgressBar } from './ProgressBar';
import type { Module } from '../types';

interface LearningCardProps {
  module: Module;
  onClick?: () => void;
}

export const LearningCard: React.FC<LearningCardProps> = ({ module, onClick }) => {
  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };

  const difficultyLabels = {
    beginner: 'Débutant',
    intermediate: 'Intermédiaire',
    advanced: 'Avancé',
  };

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer"
      onClick={onClick}
    >
      {/* Cover Image */}
      <div className="relative h-48 bg-gradient-to-br from-ministry-500 to-ministry-700 overflow-hidden">
        {module.coverImage ? (
          <img
            src={module.coverImage}
            alt={module.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen className="w-16 h-16 text-white opacity-50" />
          </div>
        )}
        {module.enrolled && module.completionRate > 0 && (
          <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-xs font-medium text-ministry-700">
            {Math.round(module.completionRate)}% complété
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              difficultyColors[module.difficulty]
            }`}
          >
            {difficultyLabels[module.difficulty]}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {module.title}
        </h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{module.description}</p>

        {/* Meta info */}
        <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>{module.lessonsCount} leçons</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{Math.floor(module.estimatedDuration / 60)}h</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {module.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Progress or Enroll button */}
        {module.enrolled ? (
          <>
            <ProgressBar value={module.completionRate} size="sm" className="mb-3" />
            <Link
              to={`/modules/${module.id}`}
              className="flex items-center justify-between w-full px-4 py-2 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 transition-colors"
            >
              <span className="font-medium">Continuer</span>
              <ChevronRight className="w-5 h-5" />
            </Link>
          </>
        ) : (
          <Link
            to={`/modules/${module.id}`}
            className="flex items-center justify-center w-full px-4 py-2 border-2 border-ministry-700 text-ministry-700 rounded-lg hover:bg-ministry-50 transition-colors font-medium"
          >
            Découvrir
          </Link>
        )}
      </div>
    </motion.div>
  );
};

interface LearningCardGridProps {
  modules: Module[];
  isLoading?: boolean;
}

export const LearningCardGrid: React.FC<LearningCardGridProps> = ({
  modules,
  isLoading = false,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="bg-white rounded-xl border border-gray-200 overflow-hidden animate-pulse"
          >
            <div className="h-48 bg-gray-300" />
            <div className="p-5">
              <div className="h-6 bg-gray-300 rounded mb-2" />
              <div className="h-4 bg-gray-200 rounded mb-4" />
              <div className="flex space-x-4 mb-4">
                <div className="h-4 bg-gray-200 rounded w-20" />
                <div className="h-4 bg-gray-200 rounded w-16" />
              </div>
              <div className="h-10 bg-gray-300 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (modules.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-500">
        <BookOpen className="w-16 h-16 mb-4 text-gray-400" />
        <p className="text-lg font-medium">Aucun module disponible</p>
        <p className="text-sm">Revenez plus tard pour découvrir de nouveaux contenus</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {modules.map((module) => (
        <LearningCard key={module.id} module={module} />
      ))}
    </div>
  );
};
