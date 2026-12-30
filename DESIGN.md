# AdStartup — DESIGN.md

The design system for ad-startup.com. Any coding agent editing this site reads this file first and stays inside it.
Format follows the Google Stitch / awesome-design-md structure.

## 1. Visual theme & atmosphere
- A direct-response funnel for store owners in the GCC and Egypt, not a showcase. One page, one action: book the strategy call.
- Editorial and confident: white paper, black ink, one red accent. Proof (real dashboards, real numbers) carries the page, not decoration.
- Arabic-first (RTL). `index.html` = Gulf Arabic (default market GCC), `ar-eg.html` = Egyptian Arabic, `en.html` = English (LTR). Every change ships to all three.

## 2. Color palette & roles
| Token | Hex | Role |
|---|---|---|
| `--red` | `#E8271E` | The only accent. Primary CTAs, kickers, key numbers, active market pill. |
| `--redd` | `#C01E16` | CTA hover / pressed, error text. |
| `--redl` | `rgba(232,39,30,.08)` | Selected option fill, soft tint. |
| `--blk` | `#0D0D0D` | Text, active language pill, pricing band, dark proof card. |
| `--wht` | `#FFFFFF` | Page. |
| `--gray` | `#F6F5F3` | Alternate section band (`.sc-gray`), input wells. |
| `--muted` | `#6B6B6B` | Secondary text. Never lighter than this on white (AA 4.5:1). |
| `--border` | `#E8E8E8` | Hairlines and card borders. |
| WhatsApp | `#25D366` / `#128C4A` | WhatsApp buttons only. |

Rules: one accent. No gradients on text or buttons. No purple/blue. Green only for WhatsApp; `#1f9d55` / `#e8a21e` only for scorecard verdicts.

## 3. Typography
- Arabic display: **Cairo** 700–900 (`h1`, `h2`, numbers, buttons).
- Arabic body: **Tajawal** 400–700.
- English: Inter + Tajawal fallback (set in `html[dir="ltr"]` overrides).
- Scale: h1 `clamp(26px,3.6vw,44px)` / section title `clamp(24px,3.2vw,38px)` / card h3 16–18px / body 14–16px / meta 12.5–13px. Never below 12px.
- Arabic needs air: line-height 1.45 on display, 1.8–2.0 on body.
- Headings `text-wrap:balance`; numbers `font-variant-numeric:tabular-nums`; numbers inside Arabic text keep `direction:ltr`.
- Use `…` not `...`. Brand name wrapped with `translate="no"`.

## 4. Components
- **Primary CTA** `.cta-btn` / `.btn-red` / `.nav-cta`: red pill, white Cairo 700, hover `--redd` + 1–2px lift. Every one carries `data-open-survey` and opens the qualifying survey.
- **Secondary link** `.hero-secondary`: black text, red underline, 4px offset.
- **Pills** `.seg` (market) and `.lang-switch` (language): bordered 100px pill, active = red (market) / black (language).
- **Cards**: 1px `--border`, radius 14–16px, white, no shadow at rest. Red border = the recommended or active item only.
- **Proof**: real screenshots with explicit width/height, caption under the image with the bolded client type then the number. Before/after uses `.compare-tag` (black "before", red "after").
- **Country badge** `.mk-flag`: ISO code (SA, AE, EG…) in a small bordered tag. No flag emoji (they render as letters on Windows).
- **Survey** `.sv-*`: full-screen sheet on mobile, options are `<button aria-pressed>`, errors inline in `.sv-error`.

## 5. Layout
- Section padding `80px 6vw`; content max 1100px (text blocks 680–820px).
- Sections alternate white / `--gray`; pricing is the single black band.
- Desktop hero ≥1080px: copy column + designed proof card (GCC: Salla store 8→2,336 orders, SAR 813,960; Egypt: 13.7x 4U Stores). Built in HTML/CSS from real numbers, not a screenshot. Promises strip spans full width below.
- Mobile: single column, sticky bottom CTA after scroll, WhatsApp stack bottom-left (bottom-right in LTR).

## 6. Depth & elevation
Flat by default. Shadows only on floating things: survey panel, scorecard box, hero proof image, WhatsApp button.

## 7. Do's and don'ts
Do
- Lead with a real number from a real account, and say where it came from.
- Keep one primary action per screen.
- Keep market-specific copy in `data-m="gcc"` / `data-m="eg"` spans, never duplicate sections.
- Hit targets ≥24px (≥44px for icon buttons); visible `:focus-visible` ring on everything.
- Respect `prefers-reduced-motion`.

Don't
- Emoji as icons, icon tiles above every heading, gradient headlines, glassmorphism, cards nested in cards.
- Unsourced star ratings or fake counters.
- `transition: all`, `outline: none` without a replacement, `user-scalable=no`.
- Text lighter than `#6B6B6B` on white.
- A second accent colour.

## 8. Responsive
Breakpoints: 1080 (hero splits), 1000, 860, 760 (header wraps, sticky CTA on), 600 (survey goes full-screen, pricing becomes stacked rows), 440 (logo text hidden). Check 1440 / 1024 / 768 / 390 before shipping.

## 9. Agent prompt guide
- "Use DESIGN.md. Change X on all three pages (index.html, ar-eg.html, en.html)."
- Accent `#E8271E`, ink `#0D0D0D`, band `#F6F5F3`, muted `#6B6B6B`, Cairo + Tajawal.
- Before calling it done: run the Web Interface Guidelines review and screenshot at 1440 and 390 with Playwright.
