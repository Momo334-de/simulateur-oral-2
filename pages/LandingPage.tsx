import React from 'react';
import { Link } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Welcome</h1>
      <p className="text-slate-700">
        This is a minimal frontend shell with working routes and placeholder pages.
      </p>

      <div className="flex flex-wrap gap-3">
        <Link
          to="/login"
          className="rounded-md bg-ministry-700 px-4 py-2 text-sm font-medium text-white"
        >
          Login
        </Link>
        <Link
          to="/register"
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900"
        >
          Create account
        </Link>
        <Link
          to="/dashboard"
          className="rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900"
        >
          Go to dashboard
        </Link>
      </div>
    </section>
  );
};
