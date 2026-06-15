# MediCare Plus — Frontend (Next.js + TypeScript)

## Prerequisites

- Node.js 18+
- The backend running (default `http://localhost:8000`)

## Setup & run

```bash
npm install
cp .env.local.example .env.local      # set NEXT_PUBLIC_API_URL if not localhost
npm run dev                           # http://localhost:3000
```

> The first `npm run dev` / `npm run build` fetches fonts from Google Fonts via
> `next/font`, so it needs internet access. After that they're cached.

## Scripts

| Command         | Purpose                          |
| --------------- | -------------------------------- |
| `npm run dev`   | Start the dev server             |
| `npm run build` | Production build                 |
| `npm start`     | Serve the production build       |

## Structure

```
src/
├── app/
│   ├── layout.tsx              Root layout: fonts + AuthProvider + nav/footer
│   ├── page.tsx                Landing page (hero search + categories)
│   ├── globals.css             Tailwind layers + component classes
│   ├── login/ register/        Auth pages
│   ├── doctors/                Listing with search & filter
│   ├── doctors/[id]/           Profile + booking + reviews
│   ├── services/               Service catalogue
│   ├── appointments/           Role-aware appointment list
│   └── dashboard/
│       ├── patient/  doctor/  admin/
├── components/
│   ├── Navbar.tsx  Footer.tsx
│   ├── DoctorCard.tsx          Card + Stars rating display
│   └── ProtectedRoute.tsx      Client-side auth/role guard
└── lib/
    ├── types.ts                Types mirroring the API
    ├── api.ts                  Fetch wrapper (token, errors)
    └── auth.tsx                Auth context (login/register/logout)
```

## Design system

Tailwind tokens live in `tailwind.config.ts`:

- **teal** `#0F766E` — trust / primary
- **coral** `#F26B5E` — reserved for the single most important action (booking)
- **teal.soft** `#E6F4F1` — surfaces, badges
- Display font: Plus Jakarta Sans · Body font: Inter

Reusable classes (`.btn-primary`, `.btn-teal`, `.btn-ghost`, `.card`, `.field`,
`.label`, `.badge`) are defined in `globals.css`.
