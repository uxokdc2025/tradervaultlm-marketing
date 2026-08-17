import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
      <Link href="/" className="text-sm text-primary hover:underline">
        ← Back to home
      </Link>
      <h1 className="mt-6 font-display text-3xl font-bold text-brand-navy">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Placeholder — pending mailbox support@tradervaultlm.com going live.
      </p>
      <div className="prose prose-sm mt-8 max-w-none text-muted-foreground">
        <p>
          This is a placeholder for the TraderVault LM Privacy Policy. The
          production document is ready and awaiting the support mailbox before
          publish.
        </p>
      </div>
    </div>
  );
}
