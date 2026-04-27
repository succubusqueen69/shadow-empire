"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Watchlist, createWatchlist, getWatchlists } from "../../lib/api";
import { createClient } from "../../lib/supabase/client";

export default function WatchlistsPage() {
  const router = useRouter();
  const [watchlists, setWatchlists] = useState<Watchlist[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  async function loadWatchlists() {
    try {
      setLoading(true);
      setError("");
      const data = await getWatchlists();
      setWatchlists(data);
    } catch {
      setError("Failed to load watchlists");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const result = await supabase.auth.getUser();
      const user = result.data.user;

      if (!user) {
        router.replace("/login");
        return;
      }

      setUserId(user.id);
      await loadWatchlists();
    };

    run();
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim() || !userId) return;

    try {
      setSaving(true);
      setError("");

      await createWatchlist({
        user_id: userId,
        name: name.trim(),
      });

      setName("");
      await loadWatchlists();
    } catch {
      setError("Failed to create watchlist");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-2">Watchlists</h1>
        <p className="text-zinc-400 mb-8">
          Track user-defined crypto watchlists.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-8 grid gap-3"
        >
          <input
            type="text"
            placeholder="Watchlist name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-white text-black px-5 py-3 font-semibold disabled:opacity-50"
          >
            {saving ? "Saving..." : "Create Watchlist"}
          </button>
        </form>

        {error ? (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-950 px-4 py-3 text-red-300">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="text-zinc-400">Loading watchlists...</div>
        ) : watchlists.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
            No watchlists yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {watchlists.map((watchlist) => (
              <div
                key={watchlist.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <div className="text-lg font-semibold">{watchlist.name}</div>
                <div className="text-sm text-zinc-500 mt-2">
                  {watchlist.created_at || "No timestamp"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}