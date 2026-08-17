import Link from "next/link";
import { Button } from "@/components/ui/button";

const APP_URL = "https://app.tradervaultlm.ai";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-[64px] max-w-[1200px] items-center justify-between px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-navy text-sm font-bold text-white">
            TV
          </span>
          <span className="font-display text-[20px] font-bold tracking-tight text-brand-navy">
            TraderVault<span className="text-primary"> LM</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          <Link
            href="#product"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Product
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Pricing
          </Link>
          <Link
            href="#company"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Company
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            asChild
            className="hidden sm:inline-flex"
          >
            <a href={`${APP_URL}/login`}>Sign in</a>
          </Button>
          <Button
            asChild
            className="bg-brand-purple hover:bg-brand-purple/90 font-semibold"
          >
            <a href={`${APP_URL}/signup`}>Get started</a>
          </Button>
        </div>
      </div>
    </header>
  );
}
