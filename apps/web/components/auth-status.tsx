"use client";

import { useEffect, useState } from "react";
import { signOut } from "../lib/auth";
import { createClient } from "../lib/supabase/client";

export default function AuthStatus() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getUser().then((result) => {
      setEmail(result.data.user?.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    await signOut();
    window.location.href = "/login";
  }

  if (!email) return null;

  return (
    <div className="ml-auto flex items-center gap-3 text-sm text-zinc-400">
      <span>{email}</span>
      <button
        onClick={handleLogout}
        className="rounded-lg border border-zinc-700 px-3 py-1 hover:bg-zinc-800"
      >
        Logout
      </button>
    </div>
  );
}