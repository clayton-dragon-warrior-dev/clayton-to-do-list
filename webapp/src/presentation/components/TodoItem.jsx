import React, { useState } from 'react';

export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [deleting, setDeleting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleSaveEdit = async () => {
    const t = editTitle.trim();
    if (t && t !== todo.title) {
      await onEdit(todo.id, { title: t });
    }
    setEditing(false);
    setEditTitle(todo.title);
  };

  const handleDelete = async () => {
    setDeleting(true);
    await onDelete(todo.id);
    setDeleting(false);
    setShowConfirm(false);
  };

  return (
    <li className="flex items-center gap-3 p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={(e) => onToggle(todo.id, e.target.checked)}
        className="w-5 h-5 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        aria-label={todo.completed ? 'Marcar como não concluída' : 'Marcar como concluída'}
      />
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onBlur={handleSaveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveEdit();
              if (e.key === 'Escape') {
                setEditTitle(todo.title);
                setEditing(false);
              }
            }}
            maxLength={120}
            autoFocus
            className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200"
          />
        ) : (
          <span
            onClick={() => { setEditTitle(todo.title); setEditing(true); }}
            className={`block truncate cursor-pointer hover:underline ${todo.completed ? 'line-through text-slate-500' : ''}`}
          >
            {todo.title}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1">
        {!editing && (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="p-1.5 rounded text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-700 dark:hover:text-slate-300"
            title="Editar"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        )}
        {showConfirm ? (
          <span className="flex items-center gap-1 text-sm">
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleting}
              className="px-2 py-1 rounded bg-red-600 text-white text-sm hover:bg-red-700 disabled:opacity-50"
            >
              {deleting ? '...' : 'Sim'}
            </button>
            <button
              type="button"
              onClick={() => setShowConfirm(false)}
              disabled={deleting}
              className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-600 text-sm hover:bg-slate-300 dark:hover:bg-slate-500 disabled:opacity-50"
            >
              Não
            </button>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="p-1.5 rounded text-slate-500 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600"
            title="Remover"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </li>
  );
}
