import { NextResponse, type NextRequest } from "next/server";

export const config = {
  matcher: "/api/:path*",
};

const WINDOW_MS = 60_000;
const LIMIT = 10;

// Per-IP sliding window of request timestamps.
// TODO: Switch to Redis (Upstash or similar) for production multi-instance
//       deployments — this Map lives in a single Lambda/edge worker only.
const hits = new Map<string, number[]>();

function clientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0]?.trim() || "unknown";
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return req.ip ?? "unknown";
}

function allow(ip: string, now: number): boolean {
  const cutoff = now - WINDOW_MS;
  const existing = hits.get(ip) ?? [];
  const pruned = existing.filter((t) => t > cutoff);
  if (pruned.length >= LIMIT) {
    hits.set(ip, pruned);
    return false;
  }
  pruned.push(now);
  hits.set(ip, pruned);
  return true;
}

export function middleware(req: NextRequest) {
  const ip = clientIp(req);
  const now = Date.now();
  if (!allow(ip, now)) {
    return NextResponse.json(
      {
        error: "Terlalu banyak permintaan. Coba lagi dalam 1 menit.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": "60",
          "Cache-Control": "no-store",
        },
      }
    );
  }
  return NextResponse.next();
}
