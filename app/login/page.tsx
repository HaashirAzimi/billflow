import { redirect } from "next/navigation";
import { getOrCreateUser } from "@/lib/store";
import { getSessionUserId, setSession } from "@/lib/auth";

async function login(formData: FormData) {
  "use server";
  const email = String(formData.get("email") ?? "").trim();
  if (!email) return;
  const user = getOrCreateUser(email);
  await setSession(user.id);
  redirect("/dashboard");
}

export default async function LoginPage() {
  const session = await getSessionUserId();
  if (session) redirect("/dashboard");

  return (
    <div className="container" style={{ maxWidth: 420 }}>
      <h1 style={{ marginBottom: "1rem" }}>Sign in</h1>
      <form action={login} className="card">
        <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", color: "var(--muted)" }}>
          Email
        </label>
        <input id="email" name="email" type="email" placeholder="you@company.com" required />
        <button type="submit" className="btn" style={{ width: "100%" }}>
          Continue
        </button>
      </form>
    </div>
  );
}
