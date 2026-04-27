"use client";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8000";

// ---------- Types ----------

export interface Watchlist {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}

export interface WatchlistAsset {
  id: string;
  watchlist_id: string;
  symbol: string;
  added_at: string;
}

export interface TrackedWallet {
  id: string;
  user_id: string;
  address: string;
  label: string;
  chain: string;
  created_at: string;
}

export interface Alert {
  id: string;
  user_id: string;
  type: string;
  title: string;
  body: string;
  asset_symbol: string | null;
  wallet_address: string | null;
  is_read: boolean;
  created_at: string;
}

export interface Briefing {
  id: string;
  user_id: string | null;
  summary: string;
  created_at: string;
}

export interface PaperPosition {
  id: string;
  user_id: string | null;
  symbol: string;
  side: string;
  entry_price: number;
  exit_price: number | null;
  quantity: number;
  status: string;
  opened_at: string;
  closed_at: string | null;
}

// ---------- Request payloads ----------

export interface CreateWatchlistParams {
  user_id: string;
  name: string;
}

export interface CreateWalletParams {
  user_id: string;
  address: string;
  label: string;
  chain: string;
}

export interface CreateAlertParams {
  user_id: string;
  type: string;
  title: string;
  body: string;
  asset_symbol?: string | null;
  wallet_address?: string | null;
}

export interface CreateBriefingParams {
  user_id?: string | null;
  summary: string;
}

export interface CreatePaperPositionParams {
  user_id?: string | null;
  symbol: string;
  side: string;
  entry_price: number;
  quantity: number;
}

export interface ClosePaperPositionParams {
  exit_price: number;
}

// ---------- Helpers ----------

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed with status ${res.status}`);
  }

  return res.json();
}

// ---------- Watchlists ----------

export async function getWatchlists(userId?: string): Promise<Watchlist[]> {
  const url = userId
    ? `${API_BASE_URL}/watchlists?user_id=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/watchlists`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return handleResponse<Watchlist[]>(res);
}

export async function createWatchlist(
  params: CreateWatchlistParams,
): Promise<Watchlist> {
  const res = await fetch(`${API_BASE_URL}/watchlists`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<Watchlist>(res);
}

export async function deleteWatchlist(watchlistId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/watchlists/${watchlistId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete watchlist`);
  }
}

// ---------- Wallets ----------

export async function getWallets(userId?: string): Promise<TrackedWallet[]> {
  const url = userId
    ? `${API_BASE_URL}/wallets?user_id=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/wallets`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return handleResponse<TrackedWallet[]>(res);
}

export async function createWallet(
  params: CreateWalletParams,
): Promise<TrackedWallet> {
  const res = await fetch(`${API_BASE_URL}/wallets`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<TrackedWallet>(res);
}

export async function deleteWallet(walletId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/wallets/${walletId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete wallet`);
  }
}

// ---------- Alerts ----------

export async function getAlerts(userId?: string): Promise<Alert[]> {
  const url = userId
    ? `${API_BASE_URL}/alerts?user_id=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/alerts`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return handleResponse<Alert[]>(res);
}

export async function createAlert(params: CreateAlertParams): Promise<Alert> {
  const res = await fetch(`${API_BASE_URL}/alerts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<Alert>(res);
}

export async function markAlertRead(alertId: string): Promise<Alert> {
  const res = await fetch(`${API_BASE_URL}/alerts/${alertId}/read`, {
    method: "PATCH",
  });

  return handleResponse<Alert>(res);
}

export async function deleteAlert(alertId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/alerts/${alertId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete alert`);
  }
}

// ---------- Briefings ----------

export async function getBriefings(userId?: string | null): Promise<Briefing[]> {
  const url = userId
    ? `${API_BASE_URL}/briefings?user_id=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/briefings`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return handleResponse<Briefing[]>(res);
}

export async function createBriefing(
  params: CreateBriefingParams,
): Promise<Briefing> {
  const res = await fetch(`${API_BASE_URL}/briefings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<Briefing>(res);
}

export async function deleteBriefing(briefingId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/briefings/${briefingId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete briefing`);
  }
}

// ---------- Paper Positions ----------

export async function getPaperPositions(
  userId?: string | null,
): Promise<PaperPosition[]> {
  const url = userId
    ? `${API_BASE_URL}/paper-positions?user_id=${encodeURIComponent(userId)}`
    : `${API_BASE_URL}/paper-positions`;

  const res = await fetch(url, {
    cache: "no-store",
  });

  return handleResponse<PaperPosition[]>(res);
}

export async function createPaperPosition(
  params: CreatePaperPositionParams,
): Promise<PaperPosition> {
  const res = await fetch(`${API_BASE_URL}/paper-positions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<PaperPosition>(res);
}

export async function closePaperPosition(
  positionId: string,
  params: ClosePaperPositionParams,
): Promise<PaperPosition> {
  const res = await fetch(`${API_BASE_URL}/paper-positions/${positionId}/close`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(params),
  });

  return handleResponse<PaperPosition>(res);
}

export async function deletePaperPosition(positionId: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/paper-positions/${positionId}`, {
    method: "DELETE",
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Failed to delete paper position`);
  }
}