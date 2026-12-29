import { readFileSync, writeFileSync } from "node:fs";
const { profile, contact, skills, achievements, cases, specCases } = JSON.parse(
  readFileSync("src/content.json", "utf8"),
);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const projects = [...cases, ...specCases];
const document = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(profile.fullName)} — Work</title><link rel="canonical" href="https://lichz-eng.vercel.app/work.html">
<style>html{background:#121315;color:#eee;font:17px/1.6 system-ui}body{max-width:780px;margin:6vh auto;padding:0 6vw}h1{line-height:1.1;font-size:clamp(36px,6vw,64px);letter-spacing:-.05em}h2{margin:8px 0}section{margin-top:44px}a{color:#b2d9ff}p{color:#ccc}article{border-top:1px solid #515258;margin:24px 0;padding-top:14px}small{color:#bbc}.meta{color:#abd7ff;font:600 13px/1.4 monospace}@media print{html{background:#fff;color:#111;font-size:12pt}a{color:#111;text-decoration:underline}p,small,.meta{color:#222}article{break-inside:avoid;border-top-color:#ccc;margin:12px 0;padding-top:8px}section{margin-top:22px}body{margin:0;padding:0;max-width:none}}</style><main><a href="./">← Interactive portfolio</a> · <a href="./#resume">Printable resume</a><h1>${esc(profile.fullName)}</h1><p>${esc(profile.bio[1])}</p><a href="assets/cv-felich.pdf" download>Download CV</a> · <a href="mailto:${esc(contact.email)}">Email</a> · <a href="${esc(contact.linkedin)}">LinkedIn</a> · <a href="${esc(contact.github)}">GitHub</a>
<section><h2>Education</h2>
${profile.education.map((ed) => `<article><small>${esc(ed.period)}</small><h3>${esc(ed.institution)}</h3><p>${esc(ed.program)} — ${esc(ed.highlights)}</p></article>`).join("\n")}
</section>
<section><h2>Projects (${projects.length})</h2>
${projects.map((p) => `<article><small>${esc(p.stack.join(" · "))}${p.role ? ` · ${esc(p.role)}` : ""}</small><h3>${esc(p.title)}</h3>${p.metrics?.length ? `<p class="meta">${esc(p.metrics.join(" · "))}</p>` : ""}<p>${esc(p.caseStudy.problem)}</p><p>${esc(p.caseStudy.architecture)}</p><p>${esc(p.caseStudy.outcome)}</p><a href="./#case/${esc(p.slug)}">Interactive view</a> · ${p.kind ? "" : `<a href="${esc(p.url)}">Live website</a> · `}<a href="${esc(p.github)}">GitHub</a></article>`).join("\n")}
</section>
<section><h2>Skills</h2>
${skills.map((s) => `<article><h3>${esc(s.title)}</h3><p>${esc(s.desc)}</p><small>${esc(s.items.join(" · "))}</small></article>`).join("\n")}
</section>
<section><h2>Achievements &amp; Certifications (${achievements.length})</h2>
${achievements.map((a) => `<article><small>${esc(a.year)} · ${esc(a.org)}</small><h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p>${a.link ? `<a href="${esc(a.link)}">Verify certificate</a>` : ""}</article>`).join("\n")}
</section></main></html>`;
if (process.argv.includes("--check")) {
  if (
    readFileSync("public/work.html", "utf8").replaceAll("\r\n", "\n") !==
    document
  )
    throw Error("Run node scripts/static.mjs to refresh work.html");
} else writeFileSync("public/work.html", document);
