# Project Context & Agent Memory (`context.md`)
> **Single Source of Truth** for maintaining memory, technical context, architectural state, and ongoing history for the **TirthaSahayak** project across sessions.

---

## 📌 Project Overview
- **Project Name**: TirthaSahayak (తీర్థసహాయక్ / तीर्थसहायक)
- **Tagline**: *Plan • Pray • Proceed*
- **Description**: A smart pilgrim companion platform for South Indian temple visits across Andhra Pradesh and Telangana (36 verified/curated shrines including Tirumala Balaji, Kanipakam, Srikalahasti, Srisailam, Simhachalam, Yadagirigutta, and more). Combines real-time IST opening status, geolocation-based Haversine distance sorting, live queue sensing, seva booking, satram/hotel lodging, pilgrim cabs, curated pilgrimage circuits, and rich cultural immersion (multilingual search, virtual darshan, synthesized temple bells).
- **Repository Root**: Workspace root (`hyderabad-project/`, portable via relative paths & `$PSScriptRoot`)

---

## 💻 Tech Stack & Runtime Environment

| Layer | Technology | Details / Versions |
| :--- | :--- | :--- |
| **Operating System** | Windows 11 / PowerShell | Environment variables and script paths use `$PSScriptRoot` |
| **Node.js Runtime** | Node v24.18.0, npm 11.16.0 | Handles frontend compilation, SSR, and API proxying |
| **Frontend Framework** | Next.js 16.4.6 (App Router) | Webpack bundler, React 19.3.0, TypeScript 5.x |
| **Styling** | Tailwind CSS v4.3.3 | `@tailwindcss/postcss` with custom saffron/terracotta theme variables |
| **Icons & Audio** | Lucide React + Web Audio API | Zero-asset harmonic bronze bell synthesizer (`audio.ts`) |
| **Backend Framework** | Python FastAPI (Python 3.14.6) | Asynchronous ASGI, Uvicorn 0.28+, Pydantic v2 |
| **Local Ports** | Frontend: `3000` \| Backend: `8000` | Next.js proxies `/api/*` to `http://127.0.0.1:8000/api/*` |

---

## 📂 Codebase Directory Topology

```
hyderabad-project/
├── rules.md                        # Coding agent rules (permissions, expectations, modularity)
├── context.md                      # Persistent project memory and context (this file)
├── design.md                       # Design system rules, palettes, standards, and change logs
├── architecture.md                # System architecture, data flow, component hierarchy & networking
├── README.md                       # Project overview and running instructions
├── start.ps1                       # Automated Windows launcher (Venv setup + Backend + Frontend)
├── backend/
│   ├── main.py                     # FastAPI v2.0.0 server, Pydantic v2 schemas, routes & mock sevas/stays/cabs
│   ├── temples_data.py             # Shared master JSON loader, Haversine distance, IST status & query matcher
│   └── requirements.txt            # Python dependencies (fastapi, uvicorn[standard], pydantic)
└── frontend/
    ├── next.config.ts              # Reverse proxy (/api/:path* -> :8000) & ngrok/ALLOWED_DEV_ORIGINS config
    ├── package.json                # Frontend dependencies and run scripts
    ├── tsconfig.json               # TypeScript configuration
    └── src/
        ├── app/
        │   ├── globals.css         # CSS theme variables, fonts, and scrollbar utilities
        │   ├── layout.tsx          # Root HTML layout and metadata
        │   └── page.tsx            # Main stateful screen coordinator (mobile + desktop + geolocation)
        ├── components/
        │   ├── BottomNav.tsx       # Mobile bottom navigation tabs (Home, Temples, Sevas, Stays, Cabs)
        │   ├── CabsCard.tsx        # Cabs preview widget
        │   ├── CircuitsTabScreen.tsx # Curated multi-temple Pilgrimage Circuits itineraries
        │   ├── DesktopHeader.tsx   # Sticky desktop top bar with global search, GPS status & bell chime
        │   ├── DesktopHome.tsx     # Full-width desktop Sacred Dashboard & quick-glance widgets
        │   ├── DesktopSidebar.tsx  # Collapsible desktop navigation sidebar (incl. Circuits & Crowd)
        │   ├── Drawers.tsx         # Notification drawer & Helpline/Dress-code drawer
        │   ├── FamousTemplesCarousel.tsx # Horizontal snap-slider for nearby temples
        │   ├── FeaturedTempleCard.tsx # Detailed card for top temple (Tirumala Balaji)
        │   ├── MobileFrame.tsx     # Responsive wrapper (iPhone 16 Pro chassis on mobile, full-width on md+)
        │   ├── PilgrimHero.tsx     # Hero banner, search bar & quick counters
        │   ├── PilgrimViews.tsx    # Live Crowd modal & Seva booking modal
        │   ├── SmartPilgrimCards.tsx # Satram, Hotel, and Queue highlight grid
        │   ├── TabScreens.tsx      # Tab views (Temples, Sevas, Stays, Cabs & re-exported Circuits)
        │   ├── TirthaHeader.tsx    # Mobile brand bar, Gopuram logo, Menu & Notification bell
        │   └── VirtualDarshanModal.tsx # Interactive darshan modal with bell chime & image attribution
        ├── data/
        │   ├── temples_master.json # Single-source-of-truth dataset (36 temples & managing organizations)
        │   ├── templesMaster.ts    # Client-side Haversine, IST opening status, categories & SVG fallback
        │   └── templeImages.ts     # Verified Wikimedia Commons image URLs, licences & attribution metadata
        ├── services/
        │   └── api.ts              # API fetch functions with quickFetch timeout & fallback data
        ├── types/
        │   └── index.ts            # Shared TypeScript contracts (TempleItem, Coordinates, OpeningStatus, etc.)
        └── utils/
            └── audio.ts            # Web Audio API 5-harmonic brass bell synthesizer
```

---

## 🌐 API & Data Contracts

All backend routes are prefixed with `/api` and auto-documented via Swagger at `http://127.0.0.1:8000/docs` (FastAPI `v2.0.0`):

1. `GET /` — Health check & server status.
2. `GET /api/organizations` — Managing temple authorities/trusts from `temples_master.json`.
3. `GET /api/temples/nearby?lat={lat}&lon={lon}&q={query}&category={cat}` — Nearby temples enriched with live IST `opening_status` (`open`, `closed`, `unverified`) and Haversine `distance_km` (sorted by distance when `lat`/`lon` are provided), with search across English, Telugu, Hindi, aliases, deity, town, or district, plus deity `category` filtering.
4. `GET /api/temples/{temple_id}?lat={lat}&lon={lon}` — Detailed temple record with `verification_status`, `coordinates`, `managing_authority`, and optional Haversine distance.
5. `GET /api/sevas?temple_id={id}` — Available sevas, timings, and ticket prices.
6. `GET /api/stays?temple_id={id}&stay_type={type}` — Free satrams, cottages, and verified budget hotels.
7. `GET /api/cabs` — Pilgrim taxi operators, vehicle types, capacity, and rate/km.
8. `GET /api/crowd/{temple_id}` — Live queue wait times, compartments full, and best time to visit (returns `Unavailable` cleanly when `crowd_level` is not connected for a temple).
9. `POST /api/book` — Instant booking generator returning unique ticket ID (`TS-<timestamp>`).

---

## 🛠️ Key Architectural Decisions & Historical Fixes

1. **Fixed Path Portability**:
   - Replaced all legacy hardcoded `d:\Hyderabad` paths in `start.ps1` and `README.md` with dynamic `$PSScriptRoot` references so the project runs on any drive or directory.
2. **Created `backend/requirements.txt`**:
   - Added explicit version pins for `fastapi`, `uvicorn[standard]`, and `pydantic`.
3. **Dual-Layer Offline Fallback**:
   - `frontend/src/services/api.ts` maintains rich fallback arrays (`FALLBACK_TEMPLES`, `FALLBACK_SEVAS`, `FALLBACK_STAYS`, `FALLBACK_CABS`). If the FastAPI backend is down, the frontend seamlessly renders mock data without throwing UI crashes.
4. **Prevented Mobile Network Hang (`quickFetch`)**:
   - Next.js rewrites to an inactive backend would cause mobile browsers to hang for 30–60 seconds on initial load. Implemented `quickFetch` with an `AbortController` timeout (2500ms). If the backend doesn't respond in 2.5s, it falls back immediately.
5. **Auto IP Detection for Mobile Testing**:
   - Removed `-H 0.0.0.0` from `package.json` scripts so Next.js automatically detects the laptop's Wi-Fi IPv4 address (`10.206.137.152`) and prints the actual phone link.
   - Enhanced `start.ps1` to detect and print the phone URL explicitly.
6. **Header Top Padding Adjusted**:
   - Increased top spacing in `TirthaHeader.tsx` to `pt-6 sm:pt-7` (24–28px) so the menu icon and bell badge do not collide with the curved screen border or phone status bar.
7. **CORS Flexibility for LAN**:
   - Configured `allow_origin_regex=r".*"` with `allow_credentials=True` in `backend/main.py` so mobile devices on any local network subnet (10.x, 192.168.x, 172.x) can connect.
8. **Unified Master Temple Dataset (`temples_master.json`)**:
   - Consolidated 36 temples and managing organizations into `frontend/src/data/temples_master.json` as the single source of truth shared by both `backend/temples_data.py` and `frontend/src/data/templesMaster.ts`.
   - Added `verification_status` (`verified`, `pending_verification`, `needs_confirmation`), multilingual names (`telugu_name`, `hindi_name`), `aliases`, and `coordinates`.
9. **Real-Time IST Opening Status & Haversine Geolocation**:
   - Both `backend/temples_data.py` and `frontend/src/data/templesMaster.ts` compute `is_open` / `opening_status` (`open`, `closed`, `unverified`) against IST (`UTC+05:30`) instead of hardcoding open states.
   - `frontend/src/app/page.tsx` requests `navigator.geolocation` on mount and passes `userCoords` to compute/sort Haversine `distance_km` without fabricating distances if permission is denied.
10. **Adaptive Desktop Layout & Pilgrimage Circuits**:
    - `MobileFrame.tsx` preserves the iPhone 16 Pro chassis on mobile (`< md`) while expanding to a full-width desktop shell (`md+`) with `DesktopSidebar.tsx` (collapsible), `DesktopHeader.tsx` (sticky search + GPS indicator), and `DesktopHome.tsx` (Sacred Dashboard).
    - Added `CircuitsTabScreen.tsx` (`circuits` tab) for curated multi-temple itineraries (Tirupati Divine Triad, Nallamala & Rayalaseema Sacred Trail, Coastal Andhra Shakti & Narasimha Circuit).
11. **Verified Wikimedia Attribution & Offline SVG Fallback**:
    - `frontend/src/data/templeImages.ts` tracks Wikimedia Commons image URLs, creators, licences, and attribution metadata, with an inline SVG `FALLBACK_TEMPLE_IMAGE` on image load failure.
12. **Dev Tunneling Support (`allowedDevOrigins`)**:
    - `frontend/next.config.ts` sets `devIndicators: false` and allows `*.ngrok-free.app`, `*.ngrok-free.dev`, `*.ngrok.app`, `*.ngrok.io`, `*.ngrok.dev`, plus `ALLOWED_DEV_ORIGINS` env var.

---

## 🚀 Standard Run Commands Reference

### Automated (Single Script)
```powershell
.\start.ps1
```

### Manual Execution

#### Terminal 1: Backend
```powershell
cd backend
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

#### Terminal 2: Frontend
```powershell
cd frontend
npm run build      # Required after styling/component updates
npm run start      # High-performance production server
# OR for live editing:
npm run dev        # Hot-reloading development server
```
- **Laptop URL**: `http://localhost:3000`
- **Phone URL**: `http://<YOUR_WIFI_IP>:3000` (e.g. `http://10.206.137.152:3000`)
- **Backend Swagger**: `http://127.0.0.1:8000/docs`
