"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";

export default function DashboardPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const result = await supabase.auth.getUser();
      const user = result.data.user;

      if (!user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? "");
      setLoading(false);
    };

    run();
  }, [router]);

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white p-8">
        <div className="text-zinc-400">Loading dashboard...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-zinc-400 mb-8">
          Welcome back{email ? `, ${email}` : ""}.
        </p>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="text-sm text-zinc-500">Watchlists</div>
            <div className="text-2xl font-bold mt-2">Live</div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="text-sm text-zinc-500">Wallet Monitoring</div>
            <div className="text-2xl font-bold mt-2">Live</div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="text-sm text-zinc-500">Alerts</div>
            <div className="text-2xl font-bold mt-2">Live</div>
          </div>

          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="text-sm text-zinc-500">Paper Trading</div>
            <div className="text-2xl font-bold mt-2">Live</div>
          </div>
        </div>
      </div>
    </main>
  );
}