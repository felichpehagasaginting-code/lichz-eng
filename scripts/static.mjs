import { readFileSync, writeFileSync } from "node:fs";
const { profile, contact, cases, specCases } = JSON.parse(
  readFileSync("src/content.json", "utf8"),
);
const esc = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const document = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(profile.fullName)} — Work</title>
<style>html{background:#121315;color:#eee;font:17px/1.6 system-ui}body{max-width:780px;margin:6vh auto;padding:0 6vw}h1{line-height:1.1;font-size:clamp(36px,6vw,64px);letter-spacing:-.05em}a{color:#b2d9ff}p{color:#ccc}article{border-top:1px solid #515258;margin:28px 0;padding-top:12px}small{color:#bbc}</style><main><a href="./">← Interactive portfolio</a><h1>${esc(profile.fullName)}</h1><p>${esc(profile.bio[1])}</p><a href="assets/cv-felich.pdf" download>Download CV</a> · <a href="mailto:${esc(contact.email)}">Email</a> · <a href="${esc(contact.linkedin)}">LinkedIn</a>
${[...cases, ...specCases].map((p) => `<article><small>${esc(p.stack.join(" · "))}</small><h2>${esc(p.title)}</h2><p>${esc(p.caseStudy.problem)}</p><p>${esc(p.caseStudy.architecture)}</p><p>${esc(p.caseStudy.outcome)}</p>${p.kind ? "" : `<a href="${esc(p.url)}">Live website</a> · `}<a href="${esc(p.github)}">GitHub</a></article>`).join("\n")}</main></html>`;
if (process.argv.includes("--check")) {
  if (readFileSync("public/work.html", "utf8") !== document)
    throw Error("Run node scripts/static.mjs to refresh work.html");
} else writeFileSync("public/work.html", document);
