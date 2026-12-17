# TDC Youth — Third Day Chapel

A mobile-first youth community website built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the ZIP.
2. Open `index.html` in a browser, or use VS Code Live Server.
3. Use the bottom navigation to explore the site.

## Included
- Home page with TDC youth photos and a Bible verse
- Community board: create posts, add encouragement reactions and comments
- Prayer wall: submit requests anonymously or with your name; mark that you are praying
- Events page with local RSVP/interest buttons
- Photo gallery
- Basic profile editor and community guidelines
- Mobile-first responsive layout

## Important: current interaction scope
This is a working front-end prototype. Posts, comments, prayer requests, reactions, profile and event interest are stored in the browser's localStorage on the device being used. They are **not yet shared live between different phones**. For a real youth network, connect this front end to a backend with authentication, a shared database, moderation/reporting tools and leader/admin controls. Do not use this prototype to publish sensitive personal or pastoral information.

## Before public launch
- Confirm the church's official contact details, meeting times and venue.
- Get permission from people pictured before publishing the gallery publicly.
- Add youth-leader/admin accounts and moderation.
- Add a privacy notice, reporting/blocking process and age-appropriate safeguarding.
- Connect shared posts, comments, prayer requests and event RSVPs to a secure backend (e.g. Supabase or your existing PostgreSQL/Prisma stack).
