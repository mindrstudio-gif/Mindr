# MindR — Phase 1 Public Website

**Where Logic Meets Imagination.**

MindR turns one business idea into a ready-to-post 10-second animated advertisment. This
repository contains **Phase 1**: the complete public marketing website and a polished,
clearly labeled simulated product demo.

Phase 1 intentionally does **not** connect authentication, payments, databases, or any
live AI services. Every demo on the site is labeled as a demonstration, and no page
represents a live service as connected.

## Getting Started

Requirements: Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Other scripts:

```bash
npm run lint    # ESLint (next/core-web-vitals)
npm run build   # Production build
npm run start   # Serve the production build
```

No environment variables are required for Phase 1. `.env.example` documents the
provider-neutral placeholders reserved for later phases.

## Routes

| Route           | Purpose                                                        |
| --------------- | -------------------------------------------------------------- |
| `/`             | Home — hero, problem, plan, benefits, interactive demo, pricing preview, FAQ, final CTA |
| `/how-it-works` | Four-step educational flow with a transparency note            |
| `/examples`     | Filterable gallery of fictional demo campaigns with detail modal |
| `/pricing`      | Monthly plans, credit bundles, comparison table, credit policies, FAQ |
| `/help`         | Searchable help center, FAQ, "How MindR Creates Videos" article, demo support form |
| `/login`        | Polished placeholder — clearly states accounts are not connected yet |
| `/create`       | Guided demo wizard → review → simulated loading → demo campaign results |

## Project Structure

```
app/                    Routes (App Router). Pages stay thin; sections live in components.
components/
  layout/               Navbar (with accessible mobile menu), Footer
  mascot/               MindRMascot — the animated brand character
  ui/                   Button, SectionHeading, Modal, ComingSoonModal, Toast,
                        FaqAccordion, ProgressBar, VideoPlaceholder, PlatformBadge,
                        DemoLabel, Reveal, EmptyState
  cards/                BenefitCard, StepCard, PricingCard, SelectCard, DemoCampaignCard
  home/                 Homepage sections, including the interactive simulation
  examples/             Filterable gallery + detail modal
  pricing/              Tabs, comparison table, policies, FAQ
  help/                 Search, topics, article, demo support form
  login/                Login form with honest "not connected" messaging
  wizard/               CreateWizard, DemoResult, buildCampaign (pure result builder)
lib/config/             Single sources of truth: site, pricing, examples, help,
                        wizard options, and the provider-neutral video engine config
public/                 favicon.svg
```

### Design decisions

- **Dark, cinematic identity.** Near-black `night` background, `charcoal` alternate
  sections, electric-blue `pulse` accent, and a restrained deep-red `ember` detail.
  Glow is used sparingly (mascot, recommended plan, hero grid).
- **Typography.** Bricolage Grotesque for display headings (friendly but premium) and
  Instrument Sans for body text, loaded through `next/font` with no external requests
  at runtime.
- **The mascot is the signature.** `MindRMascot` is an original SVG/Framer Motion
  character with six states (`idle`, `listening`, `thinking`, `generating`, `success`,
  `concerned`) and optional speech bubbles. It appears in the nav, hero, demos,
  help, empty states, and the final CTA.
- **Accessibility floor.** 17px body text, 44px+ controls, visible focus rings, skip
  link, labeled form fields, `aria-live` progress announcements, keyboard-operable
  menus/modals/accordions, and `prefers-reduced-motion` honored everywhere (motion
  collapses to opacity changes only).
- **Honesty by construction.** Every simulated output carries a `DemoLabel`
  ("Demo Campaign — No Live Video Was Generated", "This is a simulated demonstration…").
  Login and checkout state plainly that they are not connected.
- **Provider-neutral architecture.** Customer copy only ever says "AI video-generation
  system" / "video-generation service". `lib/config/provider.ts` and `.env.example`
  reserve `VIDEO_PROVIDER`, `VIDEO_API_KEY`, `VIDEO_MODEL`, `VIDEO_DURATION_SECONDS`,
  and `VIDEO_ASPECT_RATIO` so the underlying provider can change later without touching
  any customer-facing page.
- **Configuration over repetition.** Pricing, examples, help content, and wizard
  options each live in one file under `lib/config/` and are rendered wherever needed.

## Phase 2 — Future Integrations Checklist

- [ ] Supabase authentication
- [ ] Supabase database
- [ ] Supabase storage
- [ ] AI strategy service
- [ ] AI video-generation service (behind the provider-neutral adapter)
- [ ] Permanent video storage
- [ ] Credit system (including automatic credit return on technical failure)
- [ ] Stripe billing
- [ ] User dashboard
- [ ] Saved business profiles
- [ ] Saved video projects
- [ ] Provider-neutral backend adapter (`lib/config/provider.ts` is the seam)

### Notes for Phase 2

- Replace the wizard's simulated loading with real strategy + generation calls; the
  `buildCampaign` module marks exactly where real output should flow in.
- Wire `Save Project`, `Download`, checkout buttons, and the support form to live
  services, then remove their demo toasts/modals.
- Keep all vendor names out of customer-facing copy, metadata, and markup.
