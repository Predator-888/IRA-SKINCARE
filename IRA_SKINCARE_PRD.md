# Product Requirements Document (PRD)
## IRA SKINCARE — Official Website

**Version:** 1.0  
**Date:** May 2026  
**Status:** Draft  
**Prepared by:** Full Stack Development Team

---

## 1. Executive Summary

IRA SKINCARE is a Gen Z-first skincare brand that bridges the gap between luxury and affordability. The website is not just a storefront — it is an immersive digital experience that combines cinematic design, AI-powered skin analysis, and personalized product guidance. The site must feel like walking into a premium spa while remaining approachable, fun, and deeply personal for a younger audience.

---

## 2. Brand Identity

| Attribute       | Detail                                                     |
|-----------------|------------------------------------------------------------|
| **Brand Name**  | IRA SKINCARE                                               |
| **Positioning** | Premium-feel, dual price range (luxury + budget-friendly)  |
| **Audience**    | Gen Z — ages 18–25, digitally native, skin-conscious       |
| **Tone**        | Confident, Clean, Warm, Empowering                         |
| **Visual Vibe** | Soft & Minimal — creams, beiges, warm pastels              |
| **Language**    | English only                                               |

---

## 3. Goals & Success Metrics

### Primary Goals
1. **Sell Products** — Drive e-commerce conversions across both price segments
2. **Brand Awareness** — Tell IRA's story in a cinematic, memorable way
3. **Lead Generation** — Capture users through AI skin analysis, skin quiz, and blog

### Key Success Metrics (KPIs)
| Metric                          | Target              |
|---------------------------------|---------------------|
| Bounce Rate                     | < 35%               |
| Average Session Duration        | > 3 minutes         |
| AI Skin Analysis Completion Rate| > 50% of visitors   |
| Skin Quiz Completion Rate       | > 40% of visitors   |
| Add-to-Cart Rate                | > 15%               |
| Conversion Rate (Purchase)      | > 3.5%              |
| Mobile Experience Score         | > 90 (Lighthouse)   |
| Core Web Vitals                 | All Green           |

---

## 4. Recommended Tech Stack

### Frontend
| Layer            | Technology                        | Reason                                                        |
|------------------|-----------------------------------|---------------------------------------------------------------|
| Framework        | **Next.js 14 (App Router)**       | SEO, SSR, image optimization, fast routing                    |
| Styling          | **Tailwind CSS**                  | Rapid, consistent, utility-first styling                      |
| Animations       | **Framer Motion**                 | Cinematic transitions, scroll animations, gesture support     |
| 3D / Effects     | **Three.js / React Three Fiber**  | 3D product showcases if needed                                |
| State Management | **Zustand**                       | Lightweight, perfect for cart + quiz state                    |

### Backend
| Layer            | Technology                        | Reason                                                        |
|------------------|-----------------------------------|---------------------------------------------------------------|
| Runtime          | **Node.js + Next.js API Routes**  | Unified codebase, serverless-ready                            |
| Database         | **Supabase (PostgreSQL)**         | Auth, real-time, storage for AI image uploads                 |
| Auth             | **NextAuth.js**                   | Social login (Google) + email — ideal for Gen Z               |
| Payments         | **Razorpay**                      | Best-in-class, global, with Gen Z-friendly options (UPI, Netbanking, Cards, etc) |
| CMS (Blog)       | **Sanity.io**                     | Headless, real-time, structured content                       |

### AI Skin Analysis
| Layer            | Technology                        | Reason                                                        |
|------------------|-----------------------------------|---------------------------------------------------------------|
| Vision Model     | **Claude claude-sonnet-4-20250514 (Anthropic API)** | Photo analysis, primary/secondary skin issue detection        |
| Image Upload     | **Supabase Storage**              | Secure, temporary storage for skin photos                     |
| Guidance Engine  | **Claude API (conversational)**   | Personalized product and routine recommendations              |

### Deployment
| Layer            | Technology                        |
|------------------|-----------------------------------|
| Hosting          | **Vercel**                        |
| CDN              | **Vercel Edge Network**           |
| Analytics        | **Vercel Analytics + Posthog**    |

---

## 5. Site Architecture & Pages

```
IRA SKINCARE
│
├── / ──────────────── Hero / Landing Page
├── /shop ──────────── Shop (All Products)
│   └── /shop/[slug] ─ Product Detail Page (PDP)
├── /skin-quiz ─────── Interactive Skin Quiz
├── /skin-ai ───────── AI Skin Analysis Tool  ← CORE DIFFERENTIATOR
├── /blog ──────────── Blog & Skin Tips
│   └── /blog/[slug] ─ Blog Article Page
├── /cart ──────────── Cart
├── /checkout ──────── Checkout (Razorpay)
├── /account ───────── User Account / Routine Tracker
└── /about ─────────── Brand Story (optional v2)
```

---

## 6. Page-by-Page Specifications

---

### 6.1 Hero / Landing Page (`/`)

**Purpose:** Make an unforgettable first impression. Convert visitors into explorers.

**Sections:**
1. **Full-screen Cinematic Hero**
   - Looping ambient video or high-res image with parallax depth
   - IRA logo fades in with staggered letter animation
   - Tagline appears with a soft reveal
   - Two CTAs: `Discover Your Skin` (→ AI tool) and `Shop Now`

2. **Scrolling Marquee Strip** — rotating brand values (Clean · Conscious · Clinical · For You)

3. **AI Skin Analysis Teaser Section**
   - Bold headline + animated phone mockup showing the AI in action
   - CTA: `Scan Your Skin — It's Free`

4. **Featured Products** — 4–6 cards with hover animations, price badge (Budget / Premium tag)

5. **How It Works** — 3-step animated explainer (Scan → Quiz → Shop)

6. **Skin Quiz Promo Section** — lifestyle image, quiz entry CTA

7. **Testimonials / Social Proof** — scroll-based reveal, real skin transformation stories

8. **Blog Preview** — 3 latest articles

9. **Footer** — Links, newsletter signup, social icons

**Animations:**
- Full-screen cinematic transition on scroll (sections snap into view like film cuts)
- Cursor: custom soft-glow cursor
- Text: staggered character/word reveals on scroll
- Cards: subtle 3D tilt on hover (perspective transform)

---

### 6.2 Shop / Products (`/shop`)

**Purpose:** Browse and purchase with delight.

**Features:**
- Filter bar: Skin Type · Concern · Price Range · Brand Tier (Premium / Budget)
- Product grid with animated load-in
- Each card: product image, name, concern badge, price, quick-add to cart
- Hover: secondary image swap + "Add to Cart" floats up
- Sort by: Recommended / Price / Newest / Best for Your Skin (AI-powered)

**Product Detail Page (`/shop/[slug]`):**
- Cinematic full-width product image with zoom
- Ingredient highlight section (animated breakdown)
- "Is this right for my skin?" → links to AI tool with product context
- Reviews, before/after images
- Related products

---

### 6.3 Skin Quiz (`/skin-quiz`)

**Purpose:** Personalize the shopping experience without needing the AI tool.

**Flow:**
- 6–8 animated question screens (one question per screen, full-page transition)
- Questions: skin type, primary concern, age group, routine habits, environment, budget
- Progress bar at top
- Results page: Skin Profile Card + curated product recommendations
- Option to save results to account or share as image (Gen Z-native)

**Animation:** Each question slides/fades in cinematically. Results page has a dramatic reveal.

---

### 6.4 AI Skin Analysis Tool (`/skin-ai`)

**Purpose:** IRA's #1 differentiator — a free, instant, AI-powered skin consultation.

**Flow:**
```
Step 1 → Consent & Instructions screen
Step 2 → Camera access / photo upload (front-facing, good lighting guide shown)
Step 3 → "Analyzing your skin..." loading screen (ambient animation)
Step 4 → Results dashboard:
          - Primary skin issue (e.g., Dehydration)
          - Secondary issue (e.g., Uneven tone)
          - Skin score / health meter
          - Personalized routine (Morning + Night)
          - Recommended IRA products (with direct shop links)
          - "Chat with IRA AI" — follow-up conversational guidance
Step 5 → Save results / Create account to track skin over time
```

**AI Stack:**
- Photo sent to Claude Vision API → identifies skin concerns
- Claude API generates a warm, personalized skin report in IRA's brand tone
- Results tied to user account for progress tracking (v2)

**Privacy:** Photo is analyzed and discarded immediately. Never stored permanently. Clear consent UI.

---

### 6.5 Blog / Tips (`/blog`)

**Purpose:** SEO, Gen Z education, community trust-building.

**Content Pillars:**
1. Skin Education (What is ceramide? How to layer serums?)
2. Ingredient Deep Dives
3. Routine Guides (Beginner · Intermediate · Advanced)
4. Real Skin Stories (UGC-style, community submitted)
5. Budget vs. Premium Breakdowns

**Features:**
- Card grid with category filter
- Estimated read time
- Related articles
- Blog → product links (contextual CTAs)
- Powered by Sanity CMS (non-dev editable)

---

## 7. AI Skin Analysis — Detailed Spec

### Input
- User-uploaded photo (JPEG/PNG, max 5MB)
- Optional: Self-reported skin type (for validation)

### Processing (Claude Vision API)
**System Prompt Direction:**
- Identify: skin tone, texture, visible concerns (acne, dryness, oiliness, hyperpigmentation, redness, fine lines, pores)
- Output: Primary concern, Secondary concern, Skin type inference, Confidence level
- Tone: Warm, non-judgmental, empowering — never clinical or scary

### Output
- Structured JSON: `{ primaryConcern, secondaryConcern, skinType, routine, recommendedProducts[] }`
- Human-readable summary in IRA's brand voice
- Product IDs mapped to live shop inventory

### Privacy & Safety
- Photo processed in-memory, not persisted
- No facial recognition or identity inference
- GDPR + CCPA compliant consent flow
- Under-18 safeguard messaging

---

## 8. Design System

### Color Palette
| Token             | Value          | Usage                        |
|-------------------|----------------|------------------------------|
| `--ira-cream`     | `#FAF6F1`      | Primary background           |
| `--ira-beige`     | `#E8DDD0`      | Section backgrounds, cards   |
| `--ira-warm-tan`  | `#C4A882`      | Accents, borders             |
| `--ira-blush`     | `#E8C4B8`      | Highlights, CTAs             |
| `--ira-deep`      | `#2C1810`      | Text, headings               |
| `--ira-white`     | `#FEFEFE`      | Cards, overlays              |
| `--ira-sage`      | `#A8B89C`      | Nature-inspired accents      |

### Typography
| Role          | Font                    | Weight   |
|---------------|-------------------------|----------|
| Display/Hero  | **Cormorant Garamond**  | 300, 600 |
| Headings      | **Playfair Display**    | 400, 700 |
| Body          | **DM Sans**             | 300, 400 |
| Labels/UI     | **DM Sans**             | 500, 600 |

### Animation Principles
| Principle         | Specification                                      |
|-------------------|----------------------------------------------------|
| Transition Speed  | 600ms–900ms (cinematic, never rushed)              |
| Easing            | `cubic-bezier(0.16, 1, 0.3, 1)` (expo out)        |
| Scroll Trigger    | Framer Motion `whileInView`, 15% threshold         |
| Page Transitions  | Full-screen wipe with IRA cream color overlay      |
| Hover States      | Subtle scale (1.02), shadow lift, color shift      |
| Loading States    | Shimmer skeletons in brand palette                 |

---

## 9. Responsive Design

| Breakpoint  | Target                   | Priority |
|-------------|--------------------------|----------|
| 320–480px   | Mobile (primary for Gen Z)| P0       |
| 481–768px   | Large Mobile / Small Tab  | P1       |
| 769–1024px  | Tablet                   | P1       |
| 1025–1440px | Desktop                  | P2       |
| 1441px+     | Large Desktop             | P3       |

**Mobile-first development.** All animations gracefully degrade on low-power devices. `prefers-reduced-motion` respected.

---

## 10. Performance Requirements

| Metric                    | Target       |
|---------------------------|--------------|
| Lighthouse Performance    | > 90         |
| First Contentful Paint    | < 1.5s       |
| Time to Interactive       | < 3.0s       |
| Cumulative Layout Shift   | < 0.1        |
| Largest Contentful Paint  | < 2.5s       |
| Image Format              | WebP + AVIF  |

---

## 11. SEO Strategy

- Static + Server-side rendered pages (Next.js)
- Structured data: Product schema, Article schema, BreadcrumbList
- Dynamic OG images for blog and product pages
- Sitemap auto-generation
- Blog content targeting long-tail skin concern keywords
- Alt text enforced on all product images

---

## 12. Development Phases

### Phase 1 — Foundation (Weeks 1–3)
- Project setup (Next.js, Tailwind, Framer Motion)
- Design system tokens, fonts, color variables
- Hero / Landing page (fully animated)
- Global navigation + footer
- Page transition system

### Phase 2 — Core Pages (Weeks 4–6)
- Shop page + product grid + filters
- Product Detail Page
- Cart + Checkout (Razorpay integration)
- User auth (NextAuth)

### Phase 3 — AI & Personalization (Weeks 7–9)
- AI Skin Analysis tool (Claude API integration)
- Skin Quiz (full flow + results)
- Account dashboard (saved results, order history)

### Phase 4 — Content & Polish (Weeks 10–11)
- Blog (Sanity CMS integration)
- SEO audit + meta tags
- Performance optimization
- Cross-device QA

### Phase 5 — Launch (Week 12)
- Soft launch (beta users)
- Analytics setup (Posthog + Vercel Analytics)
- Full public launch

---

## 13. Out of Scope (v1)

- Multi-language support
- Mobile app (iOS/Android)
- Subscription / auto-replenishment
- Influencer portal
- AR try-on

---

## 14. Open Questions

1. Do you have existing product photography or will this need to be sourced?
2. Is there a specific number of products at launch (SKU count)?
3. Will the AI analysis photo be processed via Anthropic API directly or through a middleware layer?
4. Is there an existing Stripe account or payment processor?
5. Who manages blog content — in-house team or external writers?

---

*IRA SKINCARE PRD v1.0 — Confidential*
