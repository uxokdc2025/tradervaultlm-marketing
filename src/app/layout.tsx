import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Unna } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const unna = Unna({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-unna",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TraderVault LM — Automate your edge",
  description:
    "Build strategies visually, let AI explain wins and losses, and deploy to broker accounts on autopilot. One connected system from signals to smarter decisions.",
  openGraph: {
    title: "TraderVault LM — Automate your edge",
    description:
      "Build strategies visually, let AI explain wins and losses, and deploy to broker accounts on autopilot.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${unna.variable}`}>
      <body className="font-sans bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
