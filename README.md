# Fast Bridge Digital — Next.js + Motion

The FigCraft portfolio design rebuilt as a Next.js (App Router, TypeScript) site,
animated with [Motion](https://motion.dev) (formerly Framer Motion). English, French and Arabic (RTL).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000  → redirects to /en/
npm run build      # static site in ./out (host it anywhere: Vercel, Netlify, any web server)
npm run typecheck
```

Requires Node.js 20 or newer.

## Where things are

| Path | What |
| --- | --- |
| `app/[lang]/page.tsx` | The whole page, section by section (server component, all text goes through `t()`) |
| `app/[lang]/layout.tsx` | `<html lang dir>`, SEO metadata, hreflang alternates, JSON-LD (Organization + FAQ) |
| `app/(root)/page.tsx` | `/` → sends visitors to `/en/`, `/fr/` or `/ar/` based on browser language |
| `app/globals.css` | All styles (brand colours: cream `#F4F3EE`, navy `#0F2539`, teal `#3E9A9C`) |
| `content/strings.json` | English → French / Arabic for every sentence on the page |
| `content/data.json` | Per-language lists: services, projects, steps, team, FAQ, typing-machine ideas |
| `lib/i18n.ts` | Locales and the `t()` translator |
| `components/fx.tsx` | Reusable Motion pieces: `Reveal`, `Draw`, `Wipe`, `Counter`, `PopGroup`, `Proc`, `MaskLine`… |
| `components/Machine.tsx` | Hero "idea → bridge → code" typing machine |
| `components/AboutArt.tsx` | Lightbulb that lights up and pulses (Gemini's lit artwork) |
| `components/Services.tsx` | Desktop list + sticky preview, phone swipe carousel |
| `components/Header.tsx` | Sticky nav, language switch, full-screen mobile menu |
| `components/Faq.tsx` | Animated FAQ accordion (answers stay in the HTML for SEO) |

## Animations (all Motion)

- Logo rings, "ideas" circle, bridge cable and deck draw on load (`pathLength`)
- Headline lines slide up out of a mask; towers and hangers grow from the deck
- Sections fade/slide in on scroll (`whileInView`), icons draw their strokes (`Draw`)
- About and Team illustrations are wiped in as you scroll (`useScroll` + `clipPath`)
- About bulb: Off → lights up → pulses between Gemini's two lit versions, paused off-screen
- Services: active row follows the scroll; preview wipes between services (`AnimatePresence`)
- Phone services carousel: drag/swipe with spring snapping, dots
- Process line draws with scroll; nodes pop in; counters count up; badges bounce in
- Mobile menu opens as a circle from the menu button, links stagger in
- Respects the visitor's "reduce motion" setting (`MotionConfig reducedMotion="user"`)

## Adding or changing text

Write English in `page.tsx` as `t("Your sentence")` and add the same English key with its
French and Arabic translations in `content/strings.json`. To list any sentence missing a
translation: `I18N_REPORT=1 npm run build`.
