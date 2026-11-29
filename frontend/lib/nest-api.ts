const DEFAULT_NEST_API_URL = "http://127.0.0.1:3000";

export async function forwardToNest(path: string, init?: RequestInit) {
  const baseUrl = (process.env.NEST_API_URL || DEFAULT_NEST_API_URL).replace(/\/$/, "");
  try {
    const response = await fetch(`${baseUrl}${path}`, {
      ...init,
      cache: "no-store",
    });
    const body = await response.text();
    const headers = new Headers({
      "Content-Type": response.headers.get("Content-Type") || "application/json",
    });
    for (const name of ["X-Request-Id", "Server-Timing"]) {
      const value = response.headers.get(name);
      if (value !== null) headers.set(name, value);
    }
    return new Response(body, {
      status: response.status,
      headers,
    });
  } catch (error) {
    console.error("NestJS API request failed", error);
    return Response.json(
      { error: "The store backend is unavailable. Start NestJS on port 3000 and try again." },
      { status: 503 },
    );
  }
}
