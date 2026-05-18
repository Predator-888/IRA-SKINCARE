# IRA SKINCARE - Development To-Do List

Based on the Product Requirements Document (PRD v1.0), here is the prioritized, actionable to-do list for building the IRA SKINCARE web application.

## Phase 1: Foundation
- [ ] Initialize Next.js 14 project (App Router)
- [ ] Set up Tailwind CSS for styling
- [ ] Install and configure Framer Motion for animations
- [ ] Implement the Design System (Colors, Typography, Animations)
  - [ ] Set up `--ira-cream`, `--ira-beige`, etc. in CSS/Tailwind configuration
  - [ ] Configure `Cormorant Garamond`, `Playfair Display`, and `DM Sans` fonts
- [ ] Build the Global Navigation and Footer
- [ ] Implement the cinematic Page Transition System
- [ ] Build the Hero/Landing Page (`/`)
  - [ ] Full-screen cinematic hero with parallax depth
  - [ ] Scrolling marquee strip
  - [ ] AI Skin Analysis teaser section
  - [ ] Featured products with 3D tilt hover animations
  - [ ] How It Works explainer section
  - [ ] Skin Quiz promo & Testimonials sections

## Phase 2: Core Pages & E-Commerce
- [x] Set up Zustand for lightweight state management (Cart)
- [x] Build the Shop Page (`/shop`)
  - [x] Implement filter bar (Skin Type, Concern, Price Range, Brand Tier)
  - [x] Build the product grid with animated load-in and hover states
  - [x] Add sorting functionality
- [x] Build the Product Detail Page (`/shop/[slug]`)
  - [x] Implement cinematic full-width product image zoom
  - [x] Add animated ingredient highlight breakdown
  - [x] Implement "Is this right for my skin?" integration link
- [x] Implement the Cart interface
- [x] Set up Stripe integration for payments (Checkout)
- [x] Implement User Authentication via NextAuth.js (Google + Email)

## Phase 3: AI & Personalization (Core Differentiators)
- [x] Configure Supabase (Database setup, Storage buckets for photo uploads)
- [x] Build the AI Skin Analysis Tool (`/skin-ai`)
  - [x] Create consent and camera access UI
  - [x] Implement photo upload to Supabase Storage
  - [x] Build "Analyzing" ambient loading screen
  - [x] Integrate Claude Vision API to process images (identify tone, texture, concerns)
  - [x] Generate dynamic results dashboard (Skin score, routine, product recommendations)
- [x] Build the Interactive Skin Quiz (`/skin-quiz`)
  - [x] Develop 6-8 animated question screens with progress bar
  - [x] Build Skin Profile Card results page
- [x] Build User Account Dashboard (`/account`)
  - [x] Allow users to save skin analysis results and track routines
  - [x] View order history

## Phase 4: Content & Polish
- [x] Set up Sanity.io CMS for blog management
- [x] Build Blog Pages (`/blog`)
  - [x] Blog card grid with category filtering
  - [x] Blog Article Page (`/blog/[slug]`) with contextual product CTAs
- [x] SEO & Accessibility
  - [x] Implement dynamic OG images
  - [x] Add structured schema data (Products, Articles, Breadcrumbs)
  - [x] Ensure alt text coverage on all images
- [ ] Performance Optimization
  - [ ] Optimize images (WebP/AVIF)
  - [ ] Ensure Lighthouse score > 90 and all Core Web Vitals are green
- [ ] Cross-device QA (Mobile-first priority)

## Phase 5: Pre-Launch & Analytics
- [ ] Integrate Vercel Analytics and Posthog
- [ ] Conduct soft launch / beta testing
- [ ] Address any final bug fixes or performance tweaks

---

### Key Reminders from PRD:
- **Aesthetic:** Must feel like a premium spa, highly visual and cinematic.
- **Animations:** 600-900ms smooth cinematic transitions; never rushed.
- **Mobile First:** Gen-Z audience primarily accesses via mobile.
- **Privacy:** Images uploaded for AI analysis must be discarded immediately after processing.
