import React from 'react';

export default function FilterBar({ filter, onFilter }) {
  const options = [
    { value: 'all', label: 'Todas' },
    { value: 'pending', label: 'Pendentes' },
    { value: 'completed', label: 'Concluídas' },
  ];

  return (
    <div className="flex gap-2 mt-4">
      {options.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => onFilter(value)}
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
            filter === value
              ? 'bg-blue-600 text-white'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
