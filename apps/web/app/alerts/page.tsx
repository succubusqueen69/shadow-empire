"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, createAlert, getAlerts, markAlertRead } from "../../lib/api";
import { createClient } from "../../lib/supabase/client";

export default function AlertsPage() {
  const router = useRouter();
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [type, setType] = useState("price");
  const [assetSymbol, setAssetSymbol] = useState("");
  const [body, setBody] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [userId, setUserId] = useState("");

  async function loadAlerts() {
    try {
      setLoading(true);
      setError("");
      const data = await getAlerts();
      setAlerts(data);
    } catch {
      setError("Failed to load alerts");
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
      await loadAlerts();
    };

    run();
  }, [router]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!body.trim() || !type.trim() || !userId) return;

    try {
      setSaving(true);
      setError("");

   await createAlert({
     user_id: userId,
     type: type.trim(),
     asset_symbol: assetSymbol.trim() || undefined,
     body: body.trim(),
     wallet_address: walletAddress.trim() || undefined,
   });

      setType("price");
      setAssetSymbol("");
      setBody("");
      setWalletAddress("");
      await loadAlerts();
    } catch {
      setError("Failed to create alert");
    } finally {
      setSaving(false);
    }
  }

  async function handleMarkRead(alertId: string) {
    try {
      await markAlertRead(alertId);
      await loadAlerts();
    } catch {
      setError("Failed to mark alert as read");
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold mb-2">Alerts</h1>
        <p className="text-zinc-400 mb-8">
          Create and review alert events.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-zinc-900 p-4 mb-8 grid gap-3"
        >
          <input
            type="text"
            placeholder="Type (price, wallet, signal, risk)"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <input
            type="text"
            placeholder="Asset symbol (optional)"
            value={assetSymbol}
            onChange={(e) => setAssetSymbol(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <textarea
            placeholder="Alert body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <input
            type="text"
            placeholder="Wallet address (optional)"
            value={walletAddress}
            onChange={(e) => setWalletAddress(e.target.value)}
            className="rounded-xl bg-zinc-950 border border-zinc-700 px-4 py-3 outline-none"
          />

          <button
            type="submit"
            disabled={saving}
            className="rounded-xl bg-white text-black px-5 py-3 font-semibold disabled:opacity-50"
          >
            {saving ? "Saving..." : "Create Alert"}
          </button>
        </form>

        {error ? (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-950 px-4 py-3 text-red-300">
            {error}
          </div>
        ) : null}

        {loading ? (
          <div className="text-zinc-400">Loading alerts...</div>
        ) : alerts.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
            No alerts yet.
          </div>
        ) : (
          <div className="grid gap-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl border border-zinc-800 bg-zinc-900 p-5 flex items-start justify-between gap-4"
              >
                <div>
                  <div className="font-semibold text-zinc-100">{alert.body}</div>
                  <div className="text-sm text-zinc-500 mt-2">
                    {alert.type}
                    {alert.asset_symbol ? ` • ${alert.asset_symbol}` : ""}
                  </div>
                  {alert.wallet_address ? (
                    <div className="text-xs text-zinc-500 break-all mt-1">
                      {alert.wallet_address}
                    </div>
                  ) : null}
                </div>

                {!alert.is_read ? (
                  <button
                    onClick={() => handleMarkRead(alert.id)}
                    className="rounded-xl border border-zinc-700 px-4 py-2 text-sm hover:bg-zinc-800"
                  >
                    Mark Read
                  </button>
                ) : (
                  <span className="text-xs text-zinc-500">Read</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}