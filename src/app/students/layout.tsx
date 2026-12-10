import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toggle";

export const metadata: Metadata = { title: "Estudantes" };

export default function StudentsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-border bg-surface border-b">
        <div className="px-gutter mx-auto flex w-full max-w-5xl items-center justify-between gap-4 py-4">
          <Link
            href="/students"
            className="text-text focus-visible:outline-focus rounded-sm font-bold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            Avaliação Atitudinal
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-muted text-sm">Estudantes</span>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="px-gutter py-page mx-auto w-full max-w-5xl flex-1">
        {children}
      </main>
    </div>
  );
}
