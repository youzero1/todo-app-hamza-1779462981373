import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import FilterBar from '@/components/FilterBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { makeId } from '@/lib/id';
import type { Todo, Filter } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos.v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  const addTodo = (text: string) => {
    const todo: Todo = {
      id: makeId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [todo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.completed));
  };

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const activeCount = todos.filter((t) => !t.completed).length;
  const completedCount = todos.length - activeCount;

  return (
    <div className="min-h-full py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 mb-3">
            <CheckCircle2 className="text-brand" size={32} />
            <h1 className="text-3xl font-bold text-slate-800">My Todos</h1>
          </div>
          <p className="text-slate-500">Stay focused, get things done.</p>
        </header>

        <div className="bg-white/60 backdrop-blur rounded-2xl shadow-sm border border-slate-200 p-5 space-y-5">
          <TodoInput onAdd={addTodo} />

          {todos.length > 0 && (
            <FilterBar
              filter={filter}
              setFilter={setFilter}
              activeCount={activeCount}
              completedCount={completedCount}
              onClearCompleted={clearCompleted}
            />
          )}

          {filtered.length === 0 ? (
            <div className="py-12 text-center text-slate-400">
              {todos.length === 0 ? (
                <>
                  <p className="text-lg font-medium mb-1">No todos yet</p>
                  <p className="text-sm">Add your first task above to get started.</p>
                </>
              ) : (
                <p>No {filter} todos.</p>
              )}
            </div>
          ) : (
            <ul className="space-y-2">
              {filtered.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          )}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          Double-click a todo to edit. Data is saved locally in your browser.
        </p>
      </div>
    </div>
  );
}
