import { ReactNode } from "react";
import { Nav } from "./nav";

export function DashboardShell({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Nav />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-zinc-400">
            Shadow Empire dashboard connected to live backend services.
          </p>
        </div>
        {children}
      </main>
    </div>
  );
}
