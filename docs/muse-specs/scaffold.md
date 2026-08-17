# Muse Brief — TVL LM marketing site scaffold + hero
**Owner:** 007 · **Scope:** ~2-3h · **Branch:** `feature/scaffold-marketing`
**Repo:** `~/Developer/ClaudeCode/tradervaultlm-marketing/` (create if not exists via `pnpm create next-app`)
## Objective
Scaffold the marketing site at `~/Developer/ClaudeCode/tradervaultlm-marketing/` per fleet stack (Next.js App Router + Tailwind + shadcn/ui + pnpm) + build the hero + 3 marketing sections. Deploy to Vercel with placeholder domain.
## Read first
- `_global/trading/tradervault-lm/03-brand-system.md` (MARKETING SURFACE: Cream #F8F6F0 ground + Unna Bold headlines — NOT the product palette)
- `_global/trading/tradervault-lm/06-handoff.md`
- `_global/trading/tradervault-lm/01-research-brain.md`
## Deliverables
1. Scaffold: `pnpm create next-app tradervaultlm-marketing --typescript --tailwind --app --src-dir --import-alias "@/*"`, pin port 3012
2. Two-surface brand: Cream ground `#F8F6F0`, Unna Bold display font via next/font, Plus Jakarta Sans body
3. Home page (`/`) with:
   - Nav (logo left, product/pricing/company links right, Sign in → app.tradervaultlm.ai CTA)
   - Hero: "Automate your edge. Trade with conviction." + subhead + Get started primary CTA (routes to /signup on app.tradervaultlm.ai) + secondary tour link
   - 3 feature sections: Strategy Builder + Context Engine + Marketplace
   - Footer with Terms/Privacy placeholders
4. Waitlist signup form (email → Supabase auth table for now) at footer
5. Vercel deploy — new project `tradervaultlm-marketing` — creates alias at `tradervaultlm-marketing.vercel.app`
## Non-goals
- No pricing page yet (Epic 22)
- No blog (Epic 25)
- No contact form (Epic 24)
- No custom domain (David will hook `tradervaultlm.ai` later)
## Success
- ✅ `pnpm build` passes
- ✅ Home page renders with correct fonts + Cream ground + brand copy
- ✅ Deployed to Vercel with URL captured in PR description
Ship it.
