import React from 'react';

export const AdminConsolePage: React.FC = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Admin console</h1>
      <p className="text-slate-700">
        Placeholder admin area. Add authentication/authorization checks before exposing this in
        production.
      </p>

      <div className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-700">
        No admin actions configured.
      </div>
    </section>
  );
};
