import { Question, AttemptAnswer, QuestionType } from '../types';

export const gradeAnswer = (question: Question, answer: string | number): AttemptAnswer => {
  const result: AttemptAnswer = {
    questionId: question.id,
    answer,
    isCorrect: false,
    pointsEarned: 0
  };

  if (question.type === QuestionType.MCQ) {
    result.isCorrect = answer === question.correctAnswer;
    result.pointsEarned = result.isCorrect ? question.points : 0;
    result.feedback = result.isCorrect 
      ? 'Correct!' 
      : `Incorrect. ${question.explanation || ''}`;
  } else if (question.type === QuestionType.SHORT_ANSWER) {
    const userAnswer = String(answer).toLowerCase().trim();
    const correctAnswer = String(question.correctAnswer).toLowerCase().trim();
    
    if (userAnswer === correctAnswer) {
      result.isCorrect = true;
      result.pointsEarned = question.points;
      result.feedback = 'Perfect match!';
    } else if (question.keywords && question.keywords.length > 0) {
      const keywords = question.keywords.map(k => k.toLowerCase());
      const matchedKeywords = keywords.filter(keyword => 
        userAnswer.includes(keyword)
      );
      
      const matchPercentage = matchedKeywords.length / keywords.length;
      result.pointsEarned = Math.round(question.points * matchPercentage * 100) / 100;
      result.isCorrect = matchPercentage >= 0.6;
      
      result.feedback = matchPercentage >= 0.6
        ? `Good answer! Matched ${matchedKeywords.length}/${keywords.length} key concepts.`
        : `Partial answer. Try to include: ${keywords.filter(k => !matchedKeywords.includes(k)).join(', ')}`;
    } else {
      result.isCorrect = false;
      result.pointsEarned = 0;
      result.feedback = `Expected: ${question.correctAnswer}`;
    }
  }

  return result;
};

export const gradeAttempt = (questions: Question[], answers: { questionId: string; answer: string | number }[]): {
  gradedAnswers: AttemptAnswer[];
  totalScore: number;
  maxScore: number;
} => {
  const answerMap = new Map(answers.map(a => [a.questionId, a.answer]));
  const gradedAnswers: AttemptAnswer[] = [];
  let totalScore = 0;
  let maxScore = 0;

  questions.forEach(question => {
    maxScore += question.points;
    const userAnswer = answerMap.get(question.id);
    
    if (userAnswer !== undefined) {
      const graded = gradeAnswer(question, userAnswer);
      gradedAnswers.push(graded);
      totalScore += graded.pointsEarned || 0;
    } else {
      gradedAnswers.push({
        questionId: question.id,
        answer: '',
        isCorrect: false,
        pointsEarned: 0,
        feedback: 'No answer provided'
      });
    }
  });

  return {
    gradedAnswers,
    totalScore: Math.round(totalScore * 100) / 100,
    maxScore
  };
};
