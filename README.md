# StudioSpace — Creative Studio Marketplace (Frontend)

**Status:** Frontend-first prototype. The user interface is complete and navigable; an Express + MongoDB + BetterAuth backend has **not** been connected. Demo data and browser storage simulate workflows to enable frontend review. **Do not deploy demo authentication or browser-storage operations as production security.**

**Live site URL:** _Not deployed yet — replace this line with your Vercel URL after deployment._

## Features

- Responsive Next.js App Router UI with a three-slide Swiper hero, featured studios, category exploration and informative content sections.
- Studio search, category filters, hourly price slider, sorting and studio details pages with gallery, amenities and booking modal.
- Demo login, registration validation, profile dropdown, protected dashboard routes and toast feedback (no native `alert`).
- Create, update and delete studio listings with confirmation dialog; studio form supports image URLs and optional imgbb upload.
- Request bookings, view booking states and cancel pending requests in a frontend-only demo; save studios to a wishlist.
- Light/dark theme toggle, loading skeletons, custom 404 page, mobile navigation, empty states and consistent components.
- `lib/api.ts` centralizes future HTTP calls with `credentials: 'include'` for backend HTTPOnly-cookie sessions.

## Stack

Next.js 15 (App Router), TypeScript, React 19, Tailwind CSS 3, Swiper.js, Lucide React and Sonner.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`. To verify types and production output:

```bash
npm run typecheck
npm run build
```

## Frontend demo examiner credentials

| Role | Email | Password |
| --- | --- | --- |
| Creator demo | `demo@studiospace.com` | `Demo123` |
| Host demo | `host@studiospace.com` | `Host123` |

This is **UI simulation only**. Demo credentials are explicitly hardcoded in `context/AppContext.tsx` and are not a real authentication service. Registration stores a demo-only password digest in browser storage and then redirects to Login; registered demo profiles can sign in. This is NOT secure production authentication and must be replaced with BetterAuth. Google sign-in is deliberately unavailable and displays a toast rather than pretending to sign in.

## Routes

| URL | Purpose | Access |
| --- | --- | --- |
| `/` | Landing page | Public |
| `/studios` | All studios & filters | Public |
| `/studios/[id]` | Studio detail & booking request | Public, login to book |
| `/how-it-works`, `/about` | Informational pages | Public |
| `/login`, `/register` | Authentication forms | Public |
| `/dashboard` | Host/creator dashboard | Demo protected |
| `/add-studio` | Create a listing | Demo protected |
| `/my-listings` | Manage owned studios | Demo protected |
| `/studios/edit/[id]` | Update a studio | Demo protected, owner filtered |
| `/my-bookings` | Reservations & cancellation | Demo protected |

## Connecting the backend (next phase)

1. Set `NEXT_PUBLIC_API_URL` in `.env.local` to the deployed Express API. Connect `api.studios()` and `api.featured()` to real MongoDB queries; featured data should use `.limit(6)` server-side.
2. Replace browser-storage `AppProvider` demo methods with API requests. Use BetterAuth, MongoDB adapter and an HTTPOnly cookie-backed session; implement session restoration on refresh. Never put JWTs in `localStorage`.
3. Validate all mutations, `ownerEmail`, rates and time windows on the server. Enforce 401/403 and verify slot overlaps with **Confirmed** bookings atomically before creating bookings.
4. Implement actual login, registration, Google OAuth, logout and a session status endpoint. The API client already sends cookies with requests.
5. Connect imgbb with `NEXT_PUBLIC_IMGBB_API_KEY` only for a frontend test key; prefer server-mediated image uploads for controlled production use.
6. Implement review data, host approval/status updates, newsletter integration and optionally invoices / persisted wishlists.

## GitHub commit guideline

This archive does not contain a fabricated commit history. Make at least **15 substantive client-side commits** as you implement/review the frontend, e.g. setup, design tokens, navbar, footer, hero, featured cards, categories, filters, details, booking form, auth UI, guards, listing forms, booking list, dashboard, dark mode, and tests. The backend phase requires at least 8 real commits.

## Notes

- Image URLs are loaded from Unsplash CDN and require an internet connection.
- Demo local storage is browser-specific and will not synchronize between users.
- Demo double-booking validation only checks locally held confirmed bookings; secure conflict prevention must live on the server.
- No invented production live URL, real reviews, host guarantees, or verified profiles are asserted by this prototype.
