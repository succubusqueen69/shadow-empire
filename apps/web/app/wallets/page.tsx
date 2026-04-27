"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Wallet, createWallet, getWallets } from "../../lib/api";
import { createClient } from "../../lib/supabase/client";

export default function WalletsPage() {
  const router = useRouter();
  const [wallets, setWallets] = useState<Wallet[]>([]);
  const [address, setAddress] = useState("");
  const [label, setLabel] = useState("");
  const [chain, setChain] = useState("ethereum");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  async function loadWallets() {
    try {
      setLoading(true);
      setError("");
      const data = await getWallets();
      setWallets(data);
    } catch {
      setError("Failed to load wallets");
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
      await loadWallets();
    };

    run();
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!address.trim() || !label.trim() || !chain.trim() || !userId) return;

    try {
      setSaving(true);
      setError("");

      await createWallet({
        user_id: userId,
        address: address.trim(),
        label: label.trim(),
        chain: chain.trim(),
      });

      setAddress("");
      setLabel("");
      setChain("ethereum");
      await loadWallets();
    } catch {
      setError("Failed to create wallet");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold mb-2">Wallets</h1>
        <p className="text-zinc-400 mb-8">
          Track connected wallet addresses for monitoring and analytics.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-8 grid gap-3"
        >
          <input
            type="text"
            placeholder="Wallet address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <input
            type="text"
            placeholder="Label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <input
            type="text"
            placeholder="Chain"
            value={chain}
            onChange={(e) => setChain(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-white text-black px-5 py-3 font-semibold disabled:opacity-50"
          >
            {saving ? "Saving..." : "Add Wallet"}
          </button>
        </form>

        {error ? (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-950 px-4 py-3 text-red-300">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="text-zinc-400">Loading wallets...</div>
        ) : wallets.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
            No wallets yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {wallets.map((wallet) => (
              <div
                key={wallet.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5"
              >
                <div className="text-lg font-semibold">{wallet.label}</div>
                <div className="text-sm text-zinc-400 mt-2 break-all">
                  {wallet.address}
                </div>
                <div className="text-sm text-zinc-500 mt-2">
                  {wallet.chain} • {wallet.created_at || "No timestamp"}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}