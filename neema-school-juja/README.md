# Neema School Juja — Website

A responsive React + Vite school website prepared by Mwotsam Tech.

## Included
- Seven public pages: Home, About, Academics, Activities, School Life, Admissions and Contact.
- Responsive mobile navigation and layouts.
- School identity based on the supplied brochure.
- Click-to-call, email, Google Maps search and WhatsApp contact.
- Admission enquiry and school-visit forms.
- Local image assets (no remote image dependencies for the website photography).
- Vercel SPA rewrite configuration.

## Important launch checks
This is a working website starter/product build, but it is **not yet approved for public launch**. Before presenting it as the school's official website:

1. Replace all files named `*-illustrative.jpg` with real, school-approved photographs. Current image assets are cropped from generated website concept imagery and are illustrative only; they do not depict verified Neema School facilities, students or activities.
2. Obtain written permission to use the school logo and identifiable student photographs. Add the official high-resolution logo if supplied.
3. Verify the school's email address. The address in `src/data/school.js` is transcribed from the brochure and must be confirmed.
4. Confirm the phone number, exact location and Google Maps pin.
5. Replace generic social media profile URLs in `src/data/school.js` with official school account URLs, or remove the links.
6. Confirm admissions availability, learning levels and all public-facing school wording with the administration.
7. Test the enquiry and visit-request flows on a phone with WhatsApp installed.

## Enquiry integration — how it works
The admission and visit forms validate required fields in the browser, then open WhatsApp with a prefilled message to the school's brochure phone number. The parent must press Send in WhatsApp. **The website does not store submissions or automatically send them.** This is intentional for the first release so the school can receive enquiries without a database or admin dashboard. A managed form endpoint or database-backed admissions inbox can be added later with the school's approval.

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production files are generated in `dist/`.

## Deploy to Vercel
1. Create a Git repository and push this project.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy and test every route directly (for example `/admissions`).
7. Connect the domain after the school approves and registers it.

The included `vercel.json` rewrites page routes to the SPA entry point.

## Domain ownership
Register the final domain in the school's name or an account controlled by the school. Mwotsam Tech can configure DNS and deployment with delegated access. Confirm domain availability before quoting a specific domain.

## Updating school details
Edit `src/data/school.js`. Learning levels and activities are also maintained there.

## Suggested future upgrade
A separate, authenticated admissions dashboard can later store, review and manage enquiries. It is deliberately excluded from this first public website release.
