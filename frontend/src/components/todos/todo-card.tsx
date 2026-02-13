import { useState } from 'react';
import { useUpdateTodo, useDeleteTodo } from '@/hooks/use-todos.ts';
import { useAuth } from '@/lib/auth.tsx';
import type { Todo, TodoStatus } from '@/types/todo.ts';
import { Trash2, Edit2, Check, X, User } from 'lucide-react';

const statusConfig: Record<TodoStatus, { label: string; color: string }> = {
  PENDING: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  IN_PROGRESS: { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
  COMPLETED: { label: 'Completed', color: 'bg-green-100 text-green-800' },
};

export function TodoCard({ todo }: { todo: Todo }) {
  const { user } = useAuth();
  const updateTodo = useUpdateTodo();
  const deleteTodo = useDeleteTodo();
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');

  const isOwner = user && todo.userId === user.id;
  const status = statusConfig[todo.status];

  const handleStatusChange = async (newStatus: TodoStatus) => {
    await updateTodo.mutateAsync({ id: todo.id, data: { status: newStatus } });
  };

  const handleSave = async () => {
    await updateTodo.mutateAsync({
      id: todo.id,
      data: { title: title.trim(), description: description.trim() || undefined },
    });
    setEditing(false);
  };

  const handleDelete = async () => {
    if (confirm('Delete this todo?')) {
      await deleteTodo.mutateAsync(todo.id);
    }
  };

  return (
    <div className="rounded-lg border border-[hsl(var(--border))] bg-white p-4 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          {editing ? (
            <div className="space-y-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-md border border-[hsl(var(--input))] px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
              />
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full rounded-md border border-[hsl(var(--input))] px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] resize-none"
              />
              <div className="flex gap-1">
                <button onClick={handleSave} className="rounded p-1 text-green-600 hover:bg-green-50 cursor-pointer bg-transparent border-none">
                  <Check className="h-4 w-4" />
                </button>
                <button onClick={() => { setEditing(false); setTitle(todo.title); setDescription(todo.description || ''); }} className="rounded p-1 text-red-600 hover:bg-red-50 cursor-pointer bg-transparent border-none">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <>
              <h3 className={`font-medium ${todo.status === 'COMPLETED' ? 'line-through text-[hsl(var(--muted-foreground))]' : ''}`}>
                {todo.title}
              </h3>
              {todo.description && (
                <p className="mt-1 text-sm text-[hsl(var(--muted-foreground))]">{todo.description}</p>
              )}
            </>
          )}
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <select
            value={todo.status}
            onChange={(e) => handleStatusChange(e.target.value as TodoStatus)}
            disabled={!isOwner}
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${status.color} border-none cursor-pointer disabled:cursor-default`}
          >
            <option value="PENDING">Pending</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>

          {isOwner && !editing && (
            <>
              <button onClick={() => setEditing(true)} className="rounded p-1 text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] cursor-pointer bg-transparent border-none">
                <Edit2 className="h-4 w-4" />
              </button>
              <button onClick={handleDelete} className="rounded p-1 text-[hsl(var(--destructive))] hover:bg-red-50 cursor-pointer bg-transparent border-none">
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))]">
        <div className="flex items-center gap-1">
          <User className="h-3 w-3" />
          {todo.user.name}
        </div>
        <span>{new Date(todo.createdAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
}
