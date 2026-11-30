# Coding Agent Rules & Guidelines (`rules.md`)
> Mandatory operating protocol for any AI coding agent, contributor, or automation tool working on the **TirthaSahayak** codebase.

---

## 🚨 Non-Negotiable Core Rules

### 1. Always Ask for Permission Before Major Architectural Changes
- **Strict Protocol**: You **MUST** propose the plan and obtain explicit user consent before making any of the following:
  - Replacing or introducing new frameworks/libraries (e.g., swapping Next.js router, migrating from FastAPI, adding heavy state libraries like Redux/MobX).
  - Modifying database schemas, persistence layers, or API contracts that break backward compatibility.
  - Changing project directory topology, package managers, or deployment targets.
  - Adding invasive third-party dependencies.
- **How to ask**: Present the motivation, the specific files to be created/modified, potential risks, and alternative approaches. Wait for user confirmation before executing.

---

### 2. Always Tell What to Expect After Making Changes or Building Features
- **Strict Protocol**: Every code modification, bug fix, or feature addition must conclude with clear, user-facing expectations:
  - **Visual & UI Expectations**: What will the user see on the screen (e.g., changes in spacing, animations, colors, modals)?
  - **Behavioral Expectations**: How does the user interact with the change (e.g., tap targets, keyboard inputs, sound triggers)?
  - **Verification Steps**: Specific commands or actions the user should run to verify the change locally (e.g., refresh browser, run `npm run build`, check endpoint `http://localhost:8000/docs`).
  - **Known Caveats / Side Effects**: Mention if local servers must be restarted or if caches need clearing.

---

### 3. Always Maintain Strict Architectural Modularity
- **Strict Protocol**: Code must strictly respect separation of concerns:
  - **UI Components** (`frontend/src/components/`): Presentational components must be reusable, self-contained, and typed with explicit TypeScript interfaces.
  - **API & Network Layer** (`frontend/src/services/`): All HTTP calls, fallback fallbacks, and endpoint URLs must reside in dedicated service files. Never embed raw `fetch` calls with hardcoded URLs directly inside view components.
  - **Data Contracts & Types** (`frontend/src/types/`): Centralized interfaces for shared entities (`TempleItem`, `SevaItem`, `StayItem`, `CabItem`, `CrowdUpdate`).
  - **Utilities & Audio** (`frontend/src/utils/`): Standalone functional helpers (e.g., Web Audio synthesis, date formatters, sanitizers).
  - **Backend Models & Routes** (`backend/`): Pydantic data models separate from API route definitions; modular router endpoints.

---

## 🛡️ General Coding & Environment Standards

1. **Zero Hardcoded Absolute Paths**:
   - Never write machine-specific paths like `C:\...`, `D:\...`, or `E:\...` in scripts, configurations, or code. Always use `$PSScriptRoot`, relative paths, or environment variables (`process.env`).
2. **Dual-Layer Resilience (Offline-First)**:
   - All frontend network requests must implement timeout limits (e.g., `quickFetch` with abort signals) and provide graceful fallback data so the UI never stalls or blanks out if the backend is offline.
3. **Responsive & Mobile-First Execution**:
   - Every UI change must be verified against mobile screen dimensions (`< 420px`), accounting for safe-area insets, notch cutouts, and bottom navigation spacing.
4. **Clean Builds & Error Checking**:
   - Ensure `npm run build` passes with zero TypeScript or linting errors before considering any task complete.
5. **No Destructive Operations**:
   - Never run commands that wipe git history, delete directories outside the workspace, or drop uncommitted files without explicit user approval.
