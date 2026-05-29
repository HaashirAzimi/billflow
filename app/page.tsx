import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>Billflow</h1>
      <p style={{ color: "var(--muted)", marginBottom: "2rem" }}>
        Production-shaped SaaS slice — auth, usage limits, checkout, and webhooks.
      </p>
      <div className="card">
        <h2 style={{ marginBottom: "1rem" }}>Features</h2>
        <ul style={{ paddingLeft: "1.25rem", color: "var(--muted)" }}>
          <li>Session-based authentication</li>
          <li>Free vs Pro plans with usage metering</li>
          <li>Stripe-style checkout flow (test mode)</li>
          <li>Webhook handler with event logging</li>
        </ul>
      </div>
      <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
        <Link href="/login" className="btn">Sign in</Link>
        <Link href="/pricing" className="btn secondary">View pricing</Link>
      </div>
    </div>
  );
}
