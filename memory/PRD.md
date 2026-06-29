# ClipMat Landing Page — PRD

## Problem
Build a premium SaaS landing page for ClipMat — AI-powered interactive video commerce platform (shoppable videos, live shopping, AI personalization). Backend stores newsletter signups and demo requests in MongoDB.

## Implemented (Dec 2026)
- Full single-page landing with sections: Header (sticky+blur), Hero (phone mock with autoplay Pexels video + 5 floating cards), Logo marquee, Features (3 cards), Storefront (split dashboard mock), Live Shopping (alt layout), Metrics (count-up), Testimonials, Blog, Pricing (monthly/yearly toggle), FAQ (accordion), Final CTA, Footer with newsletter form
- Backend: POST/GET `/api/newsletter` and `/api/demo` with MongoDB persistence, duplicate-email guard for newsletter
- Demo dialog (shadcn Dialog) with form -> POST `/api/demo`; sonner toasts on success/error
- Animations: marquee, count-up, scroll progress, reveal-on-scroll, floating cards, hover lift, button ripple
- Colors: #7B4DFF / #FF8A4C / #FFD95C / #F5E8FF / #FFF4E8 on white
- Font: Inter via Google Fonts, tracking-tight headings
- Responsive: lg layout, mobile hamburger menu, stacked cards

## Files
- backend/server.py — newsletter + demo endpoints
- frontend/src/pages/Landing.jsx — composition
- frontend/src/components/site/*.jsx — all section components
- frontend/src/components/site/DemoDialog.jsx — booking dialog (shadcn Dialog/Select)
- frontend/src/lib/api.js — axios wrappers

## Backlog (P1/P2)
- Replace lifestyle Pexels video with brand-owned content
- Multi-page routes (Pricing details, Customer stories)
- Cookie banner / GDPR consent
- A/B test variants of hero CTA copy
