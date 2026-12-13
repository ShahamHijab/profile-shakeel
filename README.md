# THE HUMAN HEART: Dr. Shakeel Ahmad

Cinematic cardiologist portfolio (Next.js App Router, TypeScript, Tailwind, React Three Fiber, GSAP ScrollTrigger).

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## What the owner must supply
1. **Clinic WhatsApp number** is set to 923314110660 in `.env.example` and `.env.local`. Add the same variable in Vercel.
2. **Google review URL(s)**: `NEXT_PUBLIC_GOOGLE_REVIEW_URL` and `NEXT_PUBLIC_GOOGLE_REVIEWS_VIEW_URL`. Buttons stay hidden until set.
3. **Portrait**: put the photo in `public/images/` and set `portrait` in `src/data/site.ts`.
4. **3D heart model**: `public/models/heart.glb` is included (CC0 per its metadata). Record its source URL in `ASSETS.md`.
5. **Verification** of everything marked `VERIFY` in `src/data/site.ts` (qualifications, years, address, hours, fee, service copy, anatomy text).

## Edit content
All doctor, clinic, service and anatomy text lives in `src/data/site.ts`.

## Deploy (free)
Push to GitHub, import the repo in Vercel (Hobby), add the env vars from `.env.example`, deploy. Set `NEXT_PUBLIC_SITE_URL` to the vercel.app URL.

## Not included in this version
Supabase admin dashboard, journal articles, experience page and privacy policy page. The site runs in static, config-driven mode only. No appointment data is stored.
