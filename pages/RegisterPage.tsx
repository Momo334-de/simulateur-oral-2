import React from 'react';

export const RegisterPage: React.FC = () => {
  return (
    <section className="mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Register</h1>
      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        <label className="block">
          <span className="text-sm text-slate-700">Name</span>
          <input
            type="text"
            className="mt-1 w-full rounded-md border border-slate-200 px-3 py-2"
            autoComplete="name"
            required
          />
        </label>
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
            autoComplete="new-password"
            required
          />
        </label>
        <button
          type="submit"
          className="w-full rounded-md bg-ministry-700 px-4 py-2 text-sm font-medium text-white"
        >
          Create account
        </button>
      </form>
    </section>
  );
};
