# Veridion Strategic Consulting FZCO — Corporate Website

Bespoke bilingual (English LTR / Arabic RTL) single-page corporate website built for **Veridion Strategic Consulting FZCO** (Dubai, UAE).

## Technology Stack

- **React 19** + **Vite** (JavaScript / JSX)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (editorial reveals, interactive service transitions, accordions, modals)
- **GSAP + ScrollTrigger** (Brand Statement & progressive Approach timeline)
- **i18next + react-i18next** (complete English & Arabic translations, automatic LTR/RTL switching, `localStorage` persistence)
- **Lucide React** (minimal interface icons)

## Installation & Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment & WhatsApp Configuration

Copy `.env.example` to `.env` and configure the official WhatsApp Business number:

```env
VITE_WHATSAPP_NUMBER=971501234567
```

- Enter digits only in international format (no `+`, spaces, or dashes).
- If `VITE_WHATSAPP_NUMBER` is unset, the floating WhatsApp button operates in **demonstration mode**, displaying a configuration notice on click rather than linking to a placeholder number.

## Form & Checklist Integration

Both the **UAE Corporate Tax & VAT Readiness Checklist** form and the **Consultation Contact** form include client-side validation, translated error messages, and accessible status feedback. Because no backend or email service is connected in this sample build, both forms explicitly display a demonstration-mode notice on submission. Before production launch, connect these handlers in `src/components/FreeResource.jsx` and `src/components/Contact.jsx` to your CRM, webhook, or transactional email API.

## Image Credits & Licensing

All photographs are locally stored and optimized as WebP in `src/assets/images/` (full details in `src/assets/images/CREDITS.md`):
- `dubai_hero.webp` & `dubai_skyline.webp`: Unsplash (Unsplash License, commercial use)
- `dubai_glass.webp`, `strategy_session.webp`, `boardroom.webp`, `logistics_port.webp`: Pexels (Pexels License, commercial use)

Stock photography is illustrative only and does not depict actual Veridion partners or employees.

## Draft Content Flagged for Client Review

1. **Combined Partner Experience:** `Veridion_Website_Draft_for_Review.pdf` states `50+ years of finance leadership between the partners`, whereas the earlier HTML prototype states `24+ years`. The site uses `50+` (clearly labeled as combined partner experience pending client approval).
2. **Wordmark:** No original vector logo file was supplied in the workspace, so a refined typographic wordmark (`VERIDION`) is used instead of inventing a brand symbol.
3. **Legal Notices:** Privacy Notice and Website Terms modals use the draft text from the PDF (dated `16 November 2026`) and are labeled as draft pending client approval.
