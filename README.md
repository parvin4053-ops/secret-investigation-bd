# SECRET INVESTIGATION BD: Phase 1

## Architecture
Browser -> Next.js on Vercel -> Supabase (Postgres, Auth, private Storage).
Permissions are enforced by Row Level Security and server code (Phase 3), never by hiding buttons.
Maps: Leaflet + OpenStreetMap (Phase 2). Phase 1 has no database and collects no data.

## Files
- app/layout.tsx, app/page.tsx, app/globals.css (design tokens)
- components/Home.tsx (homepage), lib/i18n.ts (Bangla/English text)
- Later: app/districts, app/admin, lib/supabase, supabase/migrations

## Accounts
GitHub and Vercel now; Supabase before Phase 3.

## Run on a computer (Node.js 20 or newer)
npm install
npm run dev   (open http://localhost:3000)

## Run from a phone
1. Create a GitHub repository (tick "Add a README").
2. Open it in a Codespace (desktop-site mode helps), upload the zip.
3. Terminal: unzip -o secret-investigation-bd-phase1.zip && rm *.zip
4. git add . && git commit -m "Phase 1" && git push
5. In Vercel: Add New Project, import the repository, Deploy.

## Test
- Language button switches all text and is remembered after reload.
- Emergency button opens the dialer with 999 (do not place a test call).
- Check a narrow and a wide screen; Tab key shows a gold focus outline.

## Owner must supply
1. Operating person or organisation, contact email.
2. Who verifies alerts and missing-person consent.
3. Logo (optional) and domain.
4. Trusted district/upazila and boundary data source.
5. Local legal and child-safeguarding reviewer.

## 999 source
https://www.itu.int/net4/wsis/stocktaking/Prizes/2025/Details/15149061210000000
Checked 26 Dec 2026. Confirm with Bangladesh Police before launch.
