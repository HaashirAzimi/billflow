import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { upgradeUser } from "@/lib/store";

export async function GET() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
  }
  upgradeUser(userId);
  await fetch(
    new URL("/api/webhooks/stripe", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"),
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "checkout.session.completed", userId }),
    }
  ).catch(() => {});
  return NextResponse.redirect(new URL("/dashboard?upgraded=1", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
}
