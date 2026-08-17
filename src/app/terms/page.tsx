import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <Link href="/" className="text-sm text-primary hover:underline">
        ← Back to home
      </Link>
      <h1 className="mt-6 font-display text-3xl font-bold text-brand-navy">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Placeholder — legal review pending. Governing-law section to be finalized
        with counsel before publish.
      </p>
      <div className="prose prose-sm mt-8 max-w-none text-muted-foreground">
        <p>
          This is a placeholder for the TraderVault LM Terms of Service. The
          production document is ready except for the governing-law placeholder
          flagged in the brand system. Contact support@tradervaultlm.com once
          live.
        </p>
      </div>
    </div>
  );
}
