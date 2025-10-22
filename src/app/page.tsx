import { Button } from "@/components/ui/button";
import { LogIn, UserPlus } from "lucide-react";
import { auth0 } from "@/lib/auth0";
import { ThemeToggle } from "@/components/theme-toggle";

export default async function Home() {
  const session = await auth0.getSession();

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] my-auto gap-4">
        <h2 className="text-xl">You are not logged in</h2>
        <div className="flex gap-4">
          <Button asChild variant="default" size="default">
            <a href="/auth/login" className="flex items-center gap-2">
              <LogIn />
              <span>Login</span>
            </a>
          </Button>
          <Button asChild variant="default" size="default">
            <a href="/auth/login?screen_hint=signup">
              <UserPlus />
              <span>Sign up</span>
            </a>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] my-auto gap-4">
      <h2 className="text-xl">Welcome, {session.user.name || session.user.email}!</h2>
      <p className="text-center text-zinc-700 dark:text-zinc-300">
        You are logged in to the Auth0 Agentic AI App.
      </p>
      <Button asChild variant="default" size="default">
        <a href="/auth/logout" className="flex items-center gap-2">
          <LogIn className="rotate-180" />
          <span>Logout</span>
        </a>
      </Button>

      <ThemeToggle />
    </div>
  );
}
