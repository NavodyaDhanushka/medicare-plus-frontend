# MediCare Plus — Frontend (Next.js + TypeScript)

The user interface for the MediCare Plus healthcare web application. Built
with Next.js 14 (App Router), TypeScript and Tailwind CSS, with role-aware
pages for Patients, Doctors and Admins.

---

## Prerequisites

- **Node.js 18 or later** (includes npm)
- The **backend running** (default `http://localhost:8000`) — the frontend
  is a UI layer over the backend API, so the API must be up for data to load.

---

## Setup & run

All commands are run from inside the `frontend` folder.

### 1. Install dependencies

```bash
npm install
```

### 2. Configure the API URL

```bash
copy .env.local.example .env.local      # Windows
cp .env.local.example .env.local        # macOS / Linux
```

`.env.local` contains a single setting:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Leave it as-is unless your backend runs on a different host or port.

### 3. Start the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

> The first `npm run dev` (and `npm run build`) downloads fonts from Google
> Fonts via `next/font`, so it needs an internet connection the first time.
> After that the fonts are cached.

---

## Available scripts

| Command         | Purpose                          |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the development server     |
| `npm run build` | Create a production build        |
| `npm start`     | Serve the production build       |
| `npm run lint`  | Run the linter                   |

---

## Demo logins

Use the accounts created by the backend's seed script (password
`password123` for all). After login you are redirected to the dashboard for
your role.

| Role    | Email                     |
| ------- | ------------------------- |
| Admin   | admin@medicareplus.com    |
| Doctor  | doctor@medicareplus.com   |
| Patient | patient@medicareplus.com  |

---

## Project structure

```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx              Root layout: fonts, AuthProvider, navbar, footer
│   │   ├── page.tsx               Landing page (hero search + categories)
│   │   ├── globals.css            Tailwind layers + reusable component classes
│   │   ├── login/page.tsx
│   │   ├── register/page.tsx
│   │   ├── doctors/page.tsx        Doctor listing with search & filter
│   │   ├── doctors/[id]/page.tsx   Doctor profile + booking + reviews
│   │   ├── services/page.tsx       Service catalogue with category filter
│   │   ├── appointments/page.tsx   Role-aware appointment list
│   │   └── dashboard/
│   │       ├── patient/page.tsx
│   │       ├── doctor/page.tsx
│   │       └── admin/page.tsx      Manage doctors & services, view stats
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── DoctorCard.tsx          Doctor card + star-rating display
│   │   └── ProtectedRoute.tsx      Client-side auth/role guard
│   └── lib/
│       ├── types.ts               TypeScript types mirroring the API
│       ├── api.ts                 Fetch wrapper (base URL, JWT header, errors)
│       └── auth.tsx               Auth context (login / register / logout)
├── package.json
├── tsconfig.json
├── tailwind.config.ts             Design tokens (colours, fonts)
├── next.config.js
├── postcss.config.js
├── .env.local.example
└── README.md
```

---

## Design system

Design tokens live in `tailwind.config.ts`:

- **teal** `#0F766E` — primary / trust colour (navigation, badges, secondary buttons)
- **coral** `#F26B5E` — reserved for the single most important action per screen (booking, registering)
- **teal.soft** `#E6F4F1` — soft mint surface for badges and highlighted filter states
- Display font: **Plus Jakarta Sans** · Body font: **Inter**

Reusable component classes (`.btn-primary`, `.btn-teal`, `.btn-ghost`,
`.card`, `.field`, `.label`, `.badge`) are defined in `globals.css` to keep
the UI consistent across all pages.

---

## How it talks to the backend

- All API calls go through `src/lib/api.ts`, which prefixes every request
  with `NEXT_PUBLIC_API_URL`, attaches the JWT as a `Bearer` token, and
  throws a typed `ApiError` (carrying the HTTP status and server message)
  that pages catch and display inline.
- The logged-in user and token are held in React context (`src/lib/auth.tsx`).
  The token is persisted in `localStorage` so a refresh keeps you logged in.
- `ProtectedRoute` guards the dashboards and appointments pages on the
  client; the backend independently enforces the same role rules on every
  protected endpoint.

---

## Troubleshooting

| Symptom | Cause & fix |
| ------- | ----------- |
| Pages load but no doctors/services appear | The backend isn't running, or `NEXT_PUBLIC_API_URL` is wrong. Start the API and check the value in `.env.local`. |
| CORS errors in the browser console | The frontend origin isn't in the backend's `CORS_ORIGINS`. Add `http://localhost:3000` to that setting in the backend `.env`. |
| Fonts fail / build hangs on first run | First build needs internet to fetch Google Fonts. Connect and retry. |
| Login succeeds but immediately logs out | Token not stored — ensure you're not in a private/incognito window that blocks `localStorage`. |
```