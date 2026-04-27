"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getPaperPositions,
  createPaperPosition,
  type PaperPosition,
} from "../../lib/api";
import { createClient } from "../../lib/supabase/client";

export default function PaperTradingPage() {
  const router = useRouter();

  const [trades, setTrades] = useState<PaperPosition[]>([]);
  const [assetSymbol, setAssetSymbol] = useState("");
  const [side, setSide] = useState("buy");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  async function loadTrades(currentUserId?: string) {
    try {
      setLoading(true);
      setError("");
      const data = await getPaperPositions(currentUserId);
      setTrades(data);
    } catch (err) {
      setError("Failed to load paper trades");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const run = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setUserId(user.id);
      await loadTrades(user.id);
    };

    run();
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!assetSymbol.trim() || !quantity.trim() || !price.trim()) {
      setError("Please fill out all fields.");
      return;
    }

    if (!userId) {
      setError("User not found. Please log in again.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await createPaperPosition({
        user_id: userId,
        symbol: assetSymbol.trim().toUpperCase(),
        side,
        entry_price: Number(price),
        quantity: Number(quantity),
      });

      setAssetSymbol("");
      setSide("buy");
      setQuantity("");
      setPrice("");

      await loadTrades(userId);
    } catch (err) {
      setError("Failed to create paper trade");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-bold tracking-tight">Paper Trading</h1>
        <p className="mt-3 text-zinc-400">
          Simulate trades without using real funds.
        </p>

        <div className="mt-10 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              type="text"
              placeholder="Asset symbol"
              value={assetSymbol}
              onChange={(e) => setAssetSymbol(e.target.value)}
              className="rounded-2xl border border-zinc-800 bg-black px-4 py-4 text-white outline-none"
            />

            <select
              value={side}
              onChange={(e) => setSide(e.target.value)}
              className="rounded-2xl border border-zinc-800 bg-black px-4 py-4 text-white outline-none"
            >
              <option value="buy">buy</option>
              <option value="sell">sell</option>
            </select>

            <input
              type="number"
              step="any"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="rounded-2xl border border-zinc-800 bg-black px-4 py-4 text-white outline-none"
            />

            <input
              type="number"
              step="any"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="rounded-2xl border border-zinc-800 bg-black px-4 py-4 text-white outline-none"
            />

            <button
              type="submit"
              disabled={saving}
              className="rounded-2xl bg-white px-4 py-4 font-semibold text-black disabled:opacity-60"
            >
              {saving ? "Creating..." : "Create Paper Trade"}
            </button>
          </form>
        </div>

        {error ? (
          <div className="mt-8 rounded-2xl border border-red-900 bg-red-950 px-5 py-4 text-red-200">
            {error}
          </div>
        ) : null}

        <div className="mt-8 rounded-3xl border border-zinc-800 bg-zinc-950 p-6">
          <h2 className="text-2xl font-semibold">Open Positions</h2>

          {loading ? (
            <p className="mt-4 text-zinc-400">Loading paper trades...</p>
          ) : trades.length === 0 ? (
            <p className="mt-4 text-zinc-400">No paper trades yet.</p>
          ) : (
            <div className="mt-6 space-y-4">
              {trades.map((trade) => (
                <div
                  key={trade.id}
                  className="rounded-2xl border border-zinc-800 bg-black p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold">{trade.symbol}</p>
                      <p className="text-sm text-zinc-400">
                        {trade.side.toUpperCase()} · Qty {trade.quantity}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="font-medium">${trade.entry_price}</p>
                      <p className="text-sm text-zinc-400">
                        Status: {trade.status}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs text-zinc-500">
                    Opened: {new Date(trade.opened_at).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}