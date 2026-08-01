---
name: Akhil BG — Portfolio
description: A quiet, product-evidence-first premium minimal portfolio for a frontend engineer and product builder.
colors:
  paper: "#ffffff"
  paper-soft: "#fafafa"
  ink: "#111111"
  ink-soft: "#666666"
  line: "#eaeaea"
  accent: "#2563eb"
  accent-ink: "#1d4ed8"
  accent-soft: "#eff4ff"
  success: "#16a34a"
  night-bg: "#0b0f19"
  night-ink: "#f5f6fa"
  night-ink-soft: "#a3adc2"
  night-line: "#1e2638"
  night-accent-ink: "#60a5fa"
  night-accent-soft: "#16233f"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 7vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.25rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
  article-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  article-heading:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 650
    lineHeight: 1.25
  article-subheading:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 650
    lineHeight: 1.25
  article-code:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  xs: "2px"
  sm: "6px"
  md: "10px"
  code-block: "12px"
  lg: "16px"
  xl: "24px"
  full: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "80px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "14px 24px"
    typography: "15px, 600"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "#ffffff"
    rounded: "{rounded.full}"
    padding: "14px 24px"
  button-secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "14px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "14px 24px"
  chip:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.full}"
    padding: "6px 14px"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
  nav-link:
    textColor: "{colors.ink-soft}"
    typography: "14px, 500"
---

# Design System: Akhil BG — Portfolio

## Overview

**Creative North Star: "The Quiet Launchpad"**

A single white surface carrying one clear statement, proof of launched work, and a way to reach out — nothing decorative in between. This portfolio treats the visitor as a founder or client who needs to make a decision fast, so the system is engineered for legibility, restraint, and evidence. Every element either states a fact, shows shipped work, or invites contact; anything that merely dresses the page is rejected at the craft-floor level.

Density is low and generous: wide gutters, one idea per section, large type with tight tracking, and hairlines doing the structural work instead of color blocks. The one color that speaks — Signal Blue — appears rarely and always marks something live: the availability dot, the primary CTA, focused states, the timeline pins. Depth is tonal (white paper on soft paper) with two soft shadow roles that appear only on hover or on the floating evidence cards; the page is flat at rest.

The design direction was pinned by the user as premium-minimal in the Apple/Linear/Vercel/Stripe grammar and is deliberately the anti-thesis of the generic dark developer template: no dark hero, no tech-chip strips at the fold, no progress bars, no fabricated metrics or testimonials. The professional photograph is the only raster asset; every UI preview is captioned as illustrative.

**Key Characteristics:**
- One-page persuasive landing: thesis → proof → reach-out, all findable on a single scroll.
- White ground with hairline borders; a single accent used at rarity.
- Large, tight-tracked Geist display type; weight carries hierarchy, not size gymnastics.
- Tonal layering + two soft shadow roles; flat at rest, shadows only as state response.
- Pill-shaped buttons and chips; 16–24px card radii; 1px hairline borders.
- Motion authored exactly once (hero entrance + floating cards); reduced-motion honored.
- Honest evidence: illustrative previews labeled, resume requests via email, no fake counters.

## Colors

The palette is a near-monochrome white-and-ink system with one blue accent and one success green for the live indicator. Dark mode is the same system inverted onto a navy-black ground; it is the alternative, never the default.

### Primary
- **Signal Blue** (#2563eb): the accent. Use only where something is live or actionable — primary CTA, availability dot, focus outlines, timeline pins, selected nav, the accent wash behind icons.
- **Deep Signal** (#1d4ed8): text in Signal Blue that sits on white (accent text, links) — required to pass AA contrast on paper.
- **Signal Wash** (#eff4ff): the soft tint behind icon tiles and the availability pill; never a fill for whole sections.

### Neutral
- **Paper White** (#ffffff): the ground. Body background, cards, floating evidence cards, header.
- **Soft Paper** (#fafafa): tonal companion for raised-on-surface sections, soft code chips, the Product Hunt band, and the resume-request background.
- **Ink** (#111111): primary text and solid buttons.
- **Slate Secondary** (#666666): secondary text (supporting lines, meta, placeholders).
- **Hairline** (#eaeaea): all 1px borders and dividers.
- **Success Green** (#16a34a): the availability indicator only (ping dot). Do not use green for "approved" claims.

### Dark mode (night inversion)
- **Night Navy** (#0b0f19) ground, **Night Ink** (#f5f6fa) text, **Night Slate** (#a3adc2) secondary, **Night Hairline** (#1e2638) borders, **Night Signal** (#60a5fa) accent text, **Night Wash** (#16233f) icon tiles. The accent token itself stays #2563eb for fills in both modes.

### Named Rules
**The Rarity Rule.** Signal Blue covers at most a few percent of any screen. Its scarcity is what makes the primary CTA and the live dot meaningful; when a screen shows too much accent, the accent is broken.

**The Honesty Rule.** Every UI mockup is a labeled illustration ("Illustrative UI preview — visit the live products for real listings"). Never render fabricated counters, testimonials, or live status claims.

## Typography

**Display Font:** Geist (fallback ui-sans-serif, system-ui, sans-serif)
**Body Font:** Geist
**Label/Mono Font:** Geist Mono (code blocks and the availability dot's host type)

**Character:** A single quiet humanist-grotesque family; hierarchy comes from weight and tight tracking rather than from a second display face. Display headlines are confident and slightly condensed in feel via negative letter-spacing; body stays relaxed and airy at 1.75 line-height.

### Hierarchy
- **Display** (600, clamp(2.6rem → 4.25rem), 1.04, -0.035em): the hero statement only. Capped well under the 6rem craft-floor ceiling.
- **Headline** (600, clamp(1.875rem → 2.25rem), 1.2, -0.025em): section headings, centered, `text-balance`.
- **Title** (600, 1.125rem, 1.3, -0.01em): card and timeline titles.
- **Body** (400, 1.0625rem, 1.75): section descriptions and paragraphs, in Slate Secondary, at ≤75ch.
- **Label** (500, 0.75rem, 1.4): dates, meta, and micro-copy.
- **Article Title** (650, 2rem, 1.25, -0.02em): blog article `h1`, only on `/blogs/[id]`.
- **Article Heading** (650, 1.5rem): blog article `h2`.
- **Article Subheading** (650, 1.25rem): blog article `h3`.
- **Article Code** (Geist Mono, 0.9rem, 1.6): fenced code blocks in articles, on the Night Navy surface.

### Named Rules
**The No-Kicker Rule.** No eyebrow or uppercase kicker above any heading. The heading is the first thing a section says; a decorative label above it is a template tell and is banned at the craft floor.

## Layout

The page is a single centered column of sections on a `container-page` (max 72rem, 1.5rem inline gutters). Section rhythm is 5rem vertical padding at rest, stepping to 7rem at `lg`. One-column by default; two-column grids appear only at `sm`/`lg` breakpoints (skills at sm+, feature cards at lg+). The hero is a two-column split at `lg` — statement left, floating evidence panel right — stacking on mobile with the evidence panel below the CTAs.

Headings are centered with a max 3xl reading measure; content grids (projects, skills, blog) center on the page. The sticky header spans full width on paper white with a hairline bottom border and sits under a 5rem scroll margin so anchored sections land clear of it.

## Elevation & Depth

Depth is tonal first, shadowed second. Section bands alternate Paper White and Soft Paper; cards sit on the current band with a hairline border, and the floating hero cards carry the only true drop shadows. The system is flat by default.

### Shadow Vocabulary
- **Soft** (`0 1px 2px rgba(17,17,17,0.04), 0 8px 24px rgba(17,17,17,0.06)`): resting cards and the contact form.
- **Lift** (`0 1px 2px rgba(17,17,17,0.05), 0 16px 48px rgba(17,17,17,0.1)`): hover state on interactive cards, and the floating evidence cards in the hero.

### Named Rules
**The Flat-By-Default Rule.** Shadows are a state response or a floating-object cue, never ambient page decoration. A card at rest is flat with a hairline; it lifts only on hover.

## Shapes

The form language is pill-meets-soft-corner. Buttons and chips are fully rounded (999px); icons sit in 12px-radius tiles; cards use 16px (`rounded-2xl`) with 24px reserved for the large feature cards; the blog blockquote uses 10px; inline code uses 6px; code blocks and article images use 12px; the `:focus-visible` ring corners at 2px. All borders are 1px hairlines. `:focus-visible` draws a 2px Signal Blue outline with 2px offset — the only visible focus ring in the system.

## Components

### Buttons
- **Shape:** fully rounded (999px), 1px hairline border on the secondary.
- **Primary:** Signal Blue fill, white text, 14px 24px padding. Hover: opacity 90 + Lift shadow. Focus: 2px blue outline.
- **Secondary:** Paper White fill, Ink text, hairline border. Hover: Soft Paper fill. Used for "Request Resume", "Visit Website", and archive links.
- **Behavior:** consistent 0.2s color/transform transitions; icons inside CTAs nudge on hover.

### Chips
- **Style:** Soft Paper fill, Slate Secondary text, 1px hairline where a chip needs separation, fully rounded, 6px 14px padding.
- **Role:** content tags (blog, project stack, skills). Chips are content, never decoration — see The Rarity Rule and the no-hero-chip rule.

### Cards / Containers
- **Corner Style:** 16px (feature cards 24px), hairline border.
- **Background:** Paper White on the current band.
- **Shadow Strategy:** Soft at rest, Lift on hover or when floating.
- **Internal Padding:** 24px standard, 28–40px on feature cards.
- **Hover:** interactive cards lift with `hover:-translate-y-1` and the Lift shadow; mockup previews deepen their shadow only.

### Inputs / Fields
- **Style:** 1px Hairline border, Paper White fill, 16px radius, 12px 16px padding.
- **Focus:** border shifts to Signal Blue with no glow; outline none (the 2px focus ring covers keyboard focus).

### Navigation
- **Style:** sticky Paper White header with Hairline bottom border, wordmark left, links right, dark-toggle and primary CTA at far right.
- **State:** links are Slate Secondary at 14px/500, darkening on hover; mobile collapses into a full-width menu panel toggled by a hamburger.

### Signature Component: Floating Evidence Panel
The hero's right side is a browser-window mockup (window chrome dots + address bar "foundersarehiring.com") with three illustrative job cards and a "Curated" pill, plus two floating satellite cards (a StoryBee gradient card and a "Product Hunt launches" pill). It floats gently (infinite 7–9s y-oscillation), is `aria-hidden`, and carries the illustrative caption. On mobile the browser card renders statically below the CTAs and the satellites are hidden — the element is pinned to the first viewport on every screen size.

## Do's and Don'ts

### Do:
- **Do** keep Paper White dominant; alternate bands with Soft Paper only for section rhythm.
- **Do** use Signal Blue at rarity — primary CTA, live dot, focus rings, timeline pins.
- **Do** caption every UI preview as illustrative; real products link out and speak for themselves.
- **Do** use Geist weights and tight negative tracking for display hierarchy; keep body at 1.75 line-height.
- **Do** use pill buttons, 16–24px card radii, and hairline borders as the structural grammar.
- **Do** keep motion to the hero entrance + floating cards, and honor `prefers-reduced-motion`.

### Don't:
- **Don't** render tech-chip strips or stack marquees in the hero or as page decoration — the stack lives in the Skills grid and project cards.
- **Don't** use a dark developer-template hero or any dark theme as the default presentation.
- **Don't** place an eyebrow/kicker above any heading.
- **Don't** fabricate metrics, live counters, testimonials, or screenshots presented as real.
- **Don't** use progress bars or rating bars for skills.
- **Don't** animate every section with an identical entrance; one authored moment only.
- **Don't** introduce secondary accent colors or gradient-drenched surfaces; the world is white, ink, and one blue.
