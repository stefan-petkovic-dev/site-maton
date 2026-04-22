# QA Report

## Deterministic Audits

⚠️ 25 classes used in TSX but not in globals.css:
  - .icon-chip (app/page.tsx)
  - .icon-chip--accent (app/page.tsx)
  - .section--overlay-glow (app/page.tsx)
  - .pillars-grid (app/page.tsx)
  - .icon-chip--lg (app/page.tsx)
  - .features-grid (app/page.tsx)
  - .section--overlay-grid (app/page.tsx)
  - .icon-check (app/page.tsx)
  - .section--overlay-orb (app/page.tsx)
  - .stats-band-value (components/AnimatedCounter.tsx)
  - .faq-answer-wrap (components/FaqAccordion.tsx)
  - .footer-link (components/Footer.tsx)
  - .hero (components/HomeHero.tsx)
  - .hero-inner (components/HomeHero.tsx)
  - .hero-eyebrow (components/HomeHero.tsx)
  - .icon-check (components/HomeHero.tsx)
  - .hero-cta-row (components/HomeHero.tsx)
  - .service-card (components/HorizontalScroller.tsx)
  - .logo-marquee-track (components/LogoMarquee.tsx)
  - .features-section (components/MotionReveal.tsx)

Syntax errors: 0

### Dynamism

| Page | MotionReveal | whileInView | whileHover | AnimatePresence | FaqAccordion | HorizontalScroller | AnimatedCounter | Status |
|------|-------------:|------------:|-----------:|----------------:|-------------:|-------------------:|----------------:|--------|
| app/not-found.tsx | 0 | 0 | 0 | 0 | 0 | 0 | 0 | ⚠ only 0 scroll-reveal wrap(s) (need ≥ 3); no interactive primitive (FaqAccordion / HorizontalScroller / AnimatedCounter / AnimatePresence) |
| app/page.tsx | 20 | 0 | 0 | 0 | 1 | 0 | 0 | ✓ |
| app/privacy/page.tsx | 0 | 0 | 0 | 0 | 0 | 0 | 0 | ⚠ only 0 scroll-reveal wrap(s) (need ≥ 3); no interactive primitive (FaqAccordion / HorizontalScroller / AnimatedCounter / AnimatePresence) |
| app/sitemap-page/page.tsx | 0 | 0 | 0 | 0 | 0 | 0 | 0 | ⚠ only 0 scroll-reveal wrap(s) (need ≥ 3); no interactive primitive (FaqAccordion / HorizontalScroller / AnimatedCounter / AnimatePresence) |
| app/terms/page.tsx | 0 | 0 | 0 | 0 | 0 | 0 | 0 | ⚠ only 0 scroll-reveal wrap(s) (need ≥ 3); no interactive primitive (FaqAccordion / HorizontalScroller / AnimatedCounter / AnimatePresence) |

---

## Claude Review

| `app/terms/page.tsx` | Same pattern as privacy: `MotionReveal` on each major section. A collapsible section via `FaqAccordion` or `AnimatePresence` satisfies the interactive primitive requirement. |
| `app/sitemap-page/page.tsx` | Wrap each link group in `MotionReveal`. A hover-animated link list via `MotionCard` or `whileHover` on individual items satisfies the interactive primitive. |

---

## P2 — Design Spec Violations

### DS-01 · Pillar cards: `overflow: hidden` with top-border accent not confirmed

The design spec (Preflight Note 4) explicitly requires the card-grid accent clipping rule: top border accent scoped inside `overflow: hidden`, with a mobile fallback that switches to a left border. This rule must be in `globals.css` (not only in `modern-ui.ts`). The class `.pillar-card` is absent from the CSS audit list, but the audit only checked for *missing* classes — the presence of `.pillar-card` does not confirm `overflow: hidden` is set or that the mobile fallback exists.

**Fix:** Verify `globals.css` contains:

```css
.pillar-card {
  overflow: hidden;
  border-top: 3px solid var(--color-brand-primary);
}
@media (max-width: 639px) {
  .pillar-card {
    border-top: none;
    border-left: 3px solid var(--color-brand-primary);
  }
}
```

---

### DS-02 · Cyan `#0891b2` must never appear as foreground text on white/neutral-50

The spec (Preflight Note 3) bans cyan as a text colour (3.68:1 — fails AA). Any inline link, ghost link, or label currently using `color: var(--color-brand-secondary)` as foreground must be changed to `color: var(--color-brand-primary)` (`#6d28d9`, 9.6:1 — AAA). Without the full CSS, this cannot be deterministically audited, but the risk is high because `.icon-chip--accent` is one of the 25 undefined classes — if it is implemented with cyan text on a white chip, it fails AA.

**Fix:** When defining `.icon-chip--accent`, use `color: var(--color-brand-primary)` for any icon or text inside the chip. Use cyan only as a background fill or decorative border.

---

### DS-03 · `section--overlay-glow`, `section--overlay-grid`, `section--overlay-orb` — overlay variants undefined

Three section modifier classes are used in `app/page.tsx` but not in `globals.css`. These are decorative background variants (gradient glow, dot/line grid, radial orb). Missing them means three of the homepage's major sections render with a plain white background, collapsing the visual hierarchy the design spec intended.

**Fix:** Define all three in `globals.css` using pseudo-elements (`::before`/`::after`) or CSS `background` shorthand so they do not affect layout flow:

```css
.section--overlay-glow { position: relative; }
.section--overlay-glow::before {
  content: '';
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at 50% 0%, rgba(109,40,217,0.08) 0%, transparent 70%);
  pointer-events: none;
}
/* Repeat pattern for --overlay-grid and --overlay-orb */
```

---

## P2 — Navigation / Routing

### N-01 · All nav items are homepage hash anchors — interior pages have no active section context

On `/privacy`, `/terms`, and `/sitemap-page`, every nav link points to a homepage section (`/#work`, `/#features`, etc.). Clicking any nav item navigates away from the current page. This is not a bug per se, but the nav has no way to indicate the current page, and no breadcrumb exists anywhere on the site.

**Fix:** Add `aria-current="page"` to the active nav link. For interior pages that do not correspond to any hash section, mark the matching parent as active or add a simple breadcrumb `<nav aria-label="Breadcrumb">`.

---

### N-02 · Nav item "Docs" links to `/#docs` — section may not exist on homepage

`/#docs` is listed in `NAV_ITEMS` but the homepage code provided does not contain a section with `id="docs"`. Hash links to non-existent IDs silently do nothing (no scroll, no error), giving users the impression the link is broken.

**Fix:** Either add a `<section id="docs">` on the homepage, or remove "Docs" from `NAV_ITEMS` until the Docs destination exists.

---

## P3 — Minor / Polish

### M-01 · `<LogoMarquee>` contains text-only items, no actual logos

The marquee renders text strings ("Gmail", "Slack", etc.) inside `.logo-marquee-item` divs. The content manifest specifies a trust bar; real brand logos (SVG or `<Image>`) with `alt=""` (decorative) would satisfy the visual expectation and the spec. Text-only items are functional but look unfinished and miss the social-proof signal.

**Fix:** Replace text items with `<Image>` tags pointing to integration logo files in `/public/images/integrations/`. Set `alt=""` (decorative) since the marquee has `ariaLabel` on the container.

---

### M-02 · Footer duplicates legal links in both `footer-top` and `footer-bottom`

`components/Footer.tsx` renders Privacy, Terms, and Sitemap links in the Legal column (`footer-top`) and again in `footer-bottom`. Screen readers encounter these links twice. This is a minor redundancy issue.

**Fix:** Remove the duplication from `footer-bottom` (keep only the copyright text there) or wrap the `footer-bottom` legal links in `aria-hidden="true"` since the canonical links are already in the footer-top Legal column.

---

### M-03 · `<FaqAccordion>` wraps answers in `.faq-answer-wrap` — class undefined, collapse animation will fail

`.faq-answer-wrap` is not in `globals.css`. This class is almost certainly the container that drives the `height: 0` → `height: auto` accordion animation. Without it, answers will either always show or always hide with no transition.

**Fix:** Define `.faq-answer-wrap` with `overflow: hidden` and transition rules. The actual height toggling must be done via JS or Framer Motion `AnimatePresence`; the CSS class should provide the clipping context.

---

### M-04 · `AnimatedCounter` references `.stats-band-value` but Stats Band was removed from spec

Preflight Note 1 explicitly states Stats Band was omitted because no copy exists. Yet `components/AnimatedCounter.tsx` still references `.stats-band-value`. Either the component is dead code that was never cleaned up, or it is being used somewhere not visible in the provided audit.

**Fix:** If `AnimatedCounter` is not used on any rendered page, remove the component. If it is used elsewhere, rename `.stats-band-value` to a generic class that matches where it actually appears.

---

## Compliance Summary

| Area | Status | Critical Count |
|---|---|---|
| CSS class definitions | ❌ 25 undefined | 25 |
| Accessibility (WCAG AA) | ❌ Multiple violations | 5 |
| SEO — sitemap.xml | ❌ Missing | 1 |
| SEO — robots.txt | ❌ Missing | 1 |
| SEO — schema completeness | ⚠ Incomplete | 2 |
| Dynamism (≥3 reveals + 1 interactive) | ❌ 4 pages failing | 4 |
| Design spec adherence | ⚠ Unverifiable without full CSS | 3 |
| Navigation correctness | ⚠ Dead hash link (#docs) | 1 |
| Content completeness | ❌ Truncated S5 copy | 1 |

**Total actionable issues: 43** (7 P0/P1 build-blocking, 16 P1 SEO/a11y, 12 P2, 8 P3)