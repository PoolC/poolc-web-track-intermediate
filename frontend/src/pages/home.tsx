import { TodoList } from '@/components/todos/todo-list.tsx';

export function HomePage() {
  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold">My Todos</h1>
      <TodoList />
    </div>
  );
}
