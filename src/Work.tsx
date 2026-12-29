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
  FileText,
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

const filterSlugs = ["", "websites", "systems", "ai"] as const;

function filterFromHash(): number {
  const h = location.hash.replace(/^#/, "");
  if (!h.startsWith("work/")) return 0;
  const sub = h.split("/")[1] || "";
  const idx = filterSlugs.indexOf(sub as (typeof filterSlugs)[number]);
  return idx >= 0 ? idx : 0;
}

const theme = (p: Project, dir = 0) =>
  ({
    "--accent": colors[projects.indexOf(p) % colors.length],
    "--dir": dir,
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

export function Index({
  simple = false,
  routeFilter,
}: {
  simple?: boolean;
  routeFilter?: string;
}) {
  const { t, id, go } = useSite();
  const syncedRoute = Boolean(routeFilter);
  const [filter, choose] = useState(() => (syncedRoute ? filterFromHash() : 0));

  useEffect(() => {
    if (!syncedRoute) return;
    choose(filterFromHash());
  }, [routeFilter, syncedRoute]);

  const kinds = [
    t("All", "Semua"),
    t("Websites", "Situs web"),
    t("Systems", "Sistem"),
    "AI",
  ];

  const items = projects.filter(
    (p) =>
      !filter ||
      (filter === 1 && !("flow" in p)) ||
      (filter === 2 && "flow" in p) ||
      (filter === 3 &&
        /\b(ai|gemini|openai)\b/i.test(p.title + " " + p.stack.join(" "))),
  );

  const selectFilter = (i: number) => {
    choose(i);
    if (syncedRoute) {
      go(i === 0 ? "work" : `work/${filterSlugs[i]}`, true);
    }
  };

  return (
    <div className={simple ? "simple index" : "index"}>
      {simple && (
        <>
          <div className="kicker">Felich Pehagasa Ginting</div>
          <h1>Software & Edge AI Engineer</h1>
          <p>
            {t(
              "Chairman of DPM Politeknik CWE (2027), Founder of 4tune.labs, and D4 Software Engineering Technology student based in Indonesia.",
              "Ketua Umum DPM Politeknik CWE (2027), pendiri 4tune.labs, dan mahasiswa D4 Teknologi Rekayasa Perangkat Lunak di Indonesia.",
            )}
          </p>
          <div className="bar">
            <a className="pill" href={CV} download>
              <Download />
              {t("Download CV", "Unduh CV")}
            </a>
            <button onClick={() => go("resume")}>
              <FileText size={16} />
              {t("Printable resume", "Resume cetak")}
            </button>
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
          <button
            key={i}
            aria-pressed={filter === i}
            onClick={() => selectFilter(i)}
          >
            {v}
          </button>
        ))}
      </div>
      <div key={filter} className="grid sm:grid-cols-2 gap-5 panel-swap">
        {items.map((p, idx) => (
          <button
            className="project"
            style={{ "--i": idx } as CSSProperties}
            key={p.slug}
            onClick={() => go(pathOf(p))}
          >
            <div className="project-media">
              <Thumbnail p={p} />
            </div>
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
  const embedBlocked =
    "embedBlocked" in p &&
    Boolean((p as { embedBlocked?: boolean }).embedBlocked);

  useEffect(() => {
    if (!active) return;
    status(navigator.onLine ? "loading" : "offline");
    const timer = setTimeout(
      () => status((s) => (s === "loading" ? "slow" : s)),
      8000,
    );
    const offline = () => status("offline");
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

  const showPosterOverlay =
    !active || state === "offline" || state === "loading";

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
        {active && state !== "offline" && !embedBlocked && (
          <iframe
            key={attempt}
            className={[
              phone ? "phone" : "",
              state === "loaded" ? "iframe-ready" : "iframe-loading",
            ]
              .filter(Boolean)
              .join(" ")}
            title={p.title}
            src={p.url}
            onLoad={() => status("loaded")}
            onError={() => status("slow")}
          />
        )}
        {showPosterOverlay && (
          <>
            <Thumbnail p={p} animated={!active} />
            {embedBlocked ? (
              <a
                className="pill play"
                target="_blank"
                rel="noreferrer"
                href={p.url}
              >
                {t("Open live site", "Buka situs langsung")}
                <ArrowUpRight size={18} />
              </a>
            ) : state === "loading" && active ? (
              <div className="pill play loading-pill" aria-hidden="true">
                <span className="loading-dot" />
                {t("Loading preview…", "Memuat pratinjau…")}
              </div>
            ) : (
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
            )}
          </>
        )}
      </div>
      <div className="help">
        <span role="status">
          {embedBlocked
            ? t(
                "Opens in a new tab (frame-protected)",
                "Dibuka di tab baru (dilindungi frame)",
              )
            : active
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
    { t, id, go, motion, navDir } = useSite();
  const [notesState, setNotesState] = useState<"closed" | "open" | "closing">(
    "closed",
  );
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimer.current !== null) clearTimeout(closeTimer.current);
    };
  }, []);

  const notesOpen = notesState === "open";
  const toggleNotes = () => {
    if (closeTimer.current !== null) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    if (notesState === "open") {
      if (!motion) {
        setNotesState("closed");
      } else {
        setNotesState("closing");
        closeTimer.current = window.setTimeout(() => {
          setNotesState("closed");
        }, 170);
      }
    } else {
      setNotesState("open");
    }
  };

  const move = (step: number) =>
    go(
      pathOf(projects[(index + step + projects.length) % projects.length]),
      false,
      step,
    );

  const details = id ? casesID[p.slug] : Object.values(p.caseStudy);

  return (
    <section
      className={navDir ? "viewer directional" : "viewer"}
      style={theme(p, navDir)}
    >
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
              aria-expanded={notesOpen}
              onClick={toggleNotes}
            >
              {notesOpen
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
          {notesState !== "closed" && (
            <div
              className={
                notesState === "closing" ? "notes notes-closing" : "notes"
              }
            >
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
              <div className="details-body">
                {(id ? flowID[p.slug].slice(3) : p.highlights).map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </div>
            </details>
          </div>
        ) : (
          <Preview p={p} />
        )}
      </div>
    </section>
  );
}
