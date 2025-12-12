import { db } from '../models/database';
import { ProgressStats, AttemptStatus } from '../types';

export const calculateProgressStats = (userId: string): ProgressStats => {
  const allModules = db.getAllModules(true);
  const allLessons = db.getAllLessons(true);
  const userProgress = db.getProgressByUserId(userId);
  const userAttempts = db.getAttemptsByUserId(userId);

  const completedLessons = userProgress.filter(p => p.completedAt).length;
  const completedModuleIds = new Set<string>();

  userProgress.forEach(progress => {
    if (progress.completedAt) {
      const moduleLessons = db.getLessonsByModuleId(progress.moduleId, true);
      const completedInModule = userProgress.filter(
        p => p.moduleId === progress.moduleId && p.completedAt
      ).length;
      
      if (completedInModule === moduleLessons.length && moduleLessons.length > 0) {
        completedModuleIds.add(progress.moduleId);
      }
    }
  });

  const totalTimeSpent = userProgress.reduce((sum, p) => sum + p.timeSpentMinutes, 0);

  const submittedAttempts = userAttempts.filter(
    a => a.status === AttemptStatus.SUBMITTED || a.status === AttemptStatus.GRADED
  );

  const totalScore = submittedAttempts.reduce((sum, a) => sum + (a.score || 0), 0);
  const totalMaxScore = submittedAttempts.reduce((sum, a) => sum + a.maxScore, 0);
  const averageScore = totalMaxScore > 0 ? (totalScore / totalMaxScore) * 100 : 0;

  const passedAttempts = submittedAttempts.filter(a => {
    const exam = db.getExamById(a.examId);
    if (!exam) return false;
    const percentage = (a.score || 0) / a.maxScore * 100;
    return percentage >= exam.passingScore;
  }).length;

  const accuracy = totalMaxScore > 0 ? (totalScore / totalMaxScore) * 100 : 0;

  const completionPercentage = allLessons.length > 0 
    ? (completedLessons / allLessons.length) * 100 
    : 0;

  return {
    totalModules: allModules.length,
    completedModules: completedModuleIds.size,
    totalLessons: allLessons.length,
    completedLessons,
    completionPercentage: Math.round(completionPercentage * 100) / 100,
    totalTimeSpent,
    averageScore: Math.round(averageScore * 100) / 100,
    totalAttempts: submittedAttempts.length,
    passedAttempts,
    accuracy: Math.round(accuracy * 100) / 100
  };
};
