import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/auth";
import { getUser } from "@/lib/store";

export default async function DashboardPage() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/login");
  const user = getUser(userId);
  if (!user) redirect("/login");

  const pct = Math.min(100, (user.usage / user.limit) * 100);

  return (
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1>Dashboard</h1>
        <span className="badge">{user.plan.toUpperCase()}</span>
      </div>

      <div className="card">
        <p style={{ color: "var(--muted)" }}>Signed in as</p>
        <p style={{ fontSize: "1.25rem", fontWeight: 600 }}>{user.email}</p>
      </div>

      <div className="card">
        <h2 style={{ marginBottom: "0.5rem" }}>Invoice generation</h2>
        <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>
          {user.usage} / {user.limit} invoices this period
        </p>
        <div className="progress">
          <span style={{ width: `${pct}%` }} />
        </div>
        {user.usage >= user.limit && (
          <p style={{ color: "#f87171", marginTop: "0.75rem" }}>
            Limit reached — <Link href="/pricing">upgrade to Pro</Link>
          </p>
        )}
      </div>

      <form action="/api/generate" method="post">
        <button type="submit" className="btn" disabled={user.usage >= user.limit}>
          Generate invoice
        </button>
      </form>

      <p style={{ marginTop: "2rem" }}>
        <Link href="/pricing">Upgrade plan</Link> · <Link href="/api/logout">Sign out</Link>
      </p>
    </div>
  );
}
