export type Plan = "free" | "pro";

export interface User {
  id: string;
  email: string;
  plan: Plan;
  usage: number;
  limit: number;
}

const USERS = new Map<string, User>();

export function getOrCreateUser(email: string): User {
  const existing = [...USERS.values()].find((u) => u.email === email);
  if (existing) return existing;
  const user: User = {
    id: `usr_${Math.random().toString(36).slice(2, 9)}`,
    email,
    plan: "free",
    usage: 0,
    limit: 100,
  };
  USERS.set(user.id, user);
  return user;
}

export function getUser(id: string): User | undefined {
  return USERS.get(id);
}

export function upgradeUser(id: string): User | undefined {
  const u = USERS.get(id);
  if (!u) return undefined;
  u.plan = "pro";
  u.limit = 10_000;
  return u;
}

export function incrementUsage(id: string): User | undefined {
  const u = USERS.get(id);
  if (!u) return undefined;
  u.usage += 1;
  return u;
}
