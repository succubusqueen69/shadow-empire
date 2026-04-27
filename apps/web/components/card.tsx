import { ReactNode } from "react";

type CardProps = {
  title: string;
  children: ReactNode;
};

export function Card({ title, children }: CardProps) {
  return (
    <section className="rounded-2xl border border-white/10 bg-zinc-950 p-5 shadow-sm">
      <div className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-400">
        {title}
      </div>
      <div>{children}</div>
    </section>
  );
}
