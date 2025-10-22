import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { TypographyShowcase } from "@/components/typography-showcase";
import { ComponentsShowcase } from "@/components/components-showcase";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl space-y-8 rounded-md bg-white p-12 text-black dark:bg-zinc-900 dark:text-zinc-50">
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-semibold">Hello, world 👋</h1>
            <ThemeToggle />
          </div>
          <Image src="/next.svg" alt="Next.js logo" width={56} height={12} className="dark:invert" />
        </header>

        <section className="space-y-4">
          <p className="text-lg">
            Welcome to the starter app. This page demonstrates the project theme (light/dark)
            and shows a sample component from the local shadcn-style component library.
          </p>

          <ul className="list-disc pl-5 text-zinc-600 dark:text-zinc-300">
            <li>Theme: uses Tailwind CSS with light and dark modes via the <code>dark</code> class</li>
            <li>
              shadcn/ui components are in <code>src/components/ui</code> (e.g. <code>Button</code>) — see the docs at{' '}
              <a className="font-medium text-primary underline" href="https://ui.shadcn.com/docs" target="_blank" rel="noreferrer">https://ui.shadcn.com/docs</a>
            </li>
            <li>Try toggling your OS or site theme to see dark mode styles.</li>
          </ul>
        </section>

        <TypographyShowcase />

        <ComponentsShowcase />

        <footer className="text-sm text-zinc-500 dark:text-zinc-400">
          Built with shadcn-style components and Next.js. No external MCP server access is required to use the local components.
        </footer>
      </main>
    </div>
  );
}
