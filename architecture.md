# TirthaSahayak Architecture Specification (`architecture.md`)
> Detailed architectural blueprint, data flow, component hierarchy, networking, and scalability roadmap for the **TirthaSahayak** platform.

---

## 1. High-Level Architecture Overview

TirthaSahayak implements a **decoupled, service-oriented architecture** consisting of:
1. **Frontend Presentation & BFF (Backend-for-Frontend)**: A modern **Next.js 16 (App Router)** and **React 19** application running on Node.js, providing server-side rendering, client-side dynamic interactivity, and automated API reverse-proxying.
2. **Core Domain & REST Services**: A high-performance **Python FastAPI** service providing validated domain models, search engines, crowd estimations, and booking transactions.
3. **Embedded Audio Synthesizer**: An internal, zero-dependency **Web Audio API** engine for harmonic temple bell acoustic generation directly on the client.
4. **Dual-Layer Resilience Layer**: Intelligent fallback mechanisms guaranteeing that even if the backend is unreachable or latency-prone, the application degrades gracefully and remains fully interactive.

---

## 2. System Architecture Diagram

### Visual Architectural Flowchart

```text
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                       1. CLIENT DEVICES TIER                                           │
│                                                                                                        │
│   ┌──────────────────────────────────────────────┐    ┌────────────────────────────────────────────┐   │
│   │     📱 Mobile Browser (PWA / Chrome / iOS)    │    │        💻 Desktop / Tablet Browser         │   │
│   │    http://10.206.137.152:3000 (Local Wi-Fi)  │    │     http://localhost:3000 (Mockup / Full)  │   │
│   └──────────────────────┬───────────────────────┘    └─────────────────────┬──────────────────────┘   │
└──────────────────────────┼──────────────────────────────────────────────────┼──────────────────────────┘
                           │                  HTTP / JSON                     │
                           └─────────────────────────┬────────────────────────┘
                                                     ▼
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                2. FRONTEND TIER (Next.js 16 + React 19)                                │
│                                                                                                        │
│   ┌───────────────────────────────┐     ┌───────────────────────────────┐     ┌────────────────────┐   │
│   │      Next.js App Router       │     │       UI Component Tree       │     │  Web Audio Engine  │   │
│   │  • app/page.tsx (Coordinator) │────▶│  • TirthaHeader (pt-6 safe)   │────▶│  • 5 Harmonics     │   │
│   │  • app/layout.tsx (SEO/Fonts) │     │  • PilgrimHero & Carousel     │     │  • Sacred Ghanta   │   │
│   │  • app/globals.css (Tailwind) │     │  • SmartCards & TabScreens    │     │  • Zero MP3 Assets │   │
│   └──────────────┬────────────────┘     └───────────────┬───────────────┘     └────────────────────┘   │
│                  │                                      │                                              │
│                  ▼                                      ▼                                              │
│   ┌─────────────────────────────────────────────────────────────────────┐                              │
│   │               API Client Service Layer (services/api.ts)            │                              │
│   │               • quickFetch with 2500ms AbortController              │                              │
│   └──────────────────┬──────────────────────────────────────────────────┘                              │
│                      │                                                                                 │
│         Success Flow │                            Failure / Timeout Flow (After 2.5s)                  │
│                      ▼                                                       │                         │
│   ┌─────────────────────────────────────────────────────────┐                ▼                         │
│   │      Next.js Reverse Proxy Rewrite (next.config.ts)     │   ┌──────────────────────────────────┐   │
│   │      Rewrites /api/:path* ──▶ http://127.0.0.1:8000     │   │  🛡️ In-Memory Fallback Dataset    │   │
│   │      (Eliminates mobile cross-origin CORS barriers)     │   │  (Instant offline rich data)     │   │
│   └──────────────────────────┬──────────────────────────────┘   └──────────────────────────────────┘   │
└──────────────────────────────┼─────────────────────────────────────────────────────────────────────────┘
                               │
                               │ Internal HTTP (127.0.0.1:8000)
                               ▼
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                               3. BACKEND DOMAIN TIER (Python FastAPI)                                  │
│                                                                                                        │
│   ┌────────────────────────┐    ┌────────────────────────┐    ┌────────────────────────────────────┐   │
│   │    CORS Middleware     │    │   Pydantic v2 Models   │    │       REST API Router Layer        │   │
│   │ • allow_origin_regex   │───▶│ • TempleItem           │───▶│ • GET /api/temples/nearby?q=...    │   │
│   │ • Subnet flexibility   │    │ • SevaItem & StayItem  │    │ • GET /api/sevas, /api/stays       │   │
│   │ • Localhost & 10.x LAN │    │ • CrowdUpdate & Booking│    │ • GET /api/crowd/{id}, /api/cabs   │   │
│   └────────────────────────┘    └────────────────────────┘    │ • POST /api/book (Vouchers)        │   │
│                                                               └─────────────────┬──────────────────┘   │
│                                                                                 │                      │
│                                                                                 ▼                      │
│                                                               ┌────────────────────────────────────┐   │
│                                                               │     Domain Entity Repositories     │   │
│                                                               │  (Tirumala, Kanipakam, Kalahasti)  │   │
│                                                               └─────────────────┬──────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┼──────────────────────┘
                                                                                  │ (Roadmap)
                                                                                  ▼
┌────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                 4. FUTURE INTEGRATIONS & PERSISTENCE                                   │
│                                                                                                        │
│   ┌─────────────────────────┐  ┌─────────────────────────┐  ┌────────────────┐  ┌──────────────────┐   │
│   │  PostgreSQL + PostGIS   │  │  Redis Snapshot Cache   │  │ Payment Gateways│  │ Official Feeds  │   │
│   │  (Geospatial Distance)  │  │  (Live Vaikuntam Feed)  │  │ (Razorpay/UPI)  │  │ (TTD Queue API)  │   │
│   └─────────────────────────┘  └─────────────────────────┘  └────────────────┘  └──────────────────┘   │
└────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```

### Standard Mermaid Flowchart

```mermaid
flowchart TD
    subgraph S1["1. Client Devices"]
        Mobile["Mobile Browser<br/>(10.206.137.152:3000)"]
        Desktop["Desktop Browser<br/>(localhost:3000)"]
    end

    subgraph S2["2. Frontend Tier (Next.js 16 + React 19)"]
        Router["App Router & Coordinator<br/>(app/page.tsx)"]
        UI["UI Component Tree<br/>(Header, Hero, Tabs)"]
        Audio["Web Audio Engine<br/>(Bell Synthesizer)"]
        Service["API Service Layer<br/>(quickFetch 2500ms)"]
        Proxy["Next.js Reverse Proxy<br/>(Rewrites /api to :8000)"]
        Fallback["In-Memory Fallback<br/>(Offline Resilient)"]
    end

    subgraph S3["3. Backend Domain Tier (Python FastAPI)"]
        CORS["CORS Middleware<br/>(Local & LAN Subnets)"]
        Models["Pydantic v2 Models<br/>(Temple, Seva, Stay, Cab)"]
        Endpoints["REST API Endpoints<br/>(/api/temples, sevas, crowd)"]
        Data["Domain Entity Repos<br/>(Rich Sacred Datasets)"]
    end

    subgraph S4["4. Future Scalability Tier"]
        Postgres[("PostgreSQL + PostGIS")]
        Redis[("Redis Cache")]
        Payment["Payment Gateway (UPI)"]
        Feeds["TTD Official Feeds"]
    end

    Mobile --> Router
    Desktop --> Router
    Router --> UI
    UI --> Audio
    UI --> Service
    Service -->|Normal Request| Proxy
    Service -.->|Timeout after 2.5s| Fallback
    Proxy -->|127.0.0.1:8000| CORS
    CORS --> Models
    Models --> Endpoints
    Endpoints --> Data

    Endpoints -.-> Postgres
    Endpoints -.-> Redis
    Endpoints -.-> Payment
    Endpoints -.-> Feeds
```

---

## 3. Component Hierarchy & Separation of Concerns

### Component Tree Map

```text
app/page.tsx (PageCoordinator)
 ├── state: activeTab, searchQuery, isMockupMode, isSidebarCollapsed, userCoords, darshanTemple, selectedSeva
 │
 └── MobileFrame.tsx (iPhone 16 Pro Chassis on < md | Full-Width Desktop Shell on md+)
      ├── DesktopSidebar.tsx (md+ collapsible nav: Home, Temples, Sevas, Stays, Cabs, Circuits, Crowd, Menu)
      ├── DesktopHeader.tsx (md+ sticky bar: Tab Title, Global Search, GPS Status, Bell Chime)
      │
      ├── Mobile Home (< md): TirthaHeader, PilgrimHero, FamousTemplesCarousel, FeaturedTempleCard, SmartPilgrimCards, CabsCard
      ├── Desktop Home (md+): DesktopHome.tsx (Sacred Dashboard, Hero Search, Carousel, Spotlight, Services, Circuits)
      │
      ├── TabScreens.tsx (TemplesTabScreen, SevasTabScreen, StaysTabScreen, CabsTabScreen)
      ├── CircuitsTabScreen.tsx (Curated multi-temple Pilgrimage Circuits itineraries)
      │
      └── BottomNav.tsx (md:hidden fixed bottom dock: Home, Temples, Sevas, Stays, Cabs)

Shared Data & Services:
 ├── data/temples_master.json (36 temples & organizations — shared with backend/temples_data.py)
 ├── data/templesMaster.ts (Haversine distance, IST opening_status, categories, SVG fallback)
 └── data/templeImages.ts (Wikimedia Commons URLs, licences & attribution metadata)

Overlays & Modals (Mounted at Root):
 ├── VirtualDarshanModal.tsx (Sacred visual focus + Web Audio brass bell chime + image attribution)
 ├── CrowdModal.tsx (Vaikuntam compartment sensors & wait time breakdown)
 ├── SevaBookingModal.tsx (Pilgrim registration & booking receipt generator)
 ├── NotificationDrawer.tsx (Live temple alerts & quota release updates)
 └── MenuDrawer.tsx (Helpline 1800-425-4141, Dress Code guidelines & languages)
```

### Component Hierarchy Diagram

```mermaid
graph TD
    Page["PageCoordinator (app/page.tsx)"]
    Frame["MobileFrame.tsx"]
    Header["TirthaHeader.tsx"]
    Hero["PilgrimHero.tsx"]
    Carousel["FamousTemplesCarousel.tsx"]
    Tabs["TabScreens.tsx (Temples/Sevas/Stays/Cabs)"]
    Bottom["BottomNav.tsx"]
    DarshanModal["VirtualDarshanModal.tsx"]
    CrowdModal["CrowdModal.tsx"]

    Page --> Frame
    Frame --> Header
    Frame --> Hero
    Frame --> Carousel
    Frame --> Tabs
    Frame --> Bottom
    Page -.-> DarshanModal
    Page -.-> CrowdModal
```

### Layer Responsibilities

| Layer | Directory | Responsibility |
| :--- | :--- | :--- |
| **Containers & Frames** | `components/MobileFrame.tsx` | Enforces responsive containment (iPhone 16 Pro chassis on `< md`, full-width sidebar layout on `md+`). |
| **Navigation & Branding** | `components/TirthaHeader.tsx`, `components/BottomNav.tsx`, `components/DesktopSidebar.tsx`, `components/DesktopHeader.tsx` | Mobile header/bottom dock + collapsible desktop sidebar, sticky global search, GPS status, and bell trigger. |
| **Search & Discovery** | `components/PilgrimHero.tsx`, `components/FamousTemplesCarousel.tsx`, `components/DesktopHome.tsx` | Multilingual text search, distance chips, horizontal snap sliders, and desktop Sacred Dashboard. |
| **Domain Tab Screens** | `components/TabScreens.tsx`, `components/CircuitsTabScreen.tsx` | Dedicated full views for Temples directory, Seva bookings, Stays (Satram vs Hotels), Pilgrim Cabs, and Pilgrimage Circuits. |
| **Modals & Overlays** | `components/PilgrimViews.tsx`, `components/VirtualDarshanModal.tsx`, `components/Drawers.tsx` | Live crowd details, booking confirmation sheets, audio-visual darshan with attribution, and drawers. |
| **Master Data & Media** | `data/temples_master.json`, `data/templesMaster.ts`, `data/templeImages.ts` | Single-source-of-truth 36-temple dataset, Haversine distance, IST opening status, and Wikimedia attribution. |
| **Services & Fallback** | `services/api.ts` | Network fetch wrappers, request timeouts (`quickFetch`), and embedded backup datasets. |
| **Audio Engine** | `utils/audio.ts` | Zero-dependency Web Audio oscillator synthesis replicating sacred bronze bell acoustics. |

---

## 4. Communication & Networking Architecture

### 4.1 Reverse Proxy Rewrites
To eliminate Cross-Origin Resource Sharing (CORS) complications during mobile web usage, `frontend/next.config.ts` acts as a reverse proxy:
```typescript
async rewrites() {
  return [
    {
      source: "/api/:path*",
      destination: "http://127.0.0.1:8000/api/:path*",
    },
  ];
}
```
* **Client Request**: A phone at `http://10.206.137.152:3000` fetches `/api/temples/nearby`.
* **Proxy Action**: The Next.js server on the laptop proxies the request internally to `http://127.0.0.1:8000/api/temples/nearby`.
* **Benefit**: The mobile browser views all interactions as same-origin, preventing preflight latency and CORS rejection.

### 4.2 Network Resilience Pattern (`quickFetch`)
Mobile networks can be volatile. If the Python backend is sleeping or undergoing hot-reload, raw browser fetches would hang for up to 60 seconds. TirthaSahayak enforces a **2500ms abort-controller pattern**:
```typescript
const FETCH_TIMEOUT_MS = 2500;

async function quickFetch(url: string, options?: RequestInit): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}
```
If the backend does not respond within 2.5 seconds, the request gracefully aborts and the UI immediately renders from `FALLBACK_TEMPLES` or `FALLBACK_SEVAS`, delivering instant sub-second rendering.

---

## 5. Backend REST API Architecture

The FastAPI service in `backend/main.py` (`v2.0.0`) paired with `backend/temples_data.py` is structured around typed Pydantic v2 models and `temples_master.json`:

```
FastAPI Router
 ├── / (GET)                       -> Service health & metadata
 ├── /api/organizations (GET)      -> Managing temple authorities & trusts
 ├── /api/temples/nearby (GET)     -> Haversine geo-sort (lat/lon), IST status, category & multilingual/alias search (q)
 ├── /api/temples/{id} (GET)       -> Detail entity retrieval with optional Haversine distance
 ├── /api/sevas (GET)              -> Rituals, timings, pricing & availability status
 ├── /api/stays (GET)              -> Free Satrams (Devasthanam) & Verified Hotels
 ├── /api/cabs (GET)               -> Pilgrim cabs (Sedan, Innova, Tempo) & rate cards
 ├── /api/crowd/{id} (GET)         -> Real-time compartment count & queue estimation (or Unavailable)
 └── /api/book (POST)              -> Instant booking dispatcher & voucher generator
```

---

## 6. Scalability & Evolution Roadmap

```mermaid
flowchart LR
    Current["Current Architecture\n(In-Memory Pydantic + Client Fallbacks)"]
    Phase1["Phase 1: Database\n(PostgreSQL + PostGIS for Geo-search)"]
    Phase2["Phase 2: Real-Time Queue\n(WebSockets for live Vaikuntam feeds)"]
    Phase3["Phase 3: Transactions\n(Payment Gateway + SMS/WhatsApp Vouchers)"]

    Current --> Phase1 --> Phase2 --> Phase3
```

1. **Geospatial Queries**: Replace static `distance_km` with PostGIS `ST_DistanceSphere` queries based on real-time browser geolocation (`navigator.geolocation`).
2. **WebSocket Queue Streaming**: Upgrade `/api/crowd/{id}` from polling to a persistent WebSocket channel for live updates as queue compartments fill or clear.
3. **PWA & Offline Service Workers**: Cache application shell and static images via Service Workers for offline hill-station browsing where network coverage fluctuates.
