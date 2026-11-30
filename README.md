# TirthaSahayak - Plan • Pray • Proceed
### Smart Pilgrim Companion & Temple Visit Platform

Built using **Next.js (App Router, Tailwind CSS, TypeScript)** and **Python (FastAPI)**.

---

## 🌟 Key Features Matching the Design
1. **Header & Navigation**:
   - Brand Logo with Gopuram icon and tagline `Plan • Pray • Proceed`.
   - Notification Bell with live alerts (TTD seva quota announcements, special pooja batches).
   - Sidebar Drawer with multilingual support (English, Telugu, Hindi, Tamil), TTD Helpline (`1800-425-4141`), and Temple Dress Code guidelines.
2. **Pilgrim Hero & Search**:
   - Warm sunrise temple background.
   - Real-time search for temples, deities, and locations.
   - Voice search trigger.
3. **🔥 Famous Temples Near You**:
   - Horizontal snap carousel featuring:
     - Tirumala Balaji Temple (`125 km`)
     - Kanipakam Vinayaka Temple (`70 km`)
     - Srikalahasti Temple (`50 km`)
     - Varaha Lakshmi Narasimha Temple (`110 km`)
     - Yadagirigutta Sri Lakshmi Narasimha Swamy (`65 km`)
   - Pagination dots and "See All" view.
4. **Quick Glance Card (Tirumala Balaji Temple)**:
   - "✔ Open Now" status badge.
   - Timings: `6:00 AM - 9:00 PM`.
   - Sevas Available: `Suprabhatam, Archana, Kalyanotsavam & more >`.
5. **Smart Pilgrim Services Grid**:
   - **Free Stay (Satram)**: Free Devasthanam dharmashalas, lockers, Annadanam meals.
   - **Paid Stay (Hotels)**: Verified AC/Non-AC hotels starting from ₹1,000/night.
   - **Today's Crowd**: Live Vaikuntam queue sensor, compartments status (14/31), expected wait time (~1.5 hrs), and best visit recommendations.
6. **Verified Pilgrim Cabs**:
   - Direct taxi booking from Hyderabad, Tirupati, Renigunta, and Vijayawada.
   - Sedans, Innova Crysta, and 14-seater Tempo Travellers with driver contacts.
7. **Bottom Navigation**:
   - `Home`, `Temples`, `Sevas`, `Stays`, `Cabs`.
   - Live booking modal with instant receipt generation.
8. **View Modes**:
   - Toggle between realistic iPhone frame mockup and full responsive web view.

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
