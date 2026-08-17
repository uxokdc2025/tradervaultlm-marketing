import { Blocks, Brain, Store } from "lucide-react";

export function FeatureSections() {
  return (
    <section id="product" className="border-t border-border/50 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-[36px] font-bold leading-none tracking-tight text-brand-navy sm:text-[44px]">
            One system. Three edges.
          </h2>
          <p className="mt-4 text-[17px] leading-7 text-muted-foreground">
            From idea to execution — build, understand, and scale without
            leaving the platform.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <article className="rounded-2xl border border-border bg-background p-6 lg:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white">
              <Blocks className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-[22px] font-bold leading-tight text-brand-navy">
              Strategy Builder
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
              Assemble strategies visually — no code required. Drag qualifiers,
              set bullish and bearish criteria, and let AI suggest the logic
              from plain English.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> 50+ qualifiers —
                Trend, Momentum, Volume, Structure, Sessions
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> AI Strategy
                Assistant picks qualifiers for you
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Pine Script import
                & export
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-border bg-background p-6 lg:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple text-white">
              <Brain className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-[22px] font-bold leading-tight text-brand-navy">
              Context Engine
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
              Every trade captures silent witnesses — session, volatility, VWAP,
              EMA alignment, news proximity — then AI surfaces which contexts
              predicted wins vs losses.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Win/Loss DNA in
                plain language
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> One-sentence
                verdict + confidence % per backtest
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Cross-strategy
                correlation witnesses
              </li>
            </ul>
          </article>

          <article className="rounded-2xl border border-border bg-background p-6 lg:p-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-lime text-brand-navy">
              <Store className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-[22px] font-bold leading-tight text-brand-navy">
              Marketplace
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-muted-foreground">
              Publish strategies, earn subscriptions, or subscribe to proven
              systems. Built on Stripe Connect with a transparent 80/20 split.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Discover by asset,
                return, win rate & risk
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Copy Trade to
                your own broker accounts
              </li>
              <li className="flex gap-2">
                <span className="text-brand-purple">•</span> Execution via
                Q-Trade — DXtrade, MT4/5, TradeLocker, MatchTrader
              </li>
            </ul>
          </article>
        </div>

        <div
          id="pricing"
          className="mt-16 rounded-2xl border border-brand-purple/20 bg-brand-navy px-6 py-8 text-white lg:px-10 lg:py-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-2xl font-bold">
                Pricing scales with your edge
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-white/70">
                From Launch to Elite — every plan includes backtesting and the
                Context Engine. Detailed pricing coming soon.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80">
                Pricing page — Epic 22
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
