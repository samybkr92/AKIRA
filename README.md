# AKIRA V4.0 - The Algerian Commerce Intelligence Platform

> **"YOUR ORDERS. OUR INTELLIGENCE."**  
> Reduce failed deliveries, automate your COD operations, and grow your Algerian commerce business with one intelligent platform.

[![Vite](https://img.shields.io/badge/Vite-6.4-blue?logo=vite)](https://vitejs.dev/)
[![React](https://img.shields.io/badge/React-18.3-61dafb?logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![58 Wilayas](https://img.shields.io/badge/Algeria-58%20Wilayas-0055FF)]()
[![Chargily Pay](https://img.shields.io/badge/Payment-Chargily%20Pay%20DZD-00b894)]()

---

## Overview

**AKIRA V4.0** is an enterprise-grade commercial SaaS platform engineered specifically for the realities of Algerian Cash On Delivery (COD) commerce. AKIRA integrates:

- **Public Marketing Website**: Scroll-driven landing page built around a scrubbed 3D film, live interactive Anti-Retour risk simulator, DZD pricing matrix via Chargily Pay, 5 legal compliance pages, and blog resources.
- **Merchant Operating System**: Authenticated control center covering orders, products, inventory quarantine, WhatsApp automation, and couriers.
- **5 Mandatory Core Features**:
  1. **Abandoned Order Recovery** (`/dashboard/marketing/recovery`): Multi-stage WhatsApp sequences (30m, 6h, 24h) with explicit customer consent tracking.
  2. **Wilaya Intelligence** (`/dashboard/analytics/locations`): High-precision geographical analytics covering all 58 wilayas with Yalidine vs. ZR Express courier benchmarking.
  3. **Smart Inventory Intelligence** (`/dashboard/inventory`): Real-time stock reservation rules, parcel return inspection & quarantine protocol, and predictive stockout forecasting.
  4. **AKIRA SaaS Subscription Engine** (`/pricing`, `/dashboard/billing`): Multi-tier DZD monetization (Starter, Pro, Business, Enterprise) with server-side Chargily Pay integration (Edahabia & CIB) and real-time usage meters.
  5. **AI Merchant Assistant** (`/dashboard/ai`): Multi-tenant isolated AI business analyst with distinct verified facts vs. recommendations labeling.
- **Platform Owner Suite** (`/admin`): 14 operational modules for merchant lifecycle management, audit logs, and unit economics.
- **Customer Storefront** (`/store/dzair-tech`): Mobile-optimized COD checkout with automatic 58 wilayas calculation.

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
| **Public Landing** | `/` | Scroll-scrubbed film hero, simulator, features & pricing |
| **Features** | `/features` | 7 core pillars of the platform |
| **Pricing DZD** | `/pricing` | Starter, Pro, Business & Enterprise via Chargily Pay |
| **Storefront Demo** | `/store/dzair-tech` | Customer COD purchase flow & abandoned cart capture |
| **Merchant Dashboard**| `/dashboard` | Operational KPIs, orders feed & shortcuts |
| **Feature 1** | `/dashboard/marketing/recovery` | Abandoned cart recovery campaigns |
| **Feature 2** | `/dashboard/analytics/locations`| 58 Wilayas geographic map & carrier analytics |
| **Feature 3** | `/dashboard/inventory` | Stock matrix, quarantine & purchase orders |
| **Feature 4** | `/dashboard/billing` | Usage counters, invoices & subscription upgrade |
| **Feature 5** | `/dashboard/ai` | Tenant-isolated AI business analyst |
| **Platform Owner** | `/admin` | Merchant control center & unit economics |

---

## Design System

- **Palette**: off-black (`#0b0807`) and chocolate brown (`#6b3d24`) as the single accent, cocoa (`#b08468`) for accent text, cream (`#f3ece5`) for type. No gold.
- **Typography**: Geist (titles and interface), Geist Mono (data), IBM Plex Sans Arabic (RTL). Self-hosted through `@fontsource`.
- **Shape**: interactive elements are pills, containers 20px, inputs 12px.
- **Motion**: GSAP ScrollTrigger + Lenis. The landing hero is one continuous pre-rendered film (`public/film/*.webp`), Algeria as a chocolate slab with the 58-wilaya network lighting up, scrubbed frame by frame with the scroll. `prefers-reduced-motion` is respected.
- **Rules**: the landing follows the `design-taste-frontend` skill (see `design-brief.md`): two-line hero, no section labels, one marquee, no em-dashes, real screenshots instead of fake UI.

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

