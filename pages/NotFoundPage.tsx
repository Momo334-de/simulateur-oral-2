import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="space-y-3">
      <h1 className="text-2xl font-semibold text-slate-900">Page not found</h1>
      <p className="text-slate-700">The page you requested does not exist.</p>
      <Link className="text-ministry-700 hover:underline" to="/">
        Go to landing page
      </Link>
    </section>
  );
};
