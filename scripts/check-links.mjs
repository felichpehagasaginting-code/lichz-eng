import { readFileSync } from "node:fs";

const data = JSON.parse(readFileSync("src/content.json", "utf8"));
const skipHosts = new Set([
  "linkedin.com",
  "www.linkedin.com",
  "instagram.com",
  "www.instagram.com",
]);

const urls = new Set();
for (const p of [...data.cases, ...data.specCases]) {
  if (p.url?.startsWith("https://")) urls.add(p.url);
  if (p.github?.startsWith("https://")) urls.add(p.github);
}
for (const a of data.achievements) {
  if (a.link?.startsWith("https://")) urls.add(a.link);
}
for (const v of Object.values(data.contact)) {
  if (typeof v === "string" && v.startsWith("https://")) urls.add(v);
}

const results = [];
for (const url of urls) {
  const host = new URL(url).hostname;
  if (skipHosts.has(host)) {
    results.push({ status: "SKIP", code: "-", url });
    continue;
  }
  try {
    let res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(10000),
    });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, {
        method: "GET",
        redirect: "follow",
        signal: AbortSignal.timeout(10000),
      });
    }
    results.push({
      status: res.ok ? "OK" : res.status >= 400 ? "FAIL" : "WARN",
      code: res.status,
      url,
    });
  } catch (err) {
    results.push({
      status: "FAIL",
      code: err?.name || "ERR",
      url,
    });
  }
}

for (const r of results) {
  console.log(`${r.status.padEnd(4)} ${String(r.code).padEnd(10)} ${r.url}`);
}

const failed = results.filter((r) => r.status === "FAIL");
if (failed.length) {
  console.error(`\n${failed.length} external link(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${results.length} checked link(s) healthy.`);
