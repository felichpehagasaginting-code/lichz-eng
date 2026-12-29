import { bioID, educationID, flowID, recordsID } from "./profileID";
import { casesID } from "./casesID";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Search,
  Mail,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { CV, data, labels, pathOf, projects, tabs, useSite } from "./store";
import { Index } from "./Work";
import { Social } from "./Hero";
import { CopyAction } from "./CopyAction";

const { profile, contact } = data;
const DRAFT_KEY = "lichz_inquiry_draft";

interface InquiryDraft {
  name: string;
  email: string;
  description: string;
  scope: number;
}

function loadDraft(): InquiryDraft | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<InquiryDraft>;
    return {
      name: typeof parsed.name === "string" ? parsed.name : "",
      email: typeof parsed.email === "string" ? parsed.email : "",
      description:
        typeof parsed.description === "string" ? parsed.description : "",
      scope: typeof parsed.scope === "number" ? parsed.scope : 0,
    };
  } catch {
    return null;
  }
}

function saveDraft(draft: InquiryDraft | null) {
  try {
    if (!draft) sessionStorage.removeItem(DRAFT_KEY);
    else sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch {
    // Ignore storage quota / private mode errors.
  }
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: "dark" | "light";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        },
      ) => string;
      remove?: (widgetId: string) => void;
      reset?: (widgetId: string) => void;
    };
  }
}

function Profile({ tab }: { tab: number }) {
  const { go, id, t } = useSite();
  const bio = id ? bioID : profile.bio;
  return (
    <>
      <div className="kicker">Felich Pehagasa Ginting / 0{tab + 1}</div>
      <h2>{t("Studio profile", "Profil studio")}</h2>
      <div className="bar filters">
        {labels.map((l, i) => (
          <button
            aria-pressed={tab === i}
            key={i}
            onClick={() => go("studio/" + tabs[i])}
          >
            {l[+id]}
          </button>
        ))}
      </div>
      <div key={tab} className="panel-swap">
        {tab === 0 && (
          <>
            <div className="profile">
              <img
                src="/assets/hero/felich-avatar.webp"
                width={360}
                height={440}
                alt={profile.fullName}
              />
              <div>
                <h3>{profile.fullName}</h3>
                <p>
                  {id
                    ? "Software & Edge AI Engineer · Ketua Umum DPM 2027 · Indonesia"
                    : "Software & Edge AI Engineer · Chairman of DPM 2027 · Indonesia"}
                </p>
                <div className="bar">
                  <a className="pill" href={CV} download>
                    <Download size={18} />
                    {t("Download CV", "Unduh CV")}
                  </a>
                  <button type="button" onClick={() => go("resume")}>
                    <FileText size={16} />
                    {t("Printable resume", "Resume cetak")}
                  </button>
                  <CopyAction
                    text={[profile.fullName, ...bio, contact.email].join("\n")}
                    label={t("Copy summary", "Salin ringkasan")}
                  />
                </div>
              </div>
            </div>
            <div className="stats">
              {[
                ["3.89", t("GPA", "IPK")],
                [projects.length, t("Projects", "Proyek")],
                [data.achievements.length, t("Achievements", "Prestasi")],
              ].map(([n, l]) => (
                <div key={l}>
                  <strong>{n}</strong>
                  {l}
                </div>
              ))}
            </div>
            {bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="education-box">
              <div className="kicker">{t("Education", "Pendidikan")}</div>
              {profile.education.map((ed, i) => (
                <div key={ed.institution} className="education-item">
                  <div className="education-head">
                    <strong>{ed.institution}</strong>
                    <small>
                      {id ? educationID[i]?.period || ed.period : ed.period}
                    </small>
                  </div>
                  <p>
                    {id ? educationID[i]?.program || ed.program : ed.program} —{" "}
                    {id
                      ? educationID[i]?.highlights || ed.highlights
                      : ed.highlights}
                  </p>
                </div>
              ))}
            </div>
            <div className="bar">
              <button onClick={() => go("work")}>
                {t("View work", "Lihat karya")} <ArrowRight size={16} />
              </button>
              <button onClick={() => go("contacts")}>
                {t("Contact me", "Hubungi saya")} <ArrowRight size={16} />
              </button>
            </div>
          </>
        )}
        {tab === 5 ? (
          <Index />
        ) : (
          tab > 0 && (
            <div className="records">
              {[data.journey, data.skills, data.achievements, data.uses][
                tab - 1
              ].map((row, i) => {
                const skillProjectSlugs = [
                  "second-home",
                  "nusantara-skies",
                  "edge-ai-palmoil",
                  "felys",
                ];
                const linkedProject =
                  tab === 2
                    ? projects.find((p) => p.slug === skillProjectSlugs[i])
                    : undefined;
                return (
                  <article
                    key={row.title}
                    style={{ "--i": i } as CSSProperties}
                  >
                    {tab === 3 && row.title.includes("IPC2026") && (
                      <img
                        className="record-photo"
                        src="/assets/hero/felich-ipc-scene.webp"
                        width={714}
                        height={900}
                        alt="Indonesia Product Conference 2026"
                      />
                    )}
                    <small>
                      {"period" in row && row.period
                        ? row.period
                        : "year" in row
                          ? row.year
                          : "category" in row
                            ? row.category
                            : "0" + (i + 1)}{" "}
                      ·{" "}
                      {"org" in row
                        ? row.org
                        : "subtitle" in row
                          ? row.subtitle
                          : "Stack"}
                    </small>
                    <h3>{row.title}</h3>
                    <p>{id ? recordsID[tab - 1][i] : row.desc}</p>
                    {("tags" in row || "items" in row || "specs" in row) && (
                      <div className="tags">
                        {("tags" in row
                          ? row.tags
                          : "items" in row
                            ? row.items
                            : row.specs
                        ).map((v) => (
                          <span key={v}>{v}</span>
                        ))}
                      </div>
                    )}
                    {"link" in row && row.link && (
                      <a
                        className="record-link"
                        href={row.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {t("Verify certificate", "Verifikasi sertifikat")}{" "}
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                    {linkedProject && (
                      <button onClick={() => go(pathOf(linkedProject))}>
                        {linkedProject.title} <ArrowUpRight size={16} />
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          )
        )}
      </div>
    </>
  );
}

function Contact({ discuss }: { discuss: boolean }) {
  const { go, id, t } = useSite();
  const initialDraft = loadDraft();
  const [name, setName] = useState(initialDraft?.name || ""),
    [email, setEmail] = useState(initialDraft?.email || ""),
    [description, setDesc] = useState(initialDraft?.description || ""),
    [website, setWebsite] = useState(""),
    [scope, setScope] = useState(initialDraft?.scope || 0),
    [turnstileToken, setTurnstileToken] = useState(""),
    [sending, setSending] = useState(false),
    [status, set] = useState("");
  const descRef = useRef<HTMLTextAreaElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;

  const hasDraft = Boolean(
    name.trim() || email.trim() || description.trim() || scope !== 0,
  );

  useEffect(() => {
    if (!discuss) return;
    if (hasDraft) {
      saveDraft({ name, email, description, scope });
    } else {
      saveDraft(null);
    }
  }, [discuss, name, email, description, scope, hasDraft]);

  useEffect(() => {
    const el = descRef.current;
    if (!el) return;
    el.setCustomValidity(
      description && description.trim().length < 10
        ? t("Please describe your project.", "Jelaskan proyek Anda.")
        : "",
    );
  }, [id, description]);

  useEffect(() => {
    if (!discuss || !siteKey) return;
    let cancelled = false;
    const mountWidget = () => {
      if (cancelled || !turnstileRef.current || !window.turnstile) return;
      if (widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        theme: "dark",
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
    };
    if (window.turnstile) {
      mountWidget();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-turnstile="1"]',
      );
      if (existing) {
        existing.addEventListener("load", mountWidget, { once: true });
      } else {
        const s = document.createElement("script");
        s.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        s.async = true;
        s.defer = true;
        s.dataset.turnstile = "1";
        s.addEventListener("load", mountWidget, { once: true });
        document.head.appendChild(s);
      }
    }
    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
    };
  }, [discuss, siteKey]);

  const clearDraft = () => {
    setName("");
    setEmail("");
    setDesc("");
    setScope(0);
    set("");
    saveDraft(null);
  };

  const scopes = ["Web", "AI", t("Other", "Lainnya")];
  const brief = [
    t("Hi Felich,", "Halo Felich,"),
    name,
    email,
    scopes[scope],
    description,
  ]
    .filter(Boolean)
    .join("\n");
  const wa = "https://wa.me/" + contact.phone.replace(/\D/g, "");

  return (
    <div className="contact">
      <div className="kicker">4tune.labs / Jakarta, ID</div>
      <h2>
        {discuss
          ? t("Start a project", "Diskusi proyek")
          : t("Get in touch", "Hubungi saya")}
      </h2>
      <div className="bar filters">
        <button aria-pressed={!discuss} onClick={() => go("contacts")}>
          {t("Contact", "Kontak")}
        </button>
        <button aria-pressed={discuss} onClick={() => go("discuss")}>
          {t("Project inquiry", "Diskusi proyek")}
        </button>
      </div>
      <div key={String(discuss)} className="panel-swap">
        {!discuss ? (
          <>
            <h3>
              <a href={"mailto:" + contact.email}>
                {contact.email}
                <ArrowUpRight />
              </a>
            </h3>
            <div className="bar">
              <a className="pill" href={wa} target="_blank" rel="noreferrer">
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <CopyAction
                label={t("Copy email", "Salin email")}
                text={contact.email}
              />
              <a href={CV} download>
                <Download size={16} />
                CV
              </a>
              <button type="button" onClick={() => go("resume")}>
                <FileText size={16} />
                {t("Resume", "Resume")}
              </button>
            </div>
            <Social />
            <button onClick={() => go("simple")}>
              {t("Simple portfolio", "Portofolio sederhana")}{" "}
              <ArrowRight size={16} />
            </button>
          </>
        ) : (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const whatsapp =
                (e.nativeEvent as SubmitEvent).submitter?.getAttribute(
                  "value",
                ) === "wa";
              if (whatsapp) {
                window.open(
                  wa + "?text=" + encodeURIComponent(brief),
                  "_blank",
                  "noopener,noreferrer",
                );
                set(
                  t(
                    "Finish sending in WhatsApp. No draft? Copy the brief instead.",
                    "Lanjutkan pengiriman di WhatsApp. Jika tidak terbuka, salin ringkasannya.",
                  ),
                );
                return;
              }
              setSending(true);
              set("");
              try {
                const res = await fetch("/api/inquiry", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    name,
                    email,
                    scope: scopes[scope],
                    description,
                    website,
                    turnstileToken: turnstileToken || undefined,
                  }),
                });
                if (res.ok) {
                  setName("");
                  setEmail("");
                  setDesc("");
                  setScope(0);
                  setTurnstileToken("");
                  saveDraft(null);
                  if (widgetIdRef.current && window.turnstile?.reset) {
                    window.turnstile.reset(widgetIdRef.current);
                  }
                  set(
                    t(
                      "Inquiry sent. I will reply soon via email.",
                      "Pesan terkirim. Saya akan membalas lewat email.",
                    ),
                  );
                } else if (res.status === 400) {
                  const errBody = (await res.json().catch(() => ({}))) as {
                    error?: string;
                  };
                  set(
                    errBody.error?.startsWith("CAPTCHA")
                      ? t(
                          "Please complete the anti-spam verification first, or use WhatsApp.",
                          "Selesaikan verifikasi anti-spam terlebih dahulu, atau gunakan WhatsApp.",
                        )
                      : t(
                          "Please double-check your name, email, and project brief.",
                          "Periksa kembali nama, email, dan ringkasan proyek Anda.",
                        ),
                  );
                } else if (res.status === 429) {
                  set(
                    t(
                      "Too many attempts right now. Please wait a minute or reach out via WhatsApp.",
                      "Terlalu banyak percobaan saat ini. Tunggu sebentar atau langsung lewat WhatsApp.",
                    ),
                  );
                } else {
                  location.href = `mailto:${contact.email}?subject=${encodeURIComponent(scopes[scope] + " / " + name)}&body=${encodeURIComponent(brief)}`;
                  set(
                    t(
                      "Direct email is not active yet — opened your mail draft instead. Or use WhatsApp.",
                      "Kirim langsung belum aktif — draf email dibuka. Atau lanjut lewat WhatsApp.",
                    ),
                  );
                }
              } catch {
                location.href = `mailto:${contact.email}?subject=${encodeURIComponent(scopes[scope] + " / " + name)}&body=${encodeURIComponent(brief)}`;
                set(
                  t(
                    "Network issue — opened your mail draft instead. Or copy the brief.",
                    "Koneksi bermasalah — draf email dibuka. Atau salin ringkasannya.",
                  ),
                );
              } finally {
                setSending(false);
              }
            }}
          >
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only"
              aria-hidden="true"
            />
            <div className="grid sm:grid-cols-2 gap-4">
              <label>
                {t("Name", "Nama")}
                <input
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  autoComplete="name"
                  pattern=".*\S.*"
                  maxLength={80}
                />
              </label>
              <label>
                Email
                <input
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  type="email"
                  autoComplete="email"
                />
              </label>
            </div>
            <label>
              {t("Project type", "Jenis proyek")}
              <select
                name="scope"
                value={scope}
                onChange={(e) => setScope(+e.target.value)}
              >
                {scopes.map((v, i) => (
                  <option key={i} value={i}>
                    {v}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="field-head">
                <span>
                  {t(
                    "Project brief (at least 10 characters)",
                    "Ringkasan proyek (minimal 10 karakter)",
                  )}
                </span>
                {hasDraft && (
                  <span className="draft-pill">
                    {t("Draft saved", "Draf tersimpan")}
                  </span>
                )}
              </span>
              <textarea
                ref={descRef}
                name="description"
                value={description}
                required
                minLength={10}
                maxLength={1200}
                onChange={(e) => setDesc(e.target.value)}
              />
            </label>
            {siteKey && <div className="turnstile-slot" ref={turnstileRef} />}
            <div className="bar">
              <button className="pill" type="submit" value="wa">
                <MessageCircle size={17} />
                WhatsApp <ArrowUpRight size={16} />
              </button>
              <button type="submit" disabled={sending}>
                <Mail size={16} />
                {sending
                  ? t("Sending…", "Mengirim…")
                  : t("Send email", "Kirim email")}
              </button>
              <CopyAction
                text={brief}
                label={t("Copy brief", "Salin ringkasan")}
              />
              {hasDraft && (
                <button
                  type="button"
                  className="clear-draft"
                  onClick={clearDraft}
                >
                  <RotateCcw size={15} />
                  {t("Clear", "Reset")}
                </button>
              )}
            </div>
            {status && <p role="status">{status}</p>}
          </form>
        )}
      </div>
    </div>
  );
}

export function Panel({ current }: { current: string }) {
  return current === "work" || current.startsWith("work/") ? (
    <Index routeFilter={current} />
  ) : current.startsWith("studio/") ? (
    <Profile tab={Math.max(0, tabs.indexOf(current.split("/")[1]))} />
  ) : (
    <Contact discuss={current === "discuss"} />
  );
}

interface PaletteEntry {
  id: string;
  route: string;
  title: string;
  meta?: string;
  primary: string;
  secondary: string;
}

export function Palette({ autoFocus = true }: { autoFocus?: boolean }) {
  const { go, t, id, motion, systemReduced, toggleMotion } = useSite();
  const [q, input] = useState(""),
    [active, select] = useState(0);
  const field = useRef<HTMLInputElement>(null);

  const catalog: PaletteEntry[] = [
    {
      id: "act-home",
      route: "",
      title: t("Home", "Beranda"),
      meta: t("Action", "Navigasi"),
      primary: "home beranda",
      secondary: "",
    },
    {
      id: "act-work",
      route: "work",
      title: t("Project index", "Daftar proyek"),
      meta: `${projects.length}`,
      primary: "work projects daftar proyek portfolio",
      secondary: "",
    },
    {
      id: "act-work-ai",
      route: "work/ai",
      title: t("AI & Computer Vision projects", "Proyek AI & Visi Komputer"),
      meta: t("Filter", "Filter"),
      primary: "ai computer vision gemini openai edge",
      secondary: "",
    },
    {
      id: "act-work-systems",
      route: "work/systems",
      title: t("Systems & Architecture specs", "Arsitektur & Sistem"),
      meta: t("Filter", "Filter"),
      primary: "systems architecture simulasi iot embedded",
      secondary: "",
    },
    {
      id: "act-resume",
      route: "resume",
      title: t("Printable resume & dossier", "Resume & dossier siap cetak"),
      meta: "CV / PDF",
      primary:
        "resume cv curriculum vitae pdf print cetak pendidikan education",
      secondary: profile.education
        .map((e) => `${e.institution} ${e.program} ${e.highlights}`)
        .join(" "),
    },
    {
      id: "act-contacts",
      route: "contacts",
      title: t("Contact", "Kontak"),
      meta: "WA / Email",
      primary: "contact kontak whatsapp email linkedin github",
      secondary: `${contact.email} ${contact.phone}`,
    },
    {
      id: "act-discuss",
      route: "discuss",
      title: t("Start a project", "Diskusi proyek"),
      meta: t("Inquiry", "Diskusi"),
      primary: "discuss inquiry hire freelance diskusi proyek",
      secondary: "",
    },
    {
      id: "act-simple",
      route: "simple",
      title: t("Simple portfolio", "Portofolio sederhana"),
      meta: t("Minimal", "Ringkas"),
      primary: "simple minimal ringan",
      secondary: "",
    },
    {
      id: "act-motion",
      route: "motion",
      title:
        t("Motion", "Animasi") +
        ": " +
        (systemReduced
          ? t("Reduced (system)", "Minimal (sistem)")
          : motion
            ? t("Full", "Penuh")
            : t("Reduced", "Minimal")),
      meta: t("Setting", "Pengaturan"),
      primary: "motion animation animasi reduced",
      secondary: "",
    },
    ...labels.map((l, i) => ({
      id: "tab-" + tabs[i],
      route: "studio/" + tabs[i],
      title: l[+id],
      meta: "Studio",
      primary: `${l.join(" ")} ${tabs[i]}`,
      secondary: i === 0 ? [...profile.bio, ...bioID].join(" ") : "",
    })),
    ...projects.map((p) => ({
      id: "proj-" + p.slug,
      route: pathOf(p),
      title: p.title,
      meta: `${"flow" in p ? t("System", "Sistem") : "Web"} · ${p.rows[2]}`,
      primary: `${p.title} ${p.slug} ${p.alias} ${p.stack.join(" ")} ${"role" in p && p.role ? p.role : ""}`,
      secondary: [
        p.text,
        p.rows.join(" "),
        "metrics" in p && p.metrics ? p.metrics.join(" ") : "",
        Object.values(p.caseStudy).join(" "),
        ...(casesID[p.slug] || []),
        ...(flowID[p.slug] || []),
      ].join(" "),
    })),
    ...data.skills.map((s, i) => ({
      id: "skill-" + s.id,
      route: "studio/skills",
      title: s.title,
      meta: t("Skills", "Keahlian"),
      primary: `${s.title} ${s.items.join(" ")}`,
      secondary: `${s.desc} ${recordsID[1][i] || ""}`,
    })),
    ...data.journey.map((j, i) => ({
      id: "journey-" + i,
      route: "studio/journey",
      title: j.title,
      meta: `${t("Journey", "Perjalanan")} · ${j.year}`,
      primary: `${j.title} ${j.subtitle} ${j.tags.join(" ")}`,
      secondary: `${j.desc} ${recordsID[0][i] || ""} ${j.period}`,
    })),
    ...data.achievements.map((a, i) => ({
      id: "ach-" + i,
      route: "studio/achievements",
      title: a.title,
      meta: `${t("Achievement", "Prestasi")} · ${a.year}`,
      primary: `${a.title} ${a.org} ${a.type}`,
      secondary: `${a.desc} ${recordsID[2][i] || ""}`,
    })),
  ];

  const query = q.trim().toLowerCase();
  const items = !query
    ? catalog.filter(
        (c) =>
          c.id.startsWith("act-") ||
          c.id.startsWith("tab-") ||
          c.id.startsWith("proj-"),
      )
    : catalog
        .map((entry) => {
          const titleLow = entry.title.toLowerCase();
          const priLow = entry.primary.toLowerCase();
          const secLow = entry.secondary.toLowerCase();
          const score = titleLow.includes(query)
            ? 3
            : priLow.includes(query)
              ? 2
              : secLow.includes(query)
                ? 1
                : 0;
          return { entry, score };
        })
        .filter((r) => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .map((r) => r.entry);

  function run(i: number) {
    const k = items[i]?.route;
    if (k === "motion") {
      if (!systemReduced) toggleMotion();
    } else if (k !== undefined) go(k);
  }

  useEffect(() => {
    if (autoFocus) field.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    document
      .getElementById("option" + active)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, q]);

  return (
    <div className="palette">
      <label>
        <Search />
        <input
          ref={field}
          role="combobox"
          aria-expanded="true"
          aria-controls="options"
          aria-activedescendant={items.length ? "option" + active : undefined}
          aria-label={t("Search", "Cari")}
          placeholder={t(
            "Search projects, skills, or achievements…",
            "Cari proyek, keahlian, atau prestasi…",
          )}
          value={q}
          onChange={(e) => {
            input(e.target.value);
            select(0);
          }}
          onKeyDown={(e) => {
            if (!items.length) return;
            if (e.key === "Enter") run(active);
            if (e.key === "ArrowUp" || e.key === "ArrowDown") {
              e.preventDefault();
              select(
                (active + (e.key === "ArrowUp" ? -1 : 1) + items.length) %
                  items.length,
              );
            }
          }}
        />
      </label>
      <div role="listbox" id="options">
        {items.length ? (
          items.map((entry, i) => (
            <button
              key={entry.id}
              tabIndex={-1}
              role="option"
              id={"option" + i}
              aria-selected={active === i}
              aria-disabled={
                entry.route === "motion" && systemReduced ? "true" : undefined
              }
              onClick={() => run(i)}
              onPointerMove={() => select(i)}
            >
              <span className="palette-title">{entry.title}</span>
              <span className="palette-meta">
                {entry.meta && <small>{entry.meta}</small>}
                <ArrowUpRight size={17} />
              </span>
            </button>
          ))
        ) : (
          <div className="palette-empty">
            <p>
              {t(
                "No matching projects or actions.",
                "Tidak ada proyek atau tindakan yang cocok.",
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                input("");
                select(0);
                field.current?.focus();
              }}
            >
              {t("Clear search", "Bersihkan pencarian")}
            </button>
          </div>
        )}
      </div>
      <small role="status">
        {items.length
          ? `${items.length} ${t(
              "results · ↑ ↓ navigate · Enter select",
              "hasil · ↑ ↓ navigasi · Enter pilih",
            )}`
          : t("0 results", "0 hasil")}
      </small>
    </div>
  );
}
