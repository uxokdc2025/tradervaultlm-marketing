# TraderVault LM marketing-site catalog

## Capture record

- Source reviewed: <https://tradervaultlm.ai/>
- Capture date: 2026-08-23 (Central Daylight Time)
- Ground truth: [`rendered.html`](./rendered.html), captured with SingleFile after JavaScript rendered
- Visual references: [`desktop-1440.png`](./screenshots/desktop-1440.png) and [`mobile-390.png`](./screenshots/mobile-390.png)
- Marketing production: <https://tradervaultlm.ai/>
- App production: <https://tradervaultlm.vercel.app/> (separate surface)

The marketing domain returned HTTP 200. The app production root redirected to `/login`; `/login` and `/signup` each returned HTTP 200. Do not treat the app domain as the marketing site, and do not import app runtime, routes, database, or shared components into this repo.

## Rendered page hierarchy

The production home page is a single long-form landing page with a fixed navigation bar and these sections, in order:

1. Fixed navigation: TraderVault LM mark, Home, About Us, Features, Integrations, Pricing, Contact, Login, Sign Up.
2. Hero (`#top`): “One system for smarter trading. Build it. Test it. Trade it.”; primary 3-day trial CTA; secondary Explore Features CTA; trader-count proof point; dashboard/strategy product mockup.
3. Problem framing: five-tool fragmentation, followed by four gap cards: workflow, visibility, scale, and signal.
4. Solution/workflow: “From idea to execution, one connected system.” with four steps: Build Strategy, Run Backtest, AI Analysis, Execute Live.
5. Product workflow: four explanatory cards for build/upload, contextual backtesting, AI analysis, and execution/scale.
6. Dark positioning band: trader quote, “Built for traders who want more than signals.”, About Us CTA.
7. Core Features: AI Strategy Analysis, Live Execution, Copy Trading; Explore Features CTA; supporting backtest-results dashboard mockup.
8. AI Backtesting: “Run a backtest. Get a coaching session.” with three capability bullets and See How It Works CTA.
9. Connected Integrations (`#integrations`): TradingView, NinjaTrader, IBKR, Alpaca, OANDA, Prop Firms, Copy Trading, and “many more”; View Integrations CTA.
10. Pricing (`#pricing`): Monthly/Yearly toggle and Launch, Command, Apex pricing cards. Monthly values render as $79, $119, and $189; yearly values are defined in the live script as $63, $95, and $151 with “/mo, billed yearly”.
11. FAQ: five accordion questions; the first is open on initial render.
12. Final CTA band: 3-day free trial messaging, Start 3-Day Free Trial CTA, “No credit card required · Cancel anytime”.
13. Footer (`#footer`): brand lockup, Instagram/LinkedIn placeholders, Platform, Support, Legal columns, copyright, and version label.

## Layout and responsive behavior

- Shared container max width is 1200px with horizontal padding `clamp(20px, 4vw, 40px)`.
- Navigation is 64px high and fixed. At scroll position greater than 40px it changes from transparent to dark translucent, adds an 8px backdrop blur, and adds a subtle bottom border.
- Desktop hero and solution content use two-column grids. The hero is a dark, full-bleed visual block with `min-height: 92vh`; the remaining sections alternate cream, white, and dark backgrounds.
- The standard two-column layout collapses to one column below 980px. The four-step workflow changes to two columns below 980px and one column below 560px. FAQ also collapses from a 38/62 two-column split to one column below 980px. Footer changes to a two-column grid below 980px.
- The desktop navigation links and auth buttons are hidden below 920px; a 44px hamburger control appears instead. Opening it shows a full-screen dark mobile navigation with a 44px close target, stacked links, and stacked Login/Sign Up buttons.
- Section vertical padding generally uses `clamp(56px, 9vw, 96px)`; the final CTA uses `clamp(80px, 12vw, 128px)`.
- Heading type uses Unna Bold with fluid `clamp()` sizes; body type uses Plus Jakarta Sans. The live page honors `prefers-reduced-motion: reduce` by disabling animations and transitions.
- Motion includes hero/product-mockup float, ticker/particle effects, reveal-on-intersection, hover lift/scale states, and KPI pulse. These are presentation behaviors, not application state.

## Navigation and interaction inventory

### Navigation targets observed

- Header and footer links resolve to `index.html`, `about.html`, `features.html`, `integrations.html`, `pricing.html`, and `contact.html`; the server normalizes these to clean paths such as `/about`.
- “Explore Features”, “View all FAQs”, Contact Sales, social links, Privacy Policy, Terms & Conditions, and Discord Community are present as `#` or section-level placeholder links in the captured home page.
- Header/footer Login and Sign Up are rendered as buttons without `href`, inline handler, or visible destination in the live HTML.

### Client-side interactions observed

- Scroll state updates the fixed navigation styling.
- Mobile menu opens/closes and closes when a mobile nav link is selected.
- Reveal animations use IntersectionObserver when motion is allowed.
- Pricing toggle swaps monthly/yearly prices and billing labels.
- FAQ accordion allows one open item at a time; the first item starts open.

## Signup, trial, and waitlist flow

The live production page presents repeated “Start 3-Day Free Trial”, “Sign Up”, “Subscribe Now”, and “Login” affordances, but the captured production HTML contains no form, email field, waitlist submission flow, or destination URL for those buttons. The live script only implements navigation presentation, pricing state, reveal animation, and FAQ state. Therefore the following remain unverified from production:

- the intended auth/signup destination;
- whether the trial CTA should land on app production `/signup` or another app onboarding route;
- any account creation, billing, trial entitlement, or confirmation behavior;
- any waitlist collection, consent copy, email delivery, or CRM behavior.

The allowed integration boundary for this independent marketing repo is one-way CTA navigation to the app’s auth/signup flow. No app runtime, route handlers, database, auth client, or shared UI component should be added here merely to support that link.

## Content inventory

- Core promise: one connected system for strategy creation, testing, AI analysis, live execution, and copy trading.
- Product claims: visual strategy creation, AI-assisted backtesting, 20+ market-context signals, live broker execution, master/follower copy trading, and account/risk visibility.
- Integrations named: TradingView, NinjaTrader, Interactive Brokers, Alpaca, OANDA, prop firms, and copy trading.
- Pricing copy: Launch, Command, and Apex tiers with monthly/yearly presentation; custom account scaling is directed to Contact Sales.
- FAQ topics: product definition, starting without an existing strategy, supported brokers, AI analysis, and cross-broker copy trading.
- Footer brand/version copy: “One system for smarter trading.”, “©2026 All Rights Reserved. @TradingVaultLM.”, and “Powered by TraderVault LM · v1.0”.

## Visual structure notes

- Dominant surface sequence is dark navy hero/positioning/integrations/CTA, cream transition sections, and white content sections.
- Accent colors are electric lime for primary actions and highlights, plus purple for secondary emphasis and interactive accents.
- Cards use modest borders, 8–16px radii, restrained shadows, and generous section spacing. Product UI mockups are decorative representations inside the marketing page, not live app embeds.

## Verification limits

- This catalog records the live home page at capture time only; it does not assert that every linked secondary page has matching content or behavior.
- The live page was reachable and rendered without authentication, but no authenticated signup, login, checkout, or broker connection flow was exercised.
- The required global operating-manual file referenced by the session instructions was unavailable at `/Users/merlin/Documents/Codex/_global/operating-manual.md` in this environment.
- The attached screenshot was treated only as visual context and was not used as implementation instructions.
