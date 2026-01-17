import { API_BASE_URL } from "@/lib/api"

export async function POST(request: Request) {
  const body = await request.json().catch(() => null)

  if (!body || typeof body !== "object") {
    return Response.json({ success: false, message: "Invalid request body" }, { status: 400 })
  }

  const upstream = await fetch(`${API_BASE_URL}/articles`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  })

  const data = await upstream.text()

  // Pass-through JSON if possible; otherwise return raw text.
  try {
    const json = JSON.parse(data)
    return Response.json(json, { status: upstream.status })
  } catch {
    return new Response(data, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "text/plain",
      },
    })
  }
}
