import React from 'react';
import TodoItem from './TodoItem';

export default function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    return <p className="mt-6 text-slate-500">Nenhuma tarefa. Adicione uma acima.</p>;
  }

  return (
    <div className="mt-4 max-h-[60vh] overflow-y-auto pr-1">
      <ul className="space-y-2">
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}
