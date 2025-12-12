import React from 'react';
import { Link, useParams } from 'react-router-dom';

export const LessonDetailPage: React.FC = () => {
  const { lessonId } = useParams<{ lessonId: string }>();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Lesson detail</h1>
      <p className="text-slate-700">
        Lesson id: <span className="font-mono">{lessonId ?? 'unknown'}</span>
      </p>

      <div className="flex gap-3">
        <Link
          to="/practice"
          className="rounded-md bg-ministry-700 px-4 py-2 text-sm font-medium text-white"
        >
          Start practice
        </Link>
        <Link
          to="/modules"
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900"
        >
          Back to modules
        </Link>
      </div>
    </section>
  );
};
