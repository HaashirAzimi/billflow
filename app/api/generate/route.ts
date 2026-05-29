import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { getUser, incrementUsage } from "@/lib/store";

export async function POST() {
  const userId = await getSessionUserId();
  if (!userId) {
    return NextResponse.redirect(new URL("/login", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
  }
  const user = getUser(userId);
  if (!user || user.usage >= user.limit) {
    return NextResponse.redirect(new URL("/dashboard", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
  }
  incrementUsage(userId);
  return NextResponse.redirect(new URL("/dashboard", process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"));
}
