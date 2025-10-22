import * as React from "react";

export function TypographyShowcase() {
  return (
    <section className="space-y-4">
      <h2 className="text-xl font-semibold">Typography</h2>
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold">Heading 1 / Display</h1>
        <h2 className="text-2xl font-bold">Heading 2</h2>
        <h3 className="text-xl font-semibold">Heading 3</h3>
        <p className="text-base text-zinc-700 dark:text-zinc-300">
          Body text — This is an example of paragraph text and how the theme affects
          foreground color and readability.
        </p>
        <small className="text-sm text-zinc-500 dark:text-zinc-400">Small / caption text</small>
      </div>
    </section>
  );
}
