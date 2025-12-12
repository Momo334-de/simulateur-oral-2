import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  Clock,
  FileText,
  Video,
  ExternalLink,
  CheckCircle,
  PlayCircle,
} from 'lucide-react';
import { useLesson } from '../hooks/useLesson';
import { useAppStore } from '../store';

export const LessonDetail: React.FC = () => {
  const { moduleId, lessonId } = useParams<{ moduleId: string; lessonId: string }>();
  const navigate = useNavigate();
  const { lesson, isLoading } = useLesson(moduleId!, lessonId!);
  const markLessonComplete = useAppStore((state) => state.markLessonComplete);
  const [isCompleting, setIsCompleting] = useState(false);

  const handleComplete = async () => {
    if (!moduleId || !lessonId) return;
    setIsCompleting(true);
    try {
      await markLessonComplete(moduleId, lessonId);
      navigate(`/modules/${moduleId}`);
    } catch (error) {
      console.error('Failed to complete lesson:', error);
    } finally {
      setIsCompleting(false);
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-5 h-5" />;
      case 'pdf':
        return <FileText className="w-5 h-5" />;
      default:
        return <ExternalLink className="w-5 h-5" />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 rounded w-1/4 mb-8" />
            <div className="h-12 bg-gray-300 rounded w-3/4 mb-4" />
            <div className="h-6 bg-gray-200 rounded w-full mb-8" />
            <div className="h-64 bg-gray-300 rounded mb-8" />
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900">Leçon non trouvée</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-ministry-700 mb-6 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>Retour</span>
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
              <p className="text-gray-600">{lesson.description}</p>
            </div>
            {lesson.completed && (
              <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-medium">Complété</span>
              </div>
            )}
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{lesson.duration} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <FileText className="w-4 h-4" />
              <span>{lesson.resources.length} ressources</span>
            </div>
          </div>
        </motion.div>

        {/* Theory content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Contenu du cours</h2>
          <div
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: lesson.theory.replace(/\n/g, '<br />') }}
          />
        </motion.div>

        {/* Resources */}
        {lesson.resources.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl border border-gray-200 p-8 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Ressources</h2>
            <div className="grid gap-4">
              {lesson.resources.map((resource) => (
                <a
                  key={resource.id}
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-ministry-700 hover:bg-ministry-50 transition-colors"
                >
                  <div className="p-3 bg-ministry-100 rounded-lg text-ministry-700">
                    {getResourceIcon(resource.type)}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">{resource.title}</p>
                    <p className="text-sm text-gray-600 capitalize">{resource.type}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-gray-400" />
                </a>
              ))}
            </div>
          </motion.div>
        )}

        {/* Complete button */}
        {!lesson.completed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex justify-end"
          >
            <button
              onClick={handleComplete}
              disabled={isCompleting}
              className="flex items-center space-x-2 px-8 py-4 bg-ministry-700 text-white rounded-lg hover:bg-ministry-800 disabled:opacity-50 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              <span>{isCompleting ? 'Enregistrement...' : 'Marquer comme complété'}</span>
            </button>
          </motion.div>
        )}

        {/* Practice button */}
        {lesson.questions && lesson.questions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-4"
          >
            <button
              onClick={() => navigate(`/practice/${moduleId}/${lessonId}`)}
              className="w-full flex items-center justify-center space-x-2 px-8 py-4 bg-nature-700 text-white rounded-lg hover:bg-nature-800 transition-colors"
            >
              <PlayCircle className="w-5 h-5" />
              <span>Commencer les exercices ({lesson.questions.length} questions)</span>
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
