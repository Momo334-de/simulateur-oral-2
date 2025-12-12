import React from 'react';
import { Link } from 'react-router-dom';

const modules = [
  {
    id: 'svt',
    title: 'SVT',
    lessons: [
      { id: 'intro', title: 'Introduction' },
      { id: 'lesson-1', title: 'Lesson 1' },
    ],
  },
  {
    id: 'math',
    title: 'Math',
    lessons: [{ id: 'algebra', title: 'Algebra basics' }],
  },
];

export const ModulesCatalogPage: React.FC = () => {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold text-slate-900">Modules catalog</h1>

      <div className="space-y-4">
        {modules.map((m) => (
          <div key={m.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="font-medium text-slate-900">{m.title}</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
              {m.lessons.map((l) => (
                <li key={l.id}>
                  <Link className="text-ministry-700 hover:underline" to={`/lessons/${l.id}`}>
                    {l.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};
