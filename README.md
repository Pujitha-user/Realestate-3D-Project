# Pujitha Constructions

## Overview

An interactive foundation for a premium residential project website. The current
phase establishes the visual identity, theme system, typed building inventory,
state management, an orbitable 3D residence placeholder, and a Bun/Elysia API
skeleton.

## Tech Stack

- Next.js App Router, React, and TypeScript (strict mode)
- Tailwind CSS v4
- Three.js with React Three Fiber and Drei
- Zustand for application state
- Framer Motion for entrance transitions
- Bun and Elysia for the API, with CORS and Nodemailer dependencies prepared

## Local Setup

Requirements: Node.js, npm, and Bun.

Start the frontend in one terminal:

```powershell
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Start the API in a second terminal:

```powershell
cd api
bun install
bun run dev
```

The API health endpoint is available at [http://localhost:3001/health](http://localhost:3001/health).

## Environment Variables

Copy `web/.env.example` to `web/.env.local` and set:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL for the API (defaults to `http://localhost:3001`) |

Copy `api/.env.example` to `api/.env` and configure:

| Variable | Description |
| --- | --- |
| `PORT` | API port; defaults to `3001` |
| `FRONTEND_URL` | Frontend origin allowed by CORS |
| `SMTP_HOST`, `SMTP_PORT` | SMTP server host and port |
| `SMTP_USER`, `SMTP_PASS` | SMTP account and app password |
| `MAIL_TO` | Recipient address for viewing requests |

SMTP settings are optional during development (missing values are reported by
name only) and required in production. Keep real credentials in environment
variables; never commit `.env` files.

## Deployment

Deploy `web` as a Next.js project and `api` as a Bun-compatible service. Set
`NEXT_PUBLIC_API_URL`, `FRONTEND_URL`, and the SMTP settings in each hosting
environment as appropriate. The API exposes a health check and a placeholder
contact route; real booking email delivery is not implemented yet.

## Assets & Licences

The architectural scene is composed from procedural Three.js geometry; no
third-party 3D models or images are used. Fraunces and DM Sans are loaded with
`next/font/google` from Google Fonts; both fonts are distributed under the SIL
Open Font License.

## Decisions

- Tailwind CSS v4 theme tokens are declared with `@theme inline` in
  `web/src/app/globals.css`.
- Building inventory is generated deterministically for two towers, twenty
  floors, and four apartments per floor.
- Lighting selection is held in Zustand and reflected through
  `document.documentElement.dataset.theme`; no browser storage is used.
- The backend URL is exposed through `NEXT_PUBLIC_API_URL`; SMTP credentials
  remain in environment variables and are never logged.
