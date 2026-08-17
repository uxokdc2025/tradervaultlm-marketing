import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const APP_URL = "https://app.tradervaultlm.ai";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <p className="inline-flex items-center rounded-full border border-brand-purple/20 bg-white px-3 py-1 text-xs font-medium tracking-wide text-brand-purple">
              One connected system — from signals to smarter decisions
            </p>
            <h1 className="font-display text-[42px] font-bold leading-[0.95] tracking-tight text-brand-navy sm:text-[56px] lg:text-[64px]">
              Automate your edge.
              <br />
              <span className="text-brand-purple">Trade with conviction.</span>
            </h1>
            <p className="max-w-[560px] text-[17px] leading-7 text-muted-foreground">
              Build strategies visually, let AI explain why they win or lose,
              and deploy to broker accounts on autopilot. More clarity,
              control, and scale — without the psychology.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                size="lg"
                asChild
                className="bg-brand-purple hover:bg-brand-purple/90 font-semibold"
              >
                <a href={`${APP_URL}/signup`}>
                  Get started <ArrowRight className="ml-1 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href="#product">
                  <Play className="h-4 w-4" /> Take the tour
                </a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              No credit card required · Works with DXtrade, MT4, MT5,
              TradeLocker & MatchTrader
            </p>
          </div>

          <div className="relative lg:pl-4">
            <div className="rounded-[20px] border border-border bg-white p-4 shadow-xl lg:p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-navy">
                  Strategy Builder
                </p>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  Live preview
                </span>
              </div>
              <div className="mt-4 grid gap-3">
                <div className="rounded-xl border border-border bg-background p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Backtest verdict
                  </p>
                  <p className="mt-2 text-sm font-medium leading-6 text-brand-navy">
                    STRONG (94%) — 342 trades, 61% win, 2.1 PF, 8% max DD.
                    Deploy paper 30d before live.
                  </p>
                  <div className="mt-3 flex gap-2">
                    <span className="h-1.5 flex-1 rounded-full bg-brand-purple" />
                    <span className="h-1.5 flex-1 rounded-full bg-brand-purple/60" />
                    <span className="h-1.5 flex-1 rounded-full bg-brand-purple/30" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-border bg-white p-3">
                    <p className="text-xs text-muted-foreground">Win rate</p>
                    <p className="mt-1 text-lg font-bold text-brand-navy">
                      61%
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-white p-3">
                    <p className="text-xs text-muted-foreground">
                      Profit factor
                    </p>
                    <p className="mt-1 text-lg font-bold text-brand-navy">
                      2.1
                    </p>
                  </div>
                  <div className="rounded-xl border border-border bg-white p-3">
                    <p className="text-xs text-muted-foreground">
                      Max drawdown
                    </p>
                    <p className="mt-1 text-lg font-bold text-brand-navy">8%</p>
                  </div>
                  <div className="rounded-xl border border-border bg-white p-3">
                    <p className="text-xs text-muted-foreground">
                      Total trades
                    </p>
                    <p className="mt-1 text-lg font-bold text-brand-navy">
                      342
                    </p>
                  </div>
                </div>
                <div className="rounded-xl bg-brand-navy px-4 py-3 text-white">
                  <p className="text-xs text-white/70">Context Engine</p>
                  <p className="mt-1 text-sm">
                    Winning trades cluster in NY session when RSI &lt; 30.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-brand-lime opacity-40 blur-2xl" />
            <div className="absolute -top-6 -right-6 -z-10 h-24 w-24 rounded-full bg-brand-purple opacity-20 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
