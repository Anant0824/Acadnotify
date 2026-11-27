# AcadNotify

AcadNotify is a React and Vite frontend for a department-wise digital notice board for ABES Engineering College.

## Run locally

Requirements: Node.js 18 or newer and npm.

```bash
npm install
npm run dev
```

## Deploy on Render

This project is configured as a Render static site in `render.yaml`. Connect the project repository to Render and create a Blueprint from that file. It sets the build command to `npm ci && npm run build`, publishes `dist`, and rewrites client-side routes to `index.html`.

If setting it up manually in the Render dashboard, choose **New → Static Site** and set:

- Build command: `npm ci && npm run build`
- Publish directory: `dist`

Add a rewrite rule from `/*` to `/index.html` so React Router URLs work when opened directly or refreshed. No environment variables are required for this frontend build.

## Current data and access model

The included notice, event, and notification records are sample content. User-created records and preferences are saved in the current browser's `localStorage`; they do not sync to other users or devices. The Student, Faculty, and Admin selector is a UI preview switch, not authentication or authorization. This frontend has no API, database, identity provider, or server-side access controls. Connect those services and enforce roles on the server before using it with real campus information or publishing it as an operational notice system.
