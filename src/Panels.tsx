import { recordsID } from "./profileID";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Search,
  Mail,
  MessageCircle,
} from "lucide-react";
import { CV, data, labels, pathOf, projects, tabs, useSite } from "./store";
import { Index } from "./Work";
import { Social } from "./Hero";
import { CopyAction } from "./CopyAction";
const { profile, contact } = data;
function Profile({ tab }: { tab: number }) {
  const { go, id, t } = useSite();
  const bio = id
    ? [
        "Saya membangun perangkat lunak untuk menyederhanakan pekerjaan, mulai dari alur berulang sampai gagasan yang belum memiliki sistem.",
        "Saya mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Politeknik Kelapa Sawit Citra Widya Edukasi, penerima beasiswa penuh BPDPKS, pendiri 4tune.labs, Red Hat Student Ambassador, dan anggota DPM Komisi I. Fokus saya adalah visi komputer di perangkat edge, web full-stack, dan rekayasa simulasi.",
      ]
    : profile.bio;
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
      {tab === 0 && (
        <>
          <div className="profile">
            <img src="/assets/hero/felich-avatar.webp" alt={profile.fullName} />
            <div>
              <h3>{profile.fullName}</h3>
              <p>Software & Edge AI Engineer · Indonesia</p>
              <div className="bar">
                <a className="pill" href={CV} download>
                  <Download size={18} />
                  {t("Download CV", "Unduh CV")}
                </a>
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
                <article key={row.title}>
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
    </>
  );
}
function Contact({ discuss }: { discuss: boolean }) {
  const { go, id, t } = useSite();
  const [name, setName] = useState(""),
    [email, setEmail] = useState(""),
    [description, setDesc] = useState(""),
    [website, setWebsite] = useState(""),
    [scope, setScope] = useState(0),
    [sending, setSending] = useState(false),
    [status, set] = useState("");
  const descRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = descRef.current;
    if (!el) return;
    el.setCustomValidity(
      description && description.trim().length < 10
        ? t("Please describe your project.", "Jelaskan proyek Anda.")
        : "",
    );
  }, [id, description]);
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
                }),
              });
              if (res.ok) {
                setName("");
                setEmail("");
                setDesc("");
                set(
                  t(
                    "Inquiry sent. I will reply soon via email.",
                    "Pesan terkirim. Saya akan membalas lewat email.",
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
            {t(
              "Project brief (at least 10 characters)",
              "Ringkasan proyek (minimal 10 karakter)",
            )}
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
          </div>
          {status && <p role="status">{status}</p>}
        </form>
      )}
    </div>
  );
}
export function Panel({ current }: { current: string }) {
  return current === "work" ? (
    <Index />
  ) : current.startsWith("studio/") ? (
    <Profile tab={Math.max(0, tabs.indexOf(current.split("/")[1]))} />
  ) : (
    <Contact discuss={current === "discuss"} />
  );
}
export function Palette({ autoFocus = true }: { autoFocus?: boolean }) {
  const { go, t, id, motion, systemReduced, toggleMotion } = useSite();
  const [q, input] = useState(""),
    [active, select] = useState(0);
  const field = useRef<HTMLInputElement>(null);
  const items = [
    ["", t("Home", "Beranda")],
    ["work", t("Project index", "Daftar proyek")],
    ["contacts", t("Contact", "Kontak")],
    ["discuss", t("Start a project", "Diskusi proyek")],
    ["simple", t("Simple portfolio", "Portofolio sederhana")],
    [
      "motion",
      t("Motion", "Animasi") +
        ": " +
        (systemReduced
          ? t("Reduced (system)", "Minimal (sistem)")
          : motion
            ? t("Full", "Penuh")
            : t("Reduced", "Minimal")),
    ],
    ...labels.map((l, i) => ["studio/" + tabs[i], l[+id], l.join(" ")]),
    ...projects.map((p) => [pathOf(p), p.title, p.stack.join(" ")]),
  ].filter((a) => a.join(" ").toLowerCase().includes(q.toLowerCase()));
  function run(i: number) {
    const k = items[i]?.[0];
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
            "Search projects or actions…",
            "Cari proyek atau tindakan…",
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
          items.map(([key, title], i) => (
            <button
              key={key}
              tabIndex={-1}
              role="option"
              id={"option" + i}
              aria-selected={active === i}
              aria-disabled={
                key === "motion" && systemReduced ? "true" : undefined
              }
              onClick={() => run(i)}
              onPointerMove={() => select(i)}
            >
              {title}
              <ArrowUpRight size={17} />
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
