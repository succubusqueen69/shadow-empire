"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../lib/supabase/client";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const result = await supabase.auth.getUser();

      if (result.data.user) {
        router.replace("/dashboard");
      } else {
        router.replace("/login");
      }
    };

    run();
  }, [router]);

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-zinc-400">Loading...</div>
    </main>
  );
}