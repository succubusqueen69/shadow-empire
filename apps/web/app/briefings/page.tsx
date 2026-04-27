"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getBriefings, createBriefing, type Briefing } from "../../lib/api";
import { createClient } from "../../lib/supabase/client";

export default function BriefingsPage() {
  const router = useRouter();
  const [briefings, setBriefings] = useState<Briefing[]>([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  async function loadBriefings() {
    try {
      setLoading(true);
      setError("");
      const data = await getBriefings();
      setBriefings(data);
    } catch {
      setError("Failed to load briefings");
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
      await loadBriefings();
    };

    run();
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!summary.trim() || !userId) return;

    try {
      setSaving(true);
      setError("");

      await createBriefing({
        user_id: userId,
        summary: summary.trim(),
      });

      setSummary("");
      await loadBriefings();
    } catch {
      setError("Failed to create briefing");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-2">Market Briefings</h1>
        <p className="text-zinc-400 mb-8">
          Store and review market briefings through the Shadow Empire API.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-8 grid gap-3"
        >
          <textarea
            placeholder="Write a market briefing..."
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            rows={5}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-white text-black px-5 py-3 font-semibold disabled:opacity-50"
          >
            {saving ? "Saving..." : "Create Briefing"}
          </button>
        </form>

        {error ? (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-950 px-4 py-3 text-red-300">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="text-zinc-400">Loading briefings...</div>
        ) : briefings.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
            No briefings yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {briefings.map((briefing) => (
              <div
                key={briefing.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <div className="text-sm text-zinc-500 mb-3">
                  {briefing.created_at || "No timestamp"}
                </div>
                <div className="whitespace-pre-wrap text-zinc-100">
                  {briefing.summary}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}