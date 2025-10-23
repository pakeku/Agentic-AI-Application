import React from 'react';
import { auth0 } from '@/lib/auth0';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default async function Navbar() {
  const session = await auth0.getSession();

  return (
    <header className="w-full border-b bg-white/50 dark:bg-black/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/" className="font-semibold text-lg">Agentic AI</Link>
          <nav className="hidden sm:flex gap-2">
            <Link href="/feedback" className="text-sm text-zinc-700 dark:text-zinc-300">Feedback</Link>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {session ? (
            <>
              <div className="text-sm text-zinc-700 dark:text-zinc-300">{session.user.name || session.user.email}</div>
              <Button asChild variant="ghost" size="sm">
                <Link href="/auth/logout">Logout</Link>
              </Button>
            </>
          ) : (
            <Button asChild variant="default" size="sm">
              <Link href="/auth/login">Login</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
