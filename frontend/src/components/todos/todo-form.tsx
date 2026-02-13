import { useState, type FormEvent } from 'react';
import { useCreateTodo } from '@/hooks/use-todos.ts';
import { Plus } from 'lucide-react';

export function TodoForm() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const createTodo = useCreateTodo();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await createTodo.mutateAsync({
        title: title.trim(),
        description: description.trim() || undefined,
      });
      setTitle('');
      setDescription('');
      setIsOpen(false);
    } catch {
      // error handled by React Query
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[hsl(var(--border))] py-3 text-sm text-[hsl(var(--muted-foreground))] hover:border-[hsl(var(--primary))] hover:text-[hsl(var(--primary))] cursor-pointer bg-transparent transition-colors"
      >
        <Plus className="h-4 w-4" />
        Add New Todo
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-[hsl(var(--border))] bg-white p-4 space-y-3">
      <input
        type="text"
        placeholder="Todo title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
        required
        maxLength={100}
        className="w-full rounded-md border border-[hsl(var(--input))] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))]"
      />
      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={2}
        maxLength={500}
        className="w-full rounded-md border border-[hsl(var(--input))] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] resize-none"
      />
      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="rounded-md px-3 py-1.5 text-sm hover:bg-[hsl(var(--accent))] cursor-pointer bg-transparent border border-[hsl(var(--border))]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={createTodo.isPending || !title.trim()}
          className="rounded-md bg-[hsl(var(--primary))] px-3 py-1.5 text-sm text-[hsl(var(--primary-foreground))] hover:opacity-90 disabled:opacity-50 cursor-pointer border-none"
        >
          {createTodo.isPending ? 'Creating...' : 'Create'}
        </button>
      </div>
    </form>
  );
}
