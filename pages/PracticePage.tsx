import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const PracticePage: React.FC = () => {
  const [answer, setAnswer] = useState('');

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Practice</h1>
      <p className="text-slate-700">This is a placeholder practice/test experience.</p>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="text-sm font-medium text-slate-900">Question</div>
        <div className="mt-1 text-sm text-slate-700">Explain your approach in a few lines.</div>

        <textarea
          className="mt-3 w-full rounded-md border border-slate-200 px-3 py-2 text-sm"
          rows={5}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Write your answer here..."
        />

        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-slate-500">Characters: {answer.length}</div>
          <Link
            to="/results"
            className="rounded-md bg-ministry-700 px-4 py-2 text-sm font-medium text-white"
          >
            Submit
          </Link>
        </div>
      </div>
    </section>
  );
};
