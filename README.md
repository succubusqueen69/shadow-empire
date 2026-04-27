# Shadow Empire Starter

A zero-budget starter monorepo for **Shadow Empire**.

## Stack
- Frontend: Next.js 14 + TypeScript + Tailwind
- Backend: FastAPI
- Auth/DB (planned): Supabase
- Deploy: Vercel (web), Render/Railway/local (API)

## Apps
- `apps/web` — public site + app shell
- `apps/api` — FastAPI backend

## Quick Start

### 1) Frontend
```bash
cd apps/web
npm install
npm run dev
```

### 2) Backend
```bash
cd apps/api
python -m venv .venv

# macOS / Linux
source .venv/bin/activate

# Windows PowerShell
# .venv\Scripts\Activate.ps1

pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend default:
- http://localhost:3000

Backend default:
- http://localhost:8000
- docs at http://localhost:8000/docs

## Initial Build Order
1. Run both apps locally
2. Edit landing page copy
3. Connect Supabase
5. Add auth
6. Add watchlists + wallets + alerts persistence
7. Add paper trading flows

## Environment Variables
See:
- `apps/web/.env.example`
- `apps/api/.env.example`

## Suggested First Tasks
- Wire up Supabase auth in the frontend
- Create DB tables from `docs/database-schema.md`
- Add API routes for watchlists, wallets, alerts, and paper trades
- Replace dashboard cards with live API data

## Notes
This starter is intentionally lean. It gives you:
- a brandable landing page
- a usable dashboard shell
- a FastAPI backend with health and production API endpoints
- a clean structure for growing into the full platform
