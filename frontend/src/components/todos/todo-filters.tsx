import type { TodoStatus } from '@/types/todo.ts';

interface TodoFiltersProps {
  status: TodoStatus | '';
  onStatusChange: (value: TodoStatus | '') => void;
}

export function TodoFilters({
  status,
  onStatusChange,
}: TodoFiltersProps) {
  return (
    <div className="flex flex-wrap gap-3">
      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value as TodoStatus | '')}
        className="rounded-md border border-[hsl(var(--input))] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] bg-white"
      >
        <option value="">All Status</option>
        <option value="PENDING">Pending</option>
        <option value="IN_PROGRESS">In Progress</option>
        <option value="COMPLETED">Completed</option>
      </select>
    </div>
  );
}
