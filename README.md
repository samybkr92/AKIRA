# AKIRA V4.0 - The Algerian Commerce Intelligence Platform

> **"YOUR ORDERS. OUR INTELLIGENCE."**  
> Reduce failed deliveries, automate your COD operations, and grow your Algerian commerce business with one intelligent platform.

[![Vite](https://img.shields.io/badge/Vite-6.4-blue?logo=vite)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![69 Wilayas](https://img.shields.io/badge/Algeria-69%20Wilayas-0055FF)]()
[![Chargily Pay](https://img.shields.io/badge/Payment-Chargily%20Pay%20DZD-00b894)]()

---

## Overview

**AKIRA V4.0** is an enterprise-grade commercial SaaS platform engineered specifically for the realities of Algerian Cash On Delivery (COD) commerce. AKIRA integrates:

- **Public Marketing Website**: Scroll-driven landing page built around a real-time 3D map of the 69 wilayas, live interactive Anti-Retour risk simulator, DZD pricing matrix via Chargily Pay, 5 legal compliance pages, and blog resources.
- **Merchant Operating System**: Authenticated control center covering orders, products, inventory quarantine, WhatsApp automation, and couriers.
- **5 Mandatory Core Features**:
  1. **Abandoned Order Recovery** (`/dashboard/marketing/recovery`): Multi-stage WhatsApp sequences (30m, 6h, 24h) with explicit customer consent tracking.
  2. **Wilaya Intelligence** (`/dashboard/analytics/locations`): High-precision geographical analytics covering all 69 wilayas with Yalidine vs. ZR Express courier benchmarking.
  3. **Smart Inventory Intelligence** (`/dashboard/inventory`): Real-time stock reservation rules, parcel return inspection & quarantine protocol, and predictive stockout forecasting.
  4. **AKIRA SaaS Subscription Engine** (`/pricing`, `/dashboard/billing`): Multi-tier DZD monetization (Starter, Pro, Business, Enterprise) with server-side Chargily Pay integration (Edahabia & CIB) and real-time usage meters.
  5. **AI Merchant Assistant** (`/dashboard/ai`): Multi-tenant isolated AI business analyst with distinct verified facts vs. recommendations labeling.
- **Platform Owner Suite** (`/admin`): 14 operational modules for merchant lifecycle management, audit logs, and unit economics.
- **Customer Storefront** (`/store/dzair-tech`): Mobile-optimized COD checkout with automatic 69 wilayas calculation.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
```

---

## Platform Routes

| Section | Route | Description |
|---|---|---|
| **Public Landing** | `/` | Real-time 3D map hero, module gallery, simulator, pricing |
| **Features** | `/features` | 7 core pillars of the platform |
| **Pricing DZD** | `/pricing` | Starter, Pro, Business & Enterprise via Chargily Pay |
| **Storefront Demo** | `/store/dzair-tech` | Customer COD purchase flow & abandoned cart capture |
| **Merchant Dashboard**| `/dashboard` | Operational KPIs, orders feed & shortcuts |
| **Feature 1** | `/dashboard/marketing/recovery` | Abandoned cart recovery campaigns |
| **Feature 2** | `/dashboard/analytics/locations`| 69 Wilayas geographic map & carrier analytics |
| **Feature 3** | `/dashboard/inventory` | Stock matrix, quarantine & purchase orders |
| **Feature 4** | `/dashboard/billing` | Usage counters, invoices & subscription upgrade |
| **Feature 5** | `/dashboard/ai` | Tenant-isolated AI business analyst |
| **Platform Owner** | `/admin` | Merchant control center & unit economics |

---

## Design System

- **Theme**: dark only. Graphite black (`#060807`) with highlighter accents: volt lime `#d2ff3a` (primary), electric cyan `#5fe3ff` (secondary), marker yellow `#ffe45c` (caution), coral `#ff6b5e` (danger).
- **Typography**: Clash Display (titles), Satoshi (text), JetBrains Mono (data), IBM Plex Sans Arabic (RTL). All self-hosted in `public/fonts` and `@fontsource`.
- **Logo**: a lime capital A whose crossbar is a parcel (`src/components/common/AkiraLogo.jsx`, `public/favicon.svg`).
- **Hero**: a real-time WebGL map of the 69 wilayas (`src/components/landing/mapScene.js`, three.js + bloom), drawn from real boundaries. The scroll drives one camera journey in four chapters: risk scan, WhatsApp confirmation network, courier routing (extruded wilayas), delivered and reconciled. It renders at the screen's own resolution, so it stays sharp on any display. Hovering a wilaya shows its card.
- **Motion**: GSAP ScrollTrigger + Lenis. `prefers-reduced-motion` is respected.
- **Map data**: wilaya boundaries © OpenStreetMap contributors (ODbL 1.0), via the `geoalgeria` dataset. Delivery rates and courier assignments on the landing map are demo values.

## What's new in this redesign

| Area | Route | Description |
|---|---|---|
| **Call queue** | `/dashboard/confirmation` | Pending orders sorted by risk, Darija call script, attempt counter, confirm / no-answer / cancel / blacklist |
| **Returns center** | `/dashboard/returns` | Returned parcels with reason, real cost, inspection → restock / damaged, second delivery attempt, reason analytics |
| **Command palette** | `⌘K` / `Ctrl K` anywhere in the app | Jump to any page, find an order by ref, name or phone, quick actions |
| **Live simulator** | `/` | Phone risk scoring and return-loss calculator on the landing page |

---

## License

Proprietary © 2026 AKIRA Technologies S.A.R.L. All rights reserved.

