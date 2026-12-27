import { flowID } from "./profileID";
import { useState, useEffect, useRef, type CSSProperties } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  RotateCw,
  Maximize2,
  Minimize2,
  Smartphone,
  Monitor,
  LayoutGrid,
  X,
  Download,
} from "lucide-react";
import { data, projects, Project, CV, pathOf, useSite } from "./store";
import { casesID } from "./casesID";
import { Social } from "./Hero";
import { CopyAction } from "./CopyAction";
const colors = [
  "#c78747",
  "#7a8cff",
  "#ae68f3",
  "#fd7191",
  "#759db2",
  "#7ac5f1",
  "#60c1c2",
  "#8785eb",
  "#bcbcbc",
  "#7ab4db",
  "#8fc475",
  "#667bee",
  "#8ec055",
  "#78dcca",
];
const theme = (p: Project) =>
  ({
    "--accent": colors[projects.indexOf(p) % colors.length],
  }) as CSSProperties;
const num = (n: number) => String(n).padStart(2, "0");
function Thumbnail({
  p,
  animated = false,
}: {
  p: Project;
  animated?: boolean;
}) {
  const { motion } = useSite();
  const src =
    animated && motion && "motionPreview" in p && p.motionPreview
      ? p.motionPreview
      : "/previews/" + p.slug + ".webp";
  return "flow" in p ? (
    <div className="graphic" style={theme(p)}>
      <b>{p.title}</b>
      <small>{p.metricValue}</small>
    </div>
  ) : (
    <img className="shot" src={src} alt={p.title} loading="lazy" />
  );
}
export function Index({ simple = false }: { simple?: boolean }) {
  const { t, id, go } = useSite();
  const [filter, choose] = useState(0);
  const kinds = [
    t("All", "Semua"),
    t("Websites", "Situs web"),
    t("Systems", "Sistem"),
    "AI",
  ];
  let items = projects.filter(
    (p) =>
      !filter ||
      (filter === 1 && !("flow" in p)) ||
      (filter === 2 && "flow" in p) ||
      (filter === 3 &&
        /\b(ai|gemini|openai)\b/i.test(p.title + " " + p.stack.join(" "))),
  );
  return (
    <div className={simple ? "simple index" : "index"}>
      {simple && (
        <>
          <div className="kicker">Felich Pehagasa Ginting</div>
          <h1>Software & Edge AI Engineer</h1>
          <p>
            {t(
              "Founder of 4tune.labs and D4 Software Engineering Technology student based in Indonesia.",
              "Pendiri 4tune.labs dan mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Indonesia.",
            )}
          </p>
          <div className="bar">
            <a className="pill" href={CV} download>
              <Download />
              {t("Download CV", "Unduh CV")}
            </a>
            <button onClick={() => go("studio/overview")}>
              {t("Profile", "Profil")}
            </button>
            <button onClick={() => go("contacts")}>
              {t("Contact", "Kontak")}
            </button>
          </div>
        </>
      )}
      <h2>
        {t("Project index", "Daftar proyek")} <sup>{items.length}</sup>
      </h2>
      <div className="bar filters">
        {kinds.map((v, i) => (
          <button key={i} aria-pressed={filter === i} onClick={() => choose(i)}>
            {v}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-5">
        {items.map((p) => (
          <button
            className="project"
            key={p.slug}
            onClick={() => go(pathOf(p))}
          >
            <Thumbnail p={p} />
            <span>
              {p.title}
              <ArrowUpRight />
            </span>
            <p>{id ? casesID[p.slug]?.[2] : p.caseStudy.outcome}</p>
            <small>{p.stack.slice(0, 3).join(" · ")}</small>
          </button>
        ))}
      </div>
      {simple && (
        <>
          <Social />
          <a href="/work.html">
            {t(
              "HTML version without JavaScript",
              "Versi HTML tanpa JavaScript",
            )}
          </a>
        </>
      )}
    </div>
  );
}
function Preview({ p }: { p: Project }) {
  const { t } = useSite();
  const [active, setActive] = useState(false),
    [phone, toggle] = useState(false),
    [wide, expand] = useState(false),
    [attempt, retry] = useState(0),
    [state, status] = useState("idle");
  const pop = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!active) return;
    status(navigator.onLine ? "loading" : "offline");
    let timer = setTimeout(
      () => status((s) => (s === "loading" ? "slow" : s)),
      8000,
    );
    let offline = () => status("offline");
    window.addEventListener("offline", offline);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("offline", offline);
    };
  }, [active, attempt]);
  useEffect(() => {
    const el = pop.current;
    if (!el) return;
    if (wide && !el.open) el.showModal();
    else if (!wide && el.open) el.close();
  }, [wide]);
  function start() {
    setActive(true);
    expand(innerWidth < 800);
  }
  const external = (
    <a target="_blank" rel="noreferrer" href={p.url}>
      {t("Open live site", "Buka situs")}
      <ArrowUpRight size={17} />
    </a>
  );
  const view = (
    <div className="preview">
      <div className="browser">
        <span className="traffic" aria-hidden="true">
          ● ● ●
        </span>
        <small>{new URL(p.url).hostname}</small>
        {active && (
          <>
            <button
              aria-label={t("Retry", "Coba lagi")}
              title={t("Retry", "Coba lagi")}
              onClick={() => retry(attempt + 1)}
            >
              <RotateCw />
            </button>
            <button
              className="desktop"
              aria-label={t("Switch viewport", "Ubah tampilan")}
              title={t("Switch viewport", "Ubah tampilan")}
              onClick={() => toggle(!phone)}
            >
              {phone ? <Monitor /> : <Smartphone />}
            </button>
            <button
              aria-label={t("Resize", "Ubah ukuran")}
              title={t("Resize", "Ubah ukuran")}
              onClick={() => {
                if (wide && innerWidth < 800) setActive(false);
                expand(!wide);
              }}
            >
              {wide ? <Minimize2 /> : <Maximize2 />}
            </button>
            <button
              aria-label={t("Close preview", "Tutup pratinjau")}
              title={t("Close preview", "Tutup pratinjau")}
              onClick={() => {
                expand(false);
                setActive(false);
                status("idle");
              }}
            >
              <X />
            </button>
          </>
        )}
      </div>
      <div className="screen">
        {!active || state === "offline" ? (
          <>
            <Thumbnail p={p} animated />
            <button
              className="pill play"
              onClick={() => {
                start();
                retry(attempt + 1);
              }}
            >
              <Play size={18} fill="currentColor" />
              {!active
                ? t("Live preview", "Pratinjau langsung")
                : t("Retry", "Coba lagi")}
            </button>
          </>
        ) : (
          <iframe
            key={attempt}
            className={phone ? "phone" : ""}
            title={p.title}
            src={p.url}
            onLoad={() => status("loaded")}
            onError={() => status("slow")}
          />
        )}
      </div>
      <div className="help">
        <span role="status">
          {active
            ? state === "offline"
              ? t("Offline", "Luring")
              : state === "slow"
                ? t("Preview taking too long", "Pratinjau terlalu lama")
                : state === "loading"
                  ? t("Loading…", "Memuat…")
                  : t("Preview not working?", "Pratinjau bermasalah?")
            : t("Website snapshot", "Cuplikan situs")}
        </span>
        {external}
      </div>
    </div>
  );
  return (
    <dialog
      className={wide ? "preview-dialog expanded" : "preview-dialog"}
      ref={pop}
      onCancel={(e) => {
        e.preventDefault();
        expand(false);
        if (innerWidth < 800) setActive(false);
      }}
    >
      {view}
    </dialog>
  );
}
export function Viewer({ index }: { index: number }) {
  const p = projects[index],
    { t, id, go } = useSite();
  const [notes, toggle] = useState(false);
  const move = (step: number) =>
    go(pathOf(projects[(index + step + projects.length) % projects.length]));
  let details = id ? casesID[p.slug] : Object.values(p.caseStudy);
  return (
    <section className="viewer" style={theme(p)}>
      <div className="worknav">
        <button onClick={() => go("")}>
          <ArrowLeft />
          {t("Home", "Beranda")}
        </button>
        <button onClick={() => go("work")}>
          <LayoutGrid />
          {t("All projects", "Semua proyek")}
        </button>
        <span>
          {num(index + 1)} / {projects.length}
        </span>
        <button
          aria-label={t("Previous", "Sebelumnya")}
          onClick={() => move(-1)}
        >
          <ArrowLeft />
        </button>
        <button aria-label={t("Next", "Selanjutnya")} onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
      <div className="spread">
        <article>
          <div className="ticket">
            <small>
              {"role" in p && p.role
                ? p.role
                : "flow" in p
                  ? t("System architecture", "Arsitektur sistem")
                  : t("Web development", "Pengembangan web")}{" "}
              / {p.rows[2]}
            </small>
            <h1>{p.title}</h1>
            <div className="barcode" />
          </div>
          <p>
            {id
              ? details[2]
              : (() => {
                  const text = p.text.replace(/^—\s*/, "");
                  return text ? text[0].toUpperCase() + text.slice(1) : text;
                })()}
          </p>
          {"metrics" in p && p.metrics && (
            <div className="metrics">
              {p.metrics.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          )}
          <div className="tags">
            {p.stack.map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          <div className="bar">
            <button
              className="pill"
              aria-expanded={notes}
              onClick={() => toggle(!notes)}
            >
              {notes
                ? t("Close notes", "Tutup catatan")
                : t("Read case study", "Baca studi kasus")}
            </button>
            <a
              href={p.github || data.contact.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub <ArrowUpRight size={16} />
            </a>
            <CopyAction
              text={location.href}
              label={t("Copy link", "Salin tautan")}
            />
          </div>
          {notes && (
            <div className="notes">
              {[
                t("Problem", "Masalah"),
                t("Architecture", "Arsitektur"),
                t("Outcome", "Hasil"),
              ].map((label, i) => (
                <div key={i}>
                  <b>{label}</b>
                  <p>{details[i]}</p>
                </div>
              ))}
            </div>
          )}
        </article>
        {"flow" in p ? (
          <div className="diagram">
            <div className="kicker">{p.metricValue}</div>
            {p.flow.map((item, i) => (
              <div key={i} className="node">
                <small>{id ? `Tahap 0${i + 1}` : item.step}</small>
                <h3>{item.title}</h3>
                <p>{id ? flowID[p.slug][i] : item.desc}</p>
              </div>
            ))}
            <details>
              <summary>{t("Design decisions", "Keputusan desain")}</summary>
              {(id ? flowID[p.slug].slice(3) : p.highlights).map((h) => (
                <p key={h}>{h}</p>
              ))}
            </details>
          </div>
        ) : (
          <Preview p={p} />
        )}
      </div>
    </section>
  );
}
