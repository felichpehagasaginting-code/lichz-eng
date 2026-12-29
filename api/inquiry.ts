interface InquiryBody {
  name?: unknown;
  email?: unknown;
  scope?: unknown;
  description?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
}

const allowedOrigins = new Set([
  "https://lichz-eng.vercel.app",
  "http://127.0.0.1:4173",
  "http://localhost:5173",
]);

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 3;
const ipBuckets = new Map<string, number[]>();

export function resetRateLimitForTests() {
  ipBuckets.clear();
}

function getClientIp(
  headers: Record<string, string | string[] | undefined>,
): string {
  const xff = headers["x-forwarded-for"];
  const raw = Array.isArray(xff) ? xff[0] : xff || headers["x-real-ip"];
  const str = Array.isArray(raw) ? raw[0] : raw;
  return (str || "unknown").split(",")[0].trim() || "unknown";
}

function isRateLimited(ip: string, now = Date.now()): boolean {
  if (ipBuckets.size > 500) {
    for (const [key, stamps] of ipBuckets) {
      const fresh = stamps.filter((t) => now - t < RATE_WINDOW_MS);
      if (fresh.length) ipBuckets.set(key, fresh);
      else ipBuckets.delete(key);
    }
  }
  const history = (ipBuckets.get(ip) || []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (history.length >= RATE_MAX_REQUESTS) {
    ipBuckets.set(ip, history);
    return true;
  }
  history.push(now);
  ipBuckets.set(ip, history);
  return false;
}

function buildIdempotencyKey(
  email: string,
  scope: string,
  description: string,
): string {
  const minuteBucket = Math.floor(Date.now() / 60000);
  const raw = `${email}|${scope}|${description.slice(0, 64)}|${minuteBucket}`;
  let hash = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    hash ^= raw.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `inquiry-${(hash >>> 0).toString(16)}-${minuteBucket}`;
}

function json(res: ResponseLike, status: number, body: Record<string, string>) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.end(JSON.stringify(body));
}

export interface RequestLike {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

export interface ResponseLike {
  statusCode: number;
  setHeader(name: string, value: string): void;
  end(body?: string): void;
}

export default async function handler(req: RequestLike, res: ResponseLike) {
  if (req.method !== "POST") {
    return json(res, 405, { error: "METHOD_NOT_ALLOWED" });
  }

  const origin = req.headers.origin;
  if (typeof origin === "string" && !allowedOrigins.has(origin)) {
    return json(res, 403, { error: "INVALID_ORIGIN" });
  }

  let payload: InquiryBody = {};
  if (typeof req.body === "string") {
    try {
      payload = JSON.parse(req.body) as InquiryBody;
    } catch {
      return json(res, 400, { error: "INVALID_JSON" });
    }
  } else if (req.body && typeof req.body === "object") {
    payload = req.body as InquiryBody;
  }

  // Honeypot field: silently pretend success to deter automated bots.
  if (
    typeof payload.website === "string" &&
    payload.website.trim().length > 0
  ) {
    return json(res, 200, { status: "sent" });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const scope =
    typeof payload.scope === "string" ? payload.scope.trim() : "Web";
  const description =
    typeof payload.description === "string" ? payload.description.trim() : "";

  if (!name || name.length > 80) {
    return json(res, 400, { error: "INVALID_NAME" });
  }
  if (!emailPattern.test(email) || email.length > 160) {
    return json(res, 400, { error: "INVALID_EMAIL" });
  }
  if (description.length < 10 || description.length > 1200) {
    return json(res, 400, { error: "INVALID_DESCRIPTION" });
  }

  const clientIp = getClientIp(req.headers);
  if (isRateLimited(clientIp)) {
    res.setHeader("Retry-After", "60");
    return json(res, 429, { error: "RATE_LIMITED" });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token =
      typeof payload.turnstileToken === "string" ? payload.turnstileToken : "";
    if (!token) {
      return json(res, 400, { error: "CAPTCHA_REQUIRED" });
    }
    const verifyRes = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          secret: turnstileSecret,
          response: token,
        }),
      },
    );
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    if (!verifyData.success) {
      return json(res, 400, { error: "CAPTCHA_FAILED" });
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.INQUIRY_TO_EMAIL;
  const fromEmail =
    process.env.INQUIRY_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!resendKey || !toEmail) {
    return json(res, 503, { error: "EMAIL_NOT_CONFIGURED" });
  }

  try {
    const mailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": buildIdempotencyKey(email, scope, description),
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${scope} — ${name}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Scope: ${scope}`,
          "",
          description,
        ].join("\n"),
      }),
    });
    if (!mailRes.ok) {
      return json(res, 502, { error: "DELIVERY_FAILED" });
    }
    return json(res, 200, { status: "sent" });
  } catch {
    return json(res, 502, { error: "DELIVERY_FAILED" });
  }
}
