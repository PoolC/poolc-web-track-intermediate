import { Outlet } from 'react-router-dom';
import { Header } from './header.tsx';

export function Layout() {
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <Header />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
