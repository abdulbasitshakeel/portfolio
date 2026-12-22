# Abdul Basit Shakeel — Portfolio

Personal developer portfolio for **Abdul Basit Shakeel**, built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, and Lenis.

## Tech Stack

- **Framework:** Next.js 16 (App Router & Turbopack)
- **Language:** TypeScript & React 19
- **Styling & Typography:** Tailwind CSS v4 & `Mona_Sans` via `next/font/google`
- **Motion & Scrolling:** GSAP (`ScrollTrigger`, `@gsap/react`) & Lenis
- **Icons:** `lucide-react`

## Scripts

```bash
npm run dev      # Start development server
npm run build    # Create production build
npm run start    # Serve production build
npm run lint     # Run ESLint
```

## Environment Variables

All variables are optional. Create a `.env.local` file (or set them in Vercel) to override defaults:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (defaults to `https://basit-shakeel.vercel.app`)
- `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` — Web3Forms access key used by the contact form, which submits directly from the browser to Web3Forms (falls back to the key in `ContactSection.tsx`)
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console **meta-tag** token. Only needed if verifying by meta tag; ownership is currently verified with `public/google7398d7d9d9373bf7.html`

Used only by the server route `src/app/api/contact/route.ts` (not called by the current contact form):

- `RESEND_API_KEY` / `CONTACT_FROM_EMAIL` — Resend delivery
- `WEB3FORMS_ACCESS_KEY` — Web3Forms relay key
