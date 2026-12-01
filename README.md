# TirthaSahayak - Plan • Pray • Proceed
### Smart Pilgrim Companion & Temple Visit Platform

Built using **Next.js (App Router, Tailwind CSS, TypeScript)** and **Python (FastAPI)**.

---

## 🌟 Key Features Matching the Design
1. **Header & Navigation**:
   - Brand Logo with Gopuram icon and tagline `Plan • Pray • Proceed`.
   - Notification Bell with live alerts (TTD seva quota announcements, special pooja batches).
   - Sidebar Drawer with multilingual support (English, Telugu, Hindi, Tamil), TTD Helpline (`1800-425-4141`), and Temple Dress Code guidelines.
   - **Responsive Desktop Experience (`md+`)**: Collapsible `DesktopSidebar`, sticky `DesktopHeader` with global search & GPS status, and full-width `DesktopHome` Sacred Dashboard.
2. **Pilgrim Hero & Search**:
   - Warm sunrise temple background.
   - Real-time search across 36 South Indian temples (English, Telugu, Hindi, aliases, deities, towns, and districts) with deity category filters.
   - Voice search trigger and optional browser geolocation (`navigator.geolocation`) for Haversine distance sorting.
3. **🔥 Famous Temples & Live IST Status**:
   - Horizontal snap carousel featuring verified temples (Tirumala Balaji, Kanipakam Vinayaka, Srikalahasti, Srisailam Mallikarjuna, Simhachalam, Yadagirigutta, and more).
   - Real-time IST (`UTC+05:30`) opening status (`open`, `closed`, `unverified`) and Wikimedia Commons image attribution with offline SVG fallback.
4. **Quick Glance Card (Tirumala Balaji Temple)**:
   - Live opening status badge, timings (`6:00 AM - 9:00 PM`), and quick sevas (`Suprabhatam, Archana, Kalyanotsavam & more >`).
5. **Smart Pilgrim Services Grid**:
   - **Free Stay (Satram)**: Free Devasthanam dharmashalas, lockers, Annadanam meals.
   - **Paid Stay (Hotels)**: Verified AC/Non-AC hotels starting from ₹1,000/night.
   - **Today's Crowd**: Live Vaikuntam queue sensor, compartments status (14/31), expected wait time (~1.5 hrs), and best visit recommendations.
6. **Verified Pilgrim Cabs & Pilgrimage Circuits**:
   - Direct taxi booking from Hyderabad, Tirupati, Renigunta, and Vijayawada (Sedans, Innova Crysta, 14-seater Tempo Travellers).
   - **Pilgrimage Circuits**: Curated multi-temple itineraries (Tirupati Divine Triad, Nallamala & Rayalaseema Trail, Coastal Andhra Circuit).
7. **Bottom Navigation & View Modes**:
   - Mobile bottom dock (`Home`, `Temples`, `Sevas`, `Stays`, `Cabs`) and desktop sidebar (plus `Pilgrimage Circuits`).
   - Live booking modal with instant receipt generation (`TS-<timestamp>`).
   - Realistic iPhone 16 Pro frame mockup on mobile/small viewports and full responsive web dashboard on desktop.

---

## 🚀 How to Run

### Option 1: Automated Script (PowerShell)
From the project root:
```powershell
.\start.ps1
```

---

### Option 2: Run Manually in Two Terminals

#### Terminal 1: Python FastAPI Backend
```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```
- API Docs: [http://localhost:8000/docs](http://localhost:8000/docs)

#### Terminal 2: Next.js Frontend
```powershell
cd frontend
npm install
npm run build      # Optional: Builds optimized production bundle
npm run start      # High-performance server (or `npm run dev` for hot-reloading)
```
- **Laptop Web App**: [http://localhost:3000](http://localhost:3000)
- **Phone (Same Wi-Fi)**: `http://<YOUR_WIFI_IP>:3000` (printed automatically when starting)

---

## 📚 Project Documentation

- 📋 **[rules.md](rules.md)** — Agent operating rules (permission checks, expectation setting, modularity).
- 🧠 **[context.md](context.md)** — Single source of truth & project memory across sessions.
- 🎨 **[design.md](design.md)** — Design system, color palettes (terracotta, saffron, gold), and typography.
- 🏗️ **[architecture.md](architecture.md)** — System architecture, visual flowcharts, component tree & networking.
