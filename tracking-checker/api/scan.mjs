// Vercel entry point for /tools/tracking-checker/api/scan. It turns the web
// Request into the small event object the engine in lib/scan.js expects, and
// the engine's answer back into a Response, the same way as the AI Readiness
// Check (ai-readiness/api/scan.mjs).
import scan from "../lib/scan.js";

async function run(request) {
  const url = new URL(request.url);
  const out = await scan.handler({
    httpMethod: request.method,
    queryStringParameters: Object.fromEntries(url.searchParams),
    headers: Object.fromEntries(request.headers),
    body: request.method === "POST" ? await request.text() : null,
  });
  return new Response(out.body, { status: out.statusCode, headers: out.headers });
}

export const GET = run;
export const POST = run;
