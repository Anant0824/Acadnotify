# AcadNotify

AcadNotify is a React and Vite frontend for a department-wise digital notice board for ABES Engineering College.

**Live Demo (Render):** https://acadnotify.onrender.com/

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

- There is no real authentication, authorization, or server-side role enforcement.
- Sign-in requires no credentials — click sign in directly to enter the workspace.
- Accounts created in **User management** (`acadnotify-users` in `localStorage`) are only a local directory list and are not checked during sign-in.
- The included notice, event, and notification records are sample content. User-created records and preferences are saved in the current browser's `localStorage`; they do not sync to other users or devices.
- The Student, Faculty, and Admin selector is a UI preview switch. Connect an API, database, and identity provider with server-side role enforcement before using this with real campus information.
