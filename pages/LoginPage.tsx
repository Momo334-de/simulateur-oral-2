import React from 'react';

export const LoginPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Login</h1>
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="text-sm text-slate-700">Email</span>
          <input
            type="email"
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            autoComplete="email"
            required
          />
        </label>
        <label className="block">
          <span className="text-sm text-slate-700">Password</span>
          <input
            type="password"
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            autoComplete="current-password"
            required
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-md bg-ministry-700 px-4 py-2 text-sm font-medium text-white"
        >
          Sign in
        </button>
      </form>
    </section>
  );
};
