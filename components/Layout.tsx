import React from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';

const navLinkClassName = ({ isActive }: { isActive: boolean }) =>
  [
    'text-sm font-medium transition-colors',
    isActive ? 'text-ministry-700' : 'text-slate-600 hover:text-slate-900',
  ].join(' ');

export const Layout: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-base font-semibold text-slate-900">
            Taalim
          </Link>

          <nav className="flex items-center gap-4">
            <NavLink to="/dashboard" className={navLinkClassName}>
              Dashboard
            </NavLink>
            <NavLink to="/modules" className={navLinkClassName}>
              Modules
            </NavLink>
            <NavLink to="/practice" className={navLinkClassName}>
              Practice
            </NavLink>
            <NavLink to="/results" className={navLinkClassName}>
              Results
            </NavLink>
            <NavLink to="/admin" className={navLinkClassName}>
              Admin
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <NavLink to="/login" className={navLinkClassName}>
              Login
            </NavLink>
            <NavLink to="/register" className={navLinkClassName}>
              Register
            </NavLink>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {children ?? <Outlet />}
      </main>

      <footer className="border-t bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-4 text-xs text-slate-500">
          © {new Date().getFullYear()} Taalim
        </div>
      </footer>
    </div>
  );
};
