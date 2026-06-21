# GoLink

**Compliance & invoicing for GCC creators** — a high-fidelity, fully clickable prototype.

GoLink combines a creator-native **link-in-bio** page with the **compliance & invoicing toolkit** that new GCC regulations require — one unified platform for **Kuwait** (Decree Law 10/2026 · MyFatoorah) and **Saudi Arabia** (Mawthooq · ZATCA), topped by a **verified compliance badge** that builds brand trust.

> Prototype only — all data is mock/in-memory. No backend, database, or real payments.

## Features

- **Fully bilingual** (Arabic + English) with complete **RTL/LTR** layout mirroring driven by a language toggle.
- **Dual currency everywhere** — every price shows both **KWD and SAR** side by side.
- **One unified platform** — no region selector; Kuwait + Saudi compliance always shown together.
- Three interfaces: marketing site, creator dashboard, and the public link-in-bio page.
- Brand: lime-green `#ccdf7d` + ink-black `#231f20`, chain-link "Go Link" logo.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- Tailwind CSS
- `lucide-react` icons
- Fonts: Poppins (Latin) + Tajawal (Arabic) via `next/font`

## Getting started

```bash
npm install
npm run dev
```

Then open **http://localhost:3000**.

## Routes

| Route | Description |
|---|---|
| `/` | Marketing landing page |
| `/signup` | Sign-up → checkout / collab-video → onboarding flow |
| `/login` | Login (any credentials work) |
| `/dashboard` | Creator dashboard home |
| `/dashboard/links` | Profile & links editor + live preview |
| `/dashboard/services` | Services menu |
| `/dashboard/compliance` | Verification, frameworks & 5-year archive |
| `/dashboard/messages` | Inbox |
| `/dashboard/clients` | Client list |
| `/dashboard/invoices` | Invoices + new-invoice form (auto tax) |
| `/dashboard/bank` | Bank / payout details |
| `/dashboard/zatca` | ZATCA integration status |
| `/u/[handle]` | Public link-in-bio page (e.g. `/u/ahmed`) |

## Project structure

```
app/            routes (marketing, auth, dashboard, public page)
components/      shared UI (Header, Sidebar, Price, LinkInBio, …)
context/         language + auth state
lib/             i18n strings, mock data, pricing plans
```
