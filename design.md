# TirthaSahayak Design System & Standards (`design.md`)
> Comprehensive visual design guide, color palettes, typography, UI component standards, and design changelog for the **TirthaSahayak** platform.

---

## 🎨 Design Philosophy & Aesthetic Direction

TirthaSahayak's visual identity balances **sacred devotional tradition** with **modern, intuitive mobile-first utility**:
- **Warm & Divine Ambiance**: Earthy terracotta, auspicious saffron, and sunrise gold palettes reflecting temple architecture, gopurams, and marigold garlands.
- **Parchment & Sand Textures**: Warm white and soft parchment backgrounds (`#FBF7F0` / `#FAF7F2`) avoid cold, clinical whites and reduce eye strain for pilgrims in bright daylight.
- **Micro-Interactions**: Sacred brass bell chimes with tactile button press feedback (`active:scale-95`).
- **Mobile-First Ergonomics**: Easy one-thumb access to key pilgrim actions (temple search, crowd sensor, lodging, and transport).

---

## 🌈 Color Palette & Design Tokens

Defined in [frontend/src/app/globals.css](frontend/src/app/globals.css):

### 1. Sacred & Brand Colors
| Token Name | Hex Code | Swatch | Role & Usage |
| :--- | :--- | :--- | :--- |
| `--brand-terracotta` | `#C84411` | ![#C84411](https://via.placeholder.com/14/C84411/000000?text=+) | Primary brand action color, active tab indicators, major CTAs |
| `--brand-saffron` | `#E67319` | ![#E67319](https://via.placeholder.com/14/E67319/000000?text=+) | Gradient start for hero banners, accent badges, highlight borders |
| `--brand-amber` | `#F59E0B` | ![#F59E0B](https://via.placeholder.com/14/F59E0B/000000?text=+) | Seva badges, rating stars, alert highlights |
| `--brand-gold` | `#D97706` | ![#D97706](https://via.placeholder.com/14/D97706/000000?text=+) | Secondary devotional accents and icon pinnacles |

### 2. Surface & Backgrounds
| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--bg-parchment` | `#FBF7F0` | Default body container background |
| `--bg-card` | `#FFFFFF` | Card surfaces, modals, and sheets |
| `--border-sand` | `#F0E6D6` | Subtle dividers, card borders, and chip outlines |
| `Mockup Frame BG` | `#241A15` / `#1A1410` | Deep temple teakwood background framing the mobile device mockup |

### 3. Typography & Text Hierarchy
| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--text-primary` | `#291E14` | High-contrast headers, temple titles, price indicators |
| `--text-secondary` | `#6E5E52` | Body descriptions, timings, subheaders |
| `--text-muted` | `#96867A` | Captions, distances, non-critical timestamps |

### 4. Functional & Status Accents
| Token Name | Hex Code | Role & Usage |
| :--- | :--- | :--- |
| `--badge-open-bg` | `#EAF8EF` | "Open Now" badge surface |
| `--badge-open-text` | `#1B8344` | "Open Now" label and operational indicators |
| `--badge-open-border`| `#BFE7CB` | Border for active temple status |
| `--cab-blue` | `#2848C4` | Cab badge and travel logistics accent |
| `--cab-blue-bg` | `#F3F6FF` | Background for cab highlights |

---

## 🔤 Typography Standards

- **Primary Body Font**: System UI Stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif`) for crisp legibility at small sizes.
- **Sacred Heading Font** (`.font-sacred` / `font-serif`): Elegant serifs (`"Georgia", "Cambria", "Times New Roman", serif`) reserved for temple names, greetings, and sacred mantras.
- **Text Size Rules**:
  - Main Title: `text-xl sm:text-2xl font-bold font-serif`
  - Card Titles: `text-sm sm:text-base font-semibold`
  - Body & Secondary: `text-xs sm:text-sm text-stone-600`
  - Micro-Labels & Badges: `text-[10px] sm:text-xs font-medium`

---

## 📐 Layout & Spacing Standards

1. **Top Header & Notch Safe Area**:
   - The top header must maintain **at least 20px–28px (`pt-6 sm:pt-7`)** of clearance from the top of the mobile chassis to prevent collision with curved bezels, notches, or hardware cutouts.
2. **Bottom Navigation Clearance**:
   - Content containers must always have **bottom padding (`pb-16` to `pb-20`)** so elements at the bottom are not occluded by the fixed bottom navigation bar.
3. **Card Border Radii**:
   - Outer mobile mockup chassis: `rounded-[48px]` with `border-[10px] border-[#1E1B18]`.
   - Content Cards & Modals: `rounded-2xl` (16px) or `rounded-3xl` (24px).
   - Buttons & Badges: `rounded-full` or `rounded-xl`.
4. **Card Shadows**:
   - `.shadow-temple`: Soft warm amber glow (`0 4px 20px -2px rgba(184, 90, 20, 0.08)`).
   - `.shadow-card-subtle`: Crisp shallow elevation (`0 2px 8px -2px rgba(130, 80, 30, 0.06)`).

---

## 📱 Component Design Specifications

### 1. Gopuram Brand Icon
- Contained inside an 8x8 (`32px`) rounded square with an amber-to-terracotta vertical gradient.
- Features a stylized 3-tiered Gopuram with a glowing golden Kalasam pinnacle (`#FFE082`).

### 2. Temple Snap Carousel
- Horizontal scroll with `scroll-snap-type: x mandatory` and hidden scrollbars (`.no-scrollbar`).
- Snap items sized with fixed min-width (`min-w-[160px]`), showing high-resolution deity photos, distance badges, and location tags.

### 3. Vaikuntam Queue & Crowd Sensor
- Dynamic status color codes:
  - **Low Crowd**: Green badge (`bg-emerald-50 text-emerald-700`)
  - **Moderate Crowd**: Amber badge (`bg-amber-50 text-amber-700`)
  - **Peak Crowd**: Terracotta/Red badge (`bg-rose-50 text-rose-700`)

---

## 📝 Design Updates & Version Changelog

| Date | Component / Area | Description of Design Change |
| :--- | :--- | :--- |
| **2026-11-30** | `TirthaHeader.tsx` | **Header Top Spacing Fix**: Increased padding from `pt-1` to `pt-6 sm:pt-7` (24–28px) so the hamburger menu and notification bell no longer clip against the curved mobile screen border. |
| **2026-11-30** | `MobileFrame.tsx` | Added dual-view toggle supporting both iPhone 16 Pro chassis mockup (`max-w-[390px]`) and expansive responsive desktop view (`max-w-2xl`). |
| **2026-11-30** | `PilgrimHero.tsx` | Blended sunlit temple gopuram image over sunset gradient (`#FCECD8` -> `#FAF6EE`) with multiply mask. |
| **2026-11-30** | `globals.css` | Defined master CSS custom variables for terracotta, saffron, parchment, and custom temple shadow elevations. |
| **2026-12-01** | `DesktopSidebar.tsx`, `DesktopHeader.tsx`, `DesktopHome.tsx` | Added responsive `md+` desktop shell with collapsible sidebar, sticky global search header, GPS status pill, and full-width Sacred Dashboard. |
| **2026-12-01** | `CircuitsTabScreen.tsx`, `TabScreens.tsx` | Added curated Pilgrimage Circuits view (Tirupati Divine Triad, Nallamala & Rayalaseema Trail, Coastal Andhra Circuit) and deity category filter pills. |
| **2026-12-01** | `templesMaster.ts`, `templeImages.ts`, `VirtualDarshanModal.tsx` | Added 36-temple master dataset with IST opening status badges (`open`/`closed`/`unverified`), verification badges, Wikimedia Commons attribution, and SVG fallback image. |
