import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Billflow — Invoice SaaS",
  description: "Auth, usage limits, and Stripe-style billing demo",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
