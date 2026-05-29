import { redirect } from "next/navigation";
import { getSessionUserId } from "@/lib/auth";

async function checkout() {
  "use server";
  const userId = await getSessionUserId();
  if (!userId) redirect("/login");
  redirect("/api/checkout");
}

export default async function CheckoutPage() {
  const userId = await getSessionUserId();
  if (!userId) redirect("/login");

  return (
    <div className="container" style={{ maxWidth: 480 }}>
      <h1 style={{ marginBottom: "1rem" }}>Checkout</h1>
      <div className="card">
        <p style={{ color: "var(--muted)", marginBottom: "1rem" }}>
          Simulates Stripe test-mode checkout. No real charges.
        </p>
        <p style={{ marginBottom: "1rem" }}>
          <strong>Billflow Pro</strong> — $29/month
        </p>
        <form action={checkout}>
          <button type="submit" className="btn" style={{ width: "100%" }}>
            Pay with test card
          </button>
        </form>
      </div>
    </div>
  );
}
