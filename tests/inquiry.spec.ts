import { test, expect } from "@playwright/test";
import handler, {
  resetRateLimitForTests,
  type RequestLike,
  type ResponseLike,
} from "../api/inquiry";

function invoke(req: RequestLike) {
  const headers: Record<string, string> = {};
  let rawBody = "";
  const res: ResponseLike = {
    statusCode: 200,
    setHeader(name: string, value: string) {
      headers[name.toLowerCase()] = value;
    },
    end(body?: string) {
      rawBody = body || "";
    },
  };
  return handler(req, res).then(() => ({
    status: res.statusCode,
    headers,
    body: rawBody ? (JSON.parse(rawBody) as Record<string, string>) : {},
  }));
}

test.describe("api/inquiry handler", () => {
  const origEnv = { ...process.env };
  const origFetch = globalThis.fetch;

  test.beforeEach(() => {
    resetRateLimitForTests();
    delete process.env.RESEND_API_KEY;
    delete process.env.INQUIRY_TO_EMAIL;
    delete process.env.TURNSTILE_SECRET_KEY;
  });

  test.afterEach(() => {
    process.env = { ...origEnv };
    globalThis.fetch = origFetch;
  });

  test("rejects non-POST methods and disallowed origins", async () => {
    const getRes = await invoke({ method: "GET", headers: {} });
    expect(getRes.status).toBe(405);

    const badOrigin = await invoke({
      method: "POST",
      headers: { origin: "https://evil.example.com" },
      body: {},
    });
    expect(badOrigin.status).toBe(403);
    expect(badOrigin.body.error).toBe("INVALID_ORIGIN");
  });

  test("honeypot silently returns 200 without calling upstream fetch", async () => {
    let called = 0;
    globalThis.fetch = (async () => {
      called++;
      return new Response("{}", { status: 200 });
    }) as typeof fetch;
    process.env.RESEND_API_KEY = "test_key";
    process.env.INQUIRY_TO_EMAIL = "owner@example.com";

    const res = await invoke({
      method: "POST",
      headers: { origin: "https://lichz-eng.vercel.app" },
      body: {
        name: "Spam Bot",
        email: "bot@example.com",
        description: "Buy cheap links right now!",
        website: "https://spam.example.com",
      },
    });
    expect(res.status).toBe(200);
    expect(called).toBe(0);
  });

  test("validates fields and returns 503 when Resend env is missing", async () => {
    const invalid = await invoke({
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.1" },
      body: { name: "A", email: "not-an-email", description: "Too short" },
    });
    expect(invalid.status).toBe(400);
    expect(invalid.body.error).toBe("INVALID_EMAIL");

    const unconfigured = await invoke({
      method: "POST",
      headers: { "x-forwarded-for": "10.0.0.2" },
      body: {
        name: "Budi",
        email: "budi@example.com",
        scope: "Web",
        description: "Looking to build a company web platform.",
      },
    });
    expect(unconfigured.status).toBe(503);
    expect(unconfigured.body.error).toBe("EMAIL_NOT_CONFIGURED");
  });

  test("sends email with Idempotency-Key and enforces IP rate limit", async () => {
    let capturedHeaders: Record<string, string> = {};
    globalThis.fetch = (async (_url, init) => {
      capturedHeaders = (init?.headers || {}) as Record<string, string>;
      return new Response(JSON.stringify({ id: "mail_1" }), { status: 200 });
    }) as typeof fetch;
    process.env.RESEND_API_KEY = "test_key";
    process.env.INQUIRY_TO_EMAIL = "owner@example.com";

    const validReq: RequestLike = {
      method: "POST",
      headers: {
        origin: "https://lichz-eng.vercel.app",
        "x-forwarded-for": "203.0.113.9",
      },
      body: {
        name: "Sari",
        email: "sari@example.com",
        scope: "AI",
        description: "Need an Edge AI quality inspection prototype.",
      },
    };

    const first = await invoke(validReq);
    expect(first.status).toBe(200);
    expect(capturedHeaders["Idempotency-Key"]).toMatch(/^inquiry-/);

    expect((await invoke(validReq)).status).toBe(200);
    expect((await invoke(validReq)).status).toBe(200);

    const fourth = await invoke(validReq);
    expect(fourth.status).toBe(429);
    expect(fourth.body.error).toBe("RATE_LIMITED");
    expect(fourth.headers["retry-after"]).toBe("60");
  });
});
