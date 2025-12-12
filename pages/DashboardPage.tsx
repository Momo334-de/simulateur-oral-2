import React from 'react';
import { Link } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
      <p className="text-slate-700">Quick access to modules, practice and results.</p>

      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          to="/modules"
          className="rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-300"
        >
          <div className="font-medium text-slate-900">Modules catalog</div>
          <div className="text-sm text-slate-600">Browse available modules and lessons.</div>
        </Link>
        <Link
          to="/practice"
          className="rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-300"
        >
          <div className="font-medium text-slate-900">Practice</div>
          <div className="text-sm text-slate-600">Run a quick practice/test session.</div>
        </Link>
      </div>
    </section>
  );
};
