# Project Context & Agent Memory (`context.md`)
> **Single Source of Truth** for maintaining memory, technical context, architectural state, and ongoing history for the **TirthaSahayak** project across sessions.

---

## 📌 Project Overview
- **Project Name**: TirthaSahayak (తీర్థసహాయక్ / तीर्थसहायक)
- **Tagline**: *Plan • Pray • Proceed*
- **Description**: A smart pilgrim companion platform for South Indian temple visits (Tirumala Balaji, Kanipakam, Srikalahasti, Simhachalam, Yadagirigutta). Combines real-time queue sensing, seva booking, satram/hotel lodging, and pilgrim cabs with rich cultural immersion (multilingual support, virtual darshan, synthesized temple bells).
- **Repository Root**: `E:\Projects\Darshan\hyderabad-project` (Relative to workspace)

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
│   ├── main.py                     # FastAPI server, Pydantic schemas, mock datasets & routes
│   └── requirements.txt            # Python dependencies (fastapi, uvicorn[standard], pydantic)
└── frontend/
    ├── next.config.ts              # Next.js config with reverse proxy rewrites (/api/:path* -> :8000)
    ├── package.json                # Frontend dependencies and run scripts
    ├── tsconfig.json               # TypeScript configuration
    └── src/
        ├── app/
        │   ├── globals.css         # CSS theme variables, fonts, and scrollbar utilities
        │   ├── layout.tsx          # Root HTML layout and metadata
        │   └── page.tsx            # Main stateful screen coordinator
        ├── components/
        │   ├── BottomNav.tsx       # Bottom navigation tabs (Home, Temples, Sevas, Stays, Cabs)
        │   ├── CabsCard.tsx        # Cabs preview widget
        │   ├── Drawers.tsx         # Notification drawer & Helpline/Dress-code drawer
        │   ├── FamousTemplesCarousel.tsx # Horizontal snap-slider for nearby temples
        │   ├── FeaturedTempleCard.tsx # Detailed card for top temple (Tirumala Balaji)
        │   ├── MobileFrame.tsx     # iPhone 16 Pro chassis mockup container
        │   ├── PilgrimHero.tsx     # Hero banner, search bar & quick counters
        │   ├── PilgrimViews.tsx    # Live Crowd modal & Seva booking modal
        │   ├── SmartPilgrimCards.tsx # Satram, Hotel, and Queue highlight grid
        │   ├── TabScreens.tsx      # Tab views (TemplesTabScreen, SevasTabScreen, etc.)
        │   ├── TirthaHeader.tsx    # Brand bar, Gopuram logo, Menu & Notification bell
        │   └── VirtualDarshanModal.tsx # Interactive darshan modal with bell chime
        ├── services/
        │   └── api.ts              # API fetch functions with quickFetch timeout & fallback data
        ├── types/
        │   └── index.ts            # Shared TypeScript contracts (TempleItem, SevaItem, etc.)
        └── utils/
            └── audio.ts            # Web Audio API 5-harmonic brass bell synthesizer
```

---

## 🌐 API & Data Contracts

All backend routes are prefixed with `/api` and auto-documented via Swagger at `http://127.0.0.1:8000/docs`:

1. `GET /` — Health check & server status.
2. `GET /api/temples/nearby?q={query}` — Nearby temples with search filtering across English, Telugu, deity, or location.
3. `GET /api/temples/{temple_id}` — Detailed temple record.
4. `GET /api/sevas?temple_id={id}` — Available sevas, timings, and ticket prices.
5. `GET /api/stays?temple_id={id}&stay_type={type}` — Free satrams, cottages, and verified budget hotels.
6. `GET /api/cabs` — Pilgrim taxi operators, vehicle types, capacity, and rate/km.
7. `GET /api/crowd/{temple_id}` — Live queue wait times, compartments full, and best time to visit.
8. `POST /api/book` — Instant booking generator returning unique ticket ID (`TS-<timestamp>`).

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
