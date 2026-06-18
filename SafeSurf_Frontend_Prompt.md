# 🛡️ SafeSurf — Frontend Web App Generation Prompt

## ROLE & OBJECTIVE

You are a senior full-stack frontend developer specializing in security-focused web applications. Your task is to build the complete frontend Web App for **SafeSurf** — a URL security scanning service. The app must be production-ready, visually polished, and fully integrated with the SafeSurf backend API.

---

## TECH STACK

- **Framework:** React 18 + TypeScript
- **Styling:** Tailwind CSS v3
- **HTTP Client:** Axios (with interceptors for JWT)
- **State Management:** Zustand
- **Routing:** React Router v6
- **Icons:** Lucide React
- **Notifications:** react-hot-toast
- **Build Tool:** Vite

---

## BRAND & DESIGN SYSTEM

**App Name:** SafeSurf
**Tagline:** "Scan before you click."

### Color Palette
| Token | Value | Usage |
|---|---|---|
| `--primary` | `#0EA5E9` (Sky Blue) | CTAs, links, active states |
| `--primary-dark` | `#0369A1` | Hover states |
| `--safe` | `#22C55E` | SAFE status |
| `--suspicious` | `#F59E0B` | SUSPICIOUS status |
| `--dangerous` | `#EF4444` | DANGEROUS status |
| `--unknown` | `#6B7280` | UNKNOWN status |
| `--bg-primary` | `#0F172A` (Slate 900) | App background |
| `--bg-surface` | `#1E293B` (Slate 800) | Cards, panels |
| `--bg-elevated` | `#334155` (Slate 700) | Inputs, hover |
| `--text-primary` | `#F1F5F9` | Main text |
| `--text-muted` | `#94A3B8` | Secondary text |
| `--border` | `#334155` | Borders |

**Design Style:** Dark cybersecurity theme — professional, trustworthy, minimal. No neon glow effects. Clean sharp edges, subtle border separation.

**Typography:**
- Font family: `Inter` (Google Fonts)
- Heading scale: 32px / 24px / 18px / 16px — weight 600
- Body: 14px / 16px — weight 400
- Monospace (URLs, hashes): `JetBrains Mono`

---

## BACKEND API INTEGRATION

**Base URL:** `https://your-api-domain.com` (store in `.env` as `VITE_API_BASE_URL`)

**Authentication:**
- Register device on first load → store JWT in `localStorage`
- Attach header to all subsequent requests: `Authorization: Bearer <accessToken>`
- `deviceId`: Generate a UUID v4 and persist in `localStorage` as `safesurf_device_id`

### Endpoints to integrate:

#### 1. Register Device
```
POST /api/v1/auth/register
Body: { deviceId, platform: "web", appVersion: "1.0.0" }
Response: { success, data: { accessToken, expiresIn, deviceId } }
```

#### 2. Get App Config
```
GET /api/v1/config
Response: { success, data: { weights, thresholds, maintenance, maintenanceMessage, minimumAppVersion, featureFlags } }
```
- Fetch on app startup
- If `maintenance: true` → show maintenance screen and block usage
- Cache config in Zustand store for use across the app

#### 3. Scan URL ⭐ (Core Feature)
```
POST /api/v1/scan
Headers: Authorization: Bearer <token>
Body: { url: "https://..." }
Response: { success, data: { url, riskScore, status, sources, scanTimeMs, isCached, scannedAt } }
```

**Status → UI Mapping:**
| status | Color | Icon | Message |
|---|---|---|---|
| `SAFE` | Green (#22C55E) | ShieldCheck | "This URL appears safe to visit." |
| `SUSPICIOUS` | Amber (#F59E0B) | AlertTriangle | "Proceed with caution. Moderate risk detected." |
| `DANGEROUS` | Red (#EF4444) | ShieldX | "Do not visit this URL. Confirmed threat." |
| `UNKNOWN` | Gray (#6B7280) | HelpCircle | "Safety could not be verified. Treat as unsafe." |

#### 4. Report False Negative
```
POST /api/v1/report
Body: { url, originalStatus, originalRiskScore, userDescription }
```

#### 5. Top Malicious URLs
```
GET /api/v1/threats/top?page=0&pageSize=20
```

#### 6. Global Stats
```
GET /api/v1/stats
```

#### 7. Search Threat Database
```
GET /api/v1/search?page=0&size=20&q=<query>
```

#### 8. Top Dangerous Domains
```
GET /api/v1/top-domains?page=0&size=20
```

### Axios Configuration
```typescript
// src/lib/api.ts
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

// Request interceptor: attach JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('safesurf_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: handle 401 (re-register), 429 (rate limit toast), 503 (maintenance)
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const status = error.response?.status;
    if (status === 401) { /* clear token, re-register */ }
    if (status === 429) { toast.error('Too many requests. Please wait.'); }
    if (status === 503) { /* redirect to /maintenance */ }
    return Promise.reject(error);
  }
);
```

---

## APP STRUCTURE

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Layout.tsx
│   ├── scanner/
│   │   ├── UrlInput.tsx
│   │   ├── ScanResult.tsx
│   │   ├── RiskBadge.tsx
│   │   ├── SourceBreakdown.tsx
│   │   └── ScanHistory.tsx
│   ├── dashboard/
│   │   ├── StatCard.tsx
│   │   ├── ThreatTable.tsx
│   │   └── DomainTable.tsx
│   └── ui/
│       ├── Spinner.tsx
│       ├── EmptyState.tsx
│       └── Pagination.tsx
├── pages/
│   ├── HomePage.tsx         ← Main scanner
│   ├── DashboardPage.tsx    ← Stats & threat intel
│   ├── SearchPage.tsx       ← Search threat DB
│   ├── MaintenancePage.tsx  ← 503 handler
│   └── NotFoundPage.tsx
├── store/
│   ├── authStore.ts         ← deviceId, token, isAuthenticated
│   ├── configStore.ts       ← app config from /api/v1/config
│   └── scanStore.ts         ← scan results, history (last 20 in localStorage)
├── hooks/
│   ├── useScan.ts
│   ├── useConfig.ts
│   └── useStats.ts
├── lib/
│   └── api.ts
├── types/
│   └── index.ts
└── App.tsx
```

---

## PAGES — DETAILED SPECIFICATIONS

### 1. HOME PAGE (`/`) — URL Scanner

**Layout:** Full-height centered layout with background grid pattern (CSS-only, subtle).

**Hero Section:**
- Shield icon (large, 64px, primary color)
- H1: "Is this URL safe?"
- Subtitle: "Paste any link below to check it against multiple security databases instantly."

**URL Input Section:**
- Large text input (full-width, monospace font for URLs)
- Placeholder: `https://example.com`
- "Scan" button (primary, with search/scan icon)
- Input validation: if not http/https → prepend `https://` automatically and show a subtle inline notice
- Disable button and show spinner while scanning

**Loading State:**
- Animated progress bar (indeterminate)
- Text cycling: "Checking Google Safe Browsing..." → "Querying VirusTotal..." → "Analyzing SSL..." (use setTimeout 800ms intervals)
- Note: this is a UI illusion since backend does it sequentially; use the `scanTimeMs` from response to time it naturally

**Scan Result Card** (appears below input after scan):

```
┌─────────────────────────────────────────────────────┐
│  [STATUS BADGE]  riskScore: 82/100                  │
│  ─────────────────────────────────────────────────  │
│  🔗 https://example.com          [Copy] [Report]    │
│  Scanned: 2 seconds ago  ·  142ms  ·  Cached: No   │
│  ─────────────────────────────────────────────────  │
│  SOURCE BREAKDOWN:                                  │
│  ├─ Google Safe Browsing   ● FLAGGED (MALWARE)     │
│  ├─ VirusTotal             12 malicious / 70 total │
│  ├─ AbuseIPDB              Confidence: 88% · RU   │
│  ├─ SSL Certificate        ✗ Invalid · ✗ Expired   │
│  └─ Heuristic Analysis     Score: 20 — "Suspicious keyword" │
└─────────────────────────────────────────────────────┘
```

**Risk Score Visualization:** Circular progress ring (SVG) from 0-100, colored by status.

**Report False Negative Modal:**
- Triggered by "Report" button in result card
- Form: pre-filled URL + status + optional user description textarea
- POST to `/api/v1/report`

**Scan History** (below result, collapsible):
- Last 20 scans stored in `localStorage`
- Shown as compact list with status badge, URL (truncated), timestamp
- Click to re-run scan

---

### 2. DASHBOARD PAGE (`/dashboard`) — Threat Intelligence

**Stats Row (4 cards):**
- Total Scans
- Dangerous URLs Found
- Threats Blocked Today
- Active Threat Signatures
(Data from `GET /api/v1/stats`)

**Two-column layout:**

**Left (60%): Top Malicious URLs Table**
- Columns: Rank, URL, Risk Score, Status, Detections
- Status shown as colored badge
- Paginated (20/page)
- Data from `GET /api/v1/threats/top`

**Right (40%): Top Dangerous Domains**
- Compact card list with domain, score, country flag emoji
- Data from `GET /api/v1/top-domains`

---

### 3. SEARCH PAGE (`/search`) — Threat Database Search

- Search bar (autofocus)
- Results table: URL, Status, Risk Score, Last Seen
- Debounce 400ms
- Empty state: "No threats found matching your search."
- Data from `GET /api/v1/search?q=<query>`

---

### 4. MAINTENANCE PAGE (`/maintenance`)

- Full-screen centered layout
- Large wrench icon
- Title: "SafeSurf is currently under maintenance"
- Display `maintenanceMessage` from config if not null
- "Check back later" message, no navigation

---

## COMPONENT SPECIFICATIONS

### `RiskBadge`
```tsx
// Props: status: 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS' | 'UNKNOWN'
// Renders: colored pill with icon + label
// SAFE → green bg, shield-check icon
// SUSPICIOUS → amber bg, alert-triangle icon
// DANGEROUS → red bg, shield-x icon
// UNKNOWN → gray bg, help-circle icon
```

### `SourceBreakdown`
```tsx
// Props: sources from scan response
// Renders each source as a row with:
//   - Source name (left)
//   - Key metric (right, colored if flagged)
// Sources: googleSafeBrowsing, virusTotal, abuseIpDb, ssl, heuristic, securitySnacksFlagged
```

### `ScanHistory`
```tsx
// Read/write from localStorage key: 'safesurf_scan_history'
// Max 20 entries (FIFO)
// Each entry: { url, status, riskScore, scannedAt }
// Click entry → populate input + auto-scan
```

### `Spinner`
```tsx
// Tailwind animate-spin on a circle SVG
// Size variants: sm (16px), md (24px), lg (40px)
```

---

## STATE MANAGEMENT (Zustand)

### `authStore`
```typescript
interface AuthState {
  deviceId: string | null;        // persisted in localStorage
  token: string | null;           // persisted in localStorage
  isAuthenticated: boolean;
  register: () => Promise<void>;  // calls POST /api/v1/auth/register
  logout: () => void;
}
```

### `configStore`
```typescript
interface ConfigState {
  config: AppConfig | null;
  isLoading: boolean;
  isMaintenanceMode: boolean;
  fetchConfig: () => Promise<void>;
}
```

### `scanStore`
```typescript
interface ScanState {
  result: ScanResult | null;
  isLoading: boolean;
  error: string | null;
  history: ScanHistoryItem[];
  scanUrl: (url: string) => Promise<void>;
  clearResult: () => void;
}
```

---

## TYPESCRIPT TYPES

```typescript
// src/types/index.ts

export type RiskStatus = 'SAFE' | 'SUSPICIOUS' | 'DANGEROUS' | 'UNKNOWN';

export interface ScanResult {
  url: string;
  riskScore: number;
  status: RiskStatus;
  sources: {
    googleSafeBrowsing?: { flagged: boolean; threatType?: string };
    virusTotal?: { malicious: number; suspicious: number; harmless: number; totalEngines: number };
    abuseIpDb?: { confidenceScore: number; countryCode: string; isTor: boolean };
    ssl?: { isValid: boolean; isExpired: boolean };
    heuristic?: { riskScore: number; findings: string[] };
    securitySnacksFlagged?: boolean;
  };
  scanTimeMs: number;
  isCached: boolean;
  scannedAt: string;
}

export interface AppConfig {
  weights: { google: number; virusTotal: number; abuseIpDb: number };
  thresholds: { safe: number; suspicious: number };
  timeoutMs: number;
  maintenance: boolean;
  maintenanceMessage: string | null;
  minimumAppVersion: string;
  featureFlags: { enableHeuristics: boolean };
  offlineThreatList: string[];
}

export interface ApiError {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path: string;
  requestId: string;
}
```

---

## APP INITIALIZATION FLOW

```
App.tsx mounts
  │
  ├─ 1. authStore.register()
  │       ├─ Check localStorage for deviceId + token
  │       └─ If missing → POST /api/v1/auth/register → save to localStorage
  │
  ├─ 2. configStore.fetchConfig()
  │       ├─ GET /api/v1/config
  │       ├─ If maintenance: true → <Navigate to="/maintenance" />
  │       └─ Cache in Zustand
  │
  └─ 3. Render Router with routes
```

---

## ERROR HANDLING & UX

| HTTP Status | Behavior |
|---|---|
| `400` | Show inline error: "Invalid URL format." below input |
| `401` | Clear token, re-call register(), retry once |
| `429` | Toast: "Slow down! Too many scans. Try again in a moment." |
| `503` | Redirect to `/maintenance` page |
| Network error | Toast: "Connection failed. Check your internet." |

**Fail-Closed Rule:** If status is `UNKNOWN`, show this banner:
> ⚠️ Safety could not be verified for this URL. Treat it as potentially unsafe until confirmed.

**Input validation (frontend):**
- Empty input → shake animation on button
- Not a URL → inline error "Please enter a valid URL starting with http or https"
- Local/private IP → error "Private IP addresses cannot be scanned"
- Auto-prepend `https://` if user enters `example.com` (no scheme)

---

## NAVBAR

```
[🛡️ SafeSurf]          [Scanner] [Dashboard] [Search]      [GitHub icon]
```

- Active route highlighted with primary color underline
- Mobile: hamburger menu → slide-down drawer
- Show a pulsing green dot if app config loaded successfully (API healthy)

---

## RESPONSIVE DESIGN

- Breakpoints: mobile (<640px), tablet (640-1024px), desktop (>1024px)
- Mobile: stack all columns vertically, full-width input, bottom-sheet for scan result details
- Tablet: 2-column dashboard layout
- Desktop: full layout as specified

---

## ACCESSIBILITY

- All interactive elements have `aria-label`
- Status badges include `role="status"` and descriptive text (not just color)
- Loading states announce via `aria-live="polite"`
- Focus trap in report modal
- Color is never the only indicator — always paired with icon + text

---

## ENVIRONMENT VARIABLES

```env
# .env
VITE_API_BASE_URL=https://your-backend-domain.com
VITE_APP_VERSION=1.0.0
VITE_APP_NAME=SafeSurf
```

---

## DELIVERABLES EXPECTED

Generate ALL of the following files, fully implemented and ready to run with `npm install && npm run dev`:

1. `package.json` — all dependencies listed
2. `vite.config.ts`
3. `tailwind.config.js` — with custom color tokens above
4. `src/types/index.ts`
5. `src/lib/api.ts` — Axios instance with interceptors
6. `src/store/authStore.ts`
7. `src/store/configStore.ts`
8. `src/store/scanStore.ts`
9. `src/hooks/useScan.ts`
10. `src/hooks/useStats.ts`
11. `src/components/layout/Navbar.tsx`
12. `src/components/layout/Layout.tsx`
13. `src/components/ui/Spinner.tsx`
14. `src/components/ui/EmptyState.tsx`
15. `src/components/ui/Pagination.tsx`
16. `src/components/scanner/UrlInput.tsx`
17. `src/components/scanner/RiskBadge.tsx`
18. `src/components/scanner/ScanResult.tsx`
19. `src/components/scanner/SourceBreakdown.tsx`
20. `src/components/scanner/ScanHistory.tsx`
21. `src/components/dashboard/StatCard.tsx`
22. `src/components/dashboard/ThreatTable.tsx`
23. `src/components/dashboard/DomainTable.tsx`
24. `src/pages/HomePage.tsx`
25. `src/pages/DashboardPage.tsx`
26. `src/pages/SearchPage.tsx`
27. `src/pages/MaintenancePage.tsx`
28. `src/pages/NotFoundPage.tsx`
29. `src/App.tsx` — Router + initialization logic
30. `src/main.tsx`
31. `index.html`

Generate each file completely. Do not use placeholder comments like `// TODO`. Every component must be fully implemented.
