const events: { type: string; userId?: string; at: string }[] = [];

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  events.push({
    type: body.type ?? "unknown",
    userId: body.userId,
    at: new Date().toISOString(),
  });
  if (events.length > 50) events.shift();
  return Response.json({ received: true, events: events.length });
}

export async function GET() {
  return Response.json({ events });
}
