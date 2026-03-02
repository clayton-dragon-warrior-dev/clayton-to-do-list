import React, { useState } from 'react';
import { useTodosUseCase } from '../application/useCases/todos/useTodosUseCase';
import AddTodoForm from './components/AddTodoForm';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';

export default function TodoApp({ user, onLogout }) {
  const [filter, setFilter] = useState('all');
  const {
    todos,
    loading,
    error,
    pagination,
    loadingMore,
    hasMore,
    addTodo,
    updateTodo,
    deleteTodo,
    loadMore,
  } = useTodosUseCase(filter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">To-Do List</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-500 dark:text-slate-400">{user?.email}</span>
            <button
              type="button"
              onClick={onLogout}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm"
            >
              Sair
            </button>
          </div>
        </div>

        <AddTodoForm onAdd={addTodo} />

        {error && (
          <div className="mt-3 p-3 rounded-lg bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-sm" role="alert">
            {error}
          </div>
        )}

        <FilterBar filter={filter} onFilter={setFilter} />

        {loading ? (
          <p className="mt-6 text-slate-500">Carregando...</p>
        ) : (
          <>
            <TodoList
              todos={todos}
              onToggle={(id, completed) => updateTodo(id, { completed })}
              onEdit={(id, title) => updateTodo(id, { title })}
              onDelete={deleteTodo}
            />
            {hasMore && (
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="mt-4 w-full py-2 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50"
              >
                {loadingMore ? 'Carregando...' : 'Carregar mais'}
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
