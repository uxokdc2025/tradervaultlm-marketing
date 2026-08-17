import Link from "next/link";
import { WaitlistForm } from "@/components/waitlist-form";

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h3 className="font-display text-[22px] font-bold text-brand-navy">
              Join the waitlist
            </h3>
            <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              Be first to know when TraderVault LM opens. No spam — just launch
              updates.
            </p>
            <div className="relative mt-6 max-w-md">
              <WaitlistForm />
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              By joining you agree to receive launch emails. Unsubscribe anytime.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="font-semibold text-brand-navy">Product</p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>
                  <Link href="#product" className="hover:text-foreground">
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="#pricing"
                    className="hover:text-foreground"
                  >
                    Pricing
                  </Link>
                </li>
                <li>
                  <a
                    href="https://app.tradervaultlm.ai"
                    className="hover:text-foreground"
                  >
                    Sign in
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-brand-navy">Company</p>
              <ul id="company" className="mt-3 space-y-2 text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} TraderVault LM. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/terms" className="hover:text-foreground underline">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-foreground underline">
              Privacy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
