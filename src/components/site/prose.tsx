import type { ReactNode } from "react";

/** The reading column for the archive's pages (articles, series, tags). */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="prose-page">
      <div className="x:container x:px-4 x:prose x:max-md:prose-sm x:dark:prose-invert" data-pagefind-body>
        {children}
      </div>
    </div>
  );
}
