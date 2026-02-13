import { useTodoStats } from '@/hooks/use-todos.ts';
import { CheckCircle, Clock, Loader2 } from 'lucide-react';

export function TodoStats() {
  const { data, isLoading } = useTodoStats();

  if (isLoading) return <div className="text-sm text-[hsl(var(--muted-foreground))]">Loading stats...</div>;

  const stats = data?.data;
  if (!stats) return null;

  const items = [
    { label: 'Total', value: stats.total, icon: null, color: 'bg-gray-100' },
    { label: 'Pending', value: stats.pending || 0, icon: Clock, color: 'bg-yellow-50' },
    { label: 'In Progress', value: stats.inProgress || 0, icon: Loader2, color: 'bg-blue-50' },
    { label: 'Completed', value: stats.completed || 0, icon: CheckCircle, color: 'bg-green-50' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {items.map((item) => (
        <div key={item.label} className={`rounded-lg ${item.color} p-3`}>
          <div className="flex items-center gap-1.5">
            {item.icon && <item.icon className="h-4 w-4 text-[hsl(var(--muted-foreground))]" />}
            <span className="text-xs text-[hsl(var(--muted-foreground))]">{item.label}</span>
          </div>
          <p className="mt-1 text-2xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
