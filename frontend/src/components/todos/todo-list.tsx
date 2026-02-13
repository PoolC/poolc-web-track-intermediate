import { useState, useMemo } from 'react';
import { useTodos } from '@/hooks/use-todos.ts';
import { useAuth } from '@/lib/auth.tsx';
import { TodoCard } from './todo-card.tsx';
import { TodoForm } from './todo-form.tsx';
import { TodoFilters } from './todo-filters.tsx';
import { TodoStats } from './todo-stats.tsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { TodoStatus, TodoQueryParams } from '@/types/todo.ts';

export function TodoList() {
  const { isAuthenticated } = useAuth();
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<TodoStatus | ''>('');

  const params: TodoQueryParams = useMemo(
    () => ({
      page,
      limit: 10,
      ...(status && { status }),
    }),
    [page, status]
  );

  const { data, isLoading, error } = useTodos(params);

  const handleStatusChange = (value: TodoStatus | '') => {
    setStatus(value);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <TodoStats />

      {isAuthenticated && <TodoForm />}

      <TodoFilters
        status={status}
        onStatusChange={handleStatusChange}
      />

      {isLoading && (
        <div className="py-8 text-center text-[hsl(var(--muted-foreground))]">Loading todos...</div>
      )}

      {error && (
        <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
          Failed to load todos
        </div>
      )}

      {data && (
        <>
          {data.data.length === 0 ? (
            <div className="py-12 text-center text-[hsl(var(--muted-foreground))]">
              No todos found
            </div>
          ) : (
            <div className="space-y-3">
              {data.data.map((todo) => (
                <TodoCard key={todo.id} todo={todo} />
              ))}
            </div>
          )}

          {data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-4 pt-4">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={data.pagination.page <= 1}
                className="flex items-center gap-1 rounded-md border border-[hsl(var(--border))] px-3 py-1.5 text-sm disabled:opacity-50 cursor-pointer bg-white hover:bg-[hsl(var(--accent))]"
              >
                <ChevronLeft className="h-4 w-4" /> Prev
              </button>
              <span className="text-sm text-[hsl(var(--muted-foreground))]">
                Page {data.pagination.page} of {data.pagination.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={data.pagination.page >= data.pagination.totalPages}
                className="flex items-center gap-1 rounded-md border border-[hsl(var(--border))] px-3 py-1.5 text-sm disabled:opacity-50 cursor-pointer bg-white hover:bg-[hsl(var(--accent))]"
              >
                Next <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
