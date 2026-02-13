import { Link } from 'react-router-dom';
import { useAuth } from '@/lib/auth.tsx';
import { LogOut, CheckSquare, User } from 'lucide-react';

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <header className="border-b border-[hsl(var(--border))] bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg no-underline text-[hsl(var(--foreground))]">
          <CheckSquare className="h-6 w-6" />
          TODO App
        </Link>

        <nav className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="flex items-center gap-1 text-sm text-[hsl(var(--muted-foreground))]">
                <User className="h-4 w-4" />
                {user?.name}
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-1 rounded-md px-3 py-1.5 text-sm text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] cursor-pointer border-none bg-transparent"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-md px-3 py-1.5 text-sm text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] no-underline"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-md bg-[hsl(var(--primary))] px-3 py-1.5 text-sm text-[hsl(var(--primary-foreground))] hover:opacity-90 no-underline"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
