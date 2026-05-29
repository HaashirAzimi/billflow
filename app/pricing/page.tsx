import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="container">
      <h1 style={{ marginBottom: "2rem" }}>Pricing</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
        <div className="card">
          <h2>Free</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "1rem 0" }}>$0</p>
          <ul style={{ color: "var(--muted)", paddingLeft: "1.25rem", marginBottom: "1.5rem" }}>
            <li>100 invoices / month</li>
            <li>Email support</li>
          </ul>
          <Link href="/login" className="btn secondary">Get started</Link>
        </div>
        <div className="card" style={{ borderColor: "var(--accent)" }}>
          <h2>Pro</h2>
          <p style={{ fontSize: "2rem", fontWeight: 700, margin: "1rem 0" }}>$29</p>
          <ul style={{ color: "var(--muted)", paddingLeft: "1.25rem", marginBottom: "1.5rem" }}>
            <li>10,000 invoices / month</li>
            <li>Webhooks & API access</li>
            <li>Priority support</li>
          </ul>
          <Link href="/checkout" className="btn">Upgrade</Link>
        </div>
      </div>
    </div>
  );
}
