import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * ISO 3166-1 alpha-2 country codes allowed to access the website.
 * - US: United States
 * - NP: Nepal
 *
 * Vercel injects the verified `x-vercel-ip-country` header on every edge
 * request in production. `cf-ipcountry` is checked as a fallback if fronted
 * by Cloudflare.
 */
const ALLOWED_COUNTRIES = new Set(["US", "NP"]);

function createBlockedHtml(country: string): string {
  const regionNote = country && country !== "UNKNOWN" ? ` (${country})` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Access Restricted | Pools By Elio</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100dvh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: linear-gradient(135deg, #001838 0%, #00285c 55%, #0047a0 100%);
      color: #ffffff;
    }
    .card {
      max-width: 520px;
      width: 100%;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.18);
      border-radius: 16px;
      padding: 36px 28px;
      text-align: center;
      backdrop-filter: blur(12px);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: rgba(103, 232, 249, 0.16);
      border: 1px solid rgba(103, 232, 249, 0.35);
      color: #67e8f9;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 18px;
    }
    h1 {
      font-size: 26px;
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: 12px;
    }
    p {
      font-size: 15px;
      line-height: 1.6;
      color: #dbeafe;
      margin-bottom: 16px;
    }
    .contact {
      margin-top: 22px;
      padding-top: 18px;
      border-top: 1px solid rgba(255, 255, 255, 0.16);
      font-size: 13px;
      color: #bae6fd;
      line-height: 1.7;
    }
    a {
      color: #ffffff;
      font-weight: 700;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="badge">Regional Access Policy</div>
    <h1>Access Restricted</h1>
    <p>
      This website is currently available only to visitors in the
      <strong>United States</strong> and <strong>Nepal</strong>. Access from your
      current region${regionNote} is not permitted.
    </p>
    <div class="contact">
      <strong>Pools By Elio</strong> &bull; Nashville, Tennessee<br />
      Phone: <a href="tel:6155683154">(615) 568-3154</a> &bull;
      Email: <a href="mailto:eliocustompools@live.com">eliocustompools@live.com</a>
    </div>
  </main>
</body>
</html>`;
}

export function proxy(request: NextRequest) {
  const rawCountry = (
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    ""
  )
    .trim()
    .toUpperCase();

  // In local development (not deployed on Vercel), allow requests when no
  // geolocation header is injected so localhost testing still works.
  if (!rawCountry && process.env.VERCEL !== "1") {
    return NextResponse.next();
  }

  if (ALLOWED_COUNTRIES.has(rawCountry)) {
    return NextResponse.next();
  }

  // Block all other countries (including unknown/missing country on Vercel)
  if (request.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.json(
      {
        success: false,
        error: "Access restricted to visitors in the United States and Nepal.",
      },
      {
        status: 403,
        headers: {
          "Cache-Control": "no-store",
          "X-Robots-Tag": "noindex, nofollow",
        },
      }
    );
  }

  return new NextResponse(createBlockedHtml(rawCountry || "UNKNOWN"), {
    status: 403,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|_vercel|favicon\\.ico|icon\\.png).*)",
  ],
};
