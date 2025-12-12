import React from 'react';
import { Link } from 'react-router-dom';

export const ResultsPage: React.FC = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Results</h1>
      <p className="text-slate-700">
        Placeholder results page. Hook this up to real scoring when backend is available.
      </p>

      <div className="rounded-lg border border-slate-200 bg-white p-4">
        <div className="text-sm text-slate-700">Score</div>
        <div className="mt-1 text-3xl font-semibold text-slate-900">—</div>
      </div>

      <Link className="text-ministry-700 hover:underline" to="/dashboard">
        Back to dashboard
      </Link>
    </section>
  );
};
