export async function POST(request: Request): Promise<Response> {
  const body = await request.json();

  const aiServiceUrl = process.env.AI_SERVICE_URL ?? "http://ai-service:8000";

  const upstream = await fetch(`${aiServiceUrl}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!upstream.ok) {
    return new Response(JSON.stringify({ error: "AI service unavailable" }), {
      status: upstream.status,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
