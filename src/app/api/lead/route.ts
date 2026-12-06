import { NextRequest, NextResponse } from "next/server";

const FORMSPREE_ENDPOINT =
  process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/meeyqenk";

// Simple in-memory rate limiter per IP (resets on cold start)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }
  entry.count += 1;
  return false;
}

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== "string") return "";
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: NextRequest) {
  try {
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a minute and try again." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    // Honeypot check (if bots fill hidden 'companyWebsite' field, silently accept)
    if (typeof body.companyWebsite === "string" && body.companyWebsite.trim()) {
      return NextResponse.json({ ok: true });
    }

    const email = sanitizeText(body.email, 254);
    const name = sanitizeText(body.name, 120) || "Website Visitor";
    const phone = sanitizeText(body.phone, 40);
    const message = sanitizeText(body.message, 3000);
    const source = sanitizeText(body.source, 100) || "Website Lead";
    const service = sanitizeText(body.service, 160);
    const budget = sanitizeText(body.budget, 120);
    const timeline = sanitizeText(body.timeline, 120);
    const company = sanitizeText(body.company, 160);

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!message && !service) {
      return NextResponse.json(
        { error: "Please include a brief message or select a service." },
        { status: 400 }
      );
    }

    const payload: Record<string, string> = {
      name,
      email,
      source,
      message: message || `Inquiry for ${service}`,
    };

    if (phone) payload.phone = phone;
    if (service) payload.service = service;
    if (budget) payload.budget = budget;
    if (timeline) payload.timeline = timeline;
    if (company) payload.company = company;
    if (typeof body["g-recaptcha-response"] === "string" && body["g-recaptcha-response"]) {
      payload["g-recaptcha-response"] = body["g-recaptcha-response"];
    }

    const upstream = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email info@devflow.co.in.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected server error. Please email info@devflow.co.in." },
      { status: 500 }
    );
  }
}
