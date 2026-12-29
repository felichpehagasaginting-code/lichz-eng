import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Analytics } from "@vercel/analytics/react";
import { ArrowUpRight, Globe2, Search, Menu, X } from "lucide-react";
import {
  labels,
  pageContext,
  pathOf,
  preference,
  projects,
  tabs,
  useSite,
} from "./store";
import { Hero, Mark } from "./Hero";
import { Panel, Palette } from "./Panels";
import { Viewer, Index } from "./Work";
import { Resume } from "./Resume";
import "./panels.css";

const overlayPattern =
  /^(work(\/(websites|systems|ai))?$|studio\/|contacts$|discuss$)/;

const aliasMap: Record<string, string> = {
  studio: "studio/overview",
  about: "studio/overview",
  profile: "studio/overview",
  contact: "contacts",
  inquiry: "discuss",
  hire: "discuss",
  cv: "resume",
  "work/all": "work",
};

export function normalizeRoute(raw: string): string {
  const clean = raw.replace(/^#/, "");
  if (clean in aliasMap) return aliasMap[clean];
  if (clean.startsWith("studio/")) {
    const sub = clean.split("/")[1] || "";
    return tabs.includes(sub) ? `studio/${sub}` : "studio/overview";
  }
  if (clean.startsWith("work/")) {
    const sub = clean.split("/")[1] || "";
    return ["websites", "systems", "ai"].includes(sub) ? `work/${sub}` : "work";
  }
  return clean;
}

const route = () => normalizeRoute(location.hash.slice(1));

function withSceneTransition(enabled: boolean, apply: () => void) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => unknown;
  };
  if (enabled && typeof doc.startViewTransition === "function") {
    doc.startViewTransition(() => {
      flushSync(apply);
    });
  } else {
    apply();
  }
}

function Header({ current, lang }: { current: string; lang: () => void }) {
  const { id, t, go, search } = useSite();
  return (
    <header className="no-print">
      <button className="brand" onClick={() => go("")}>
        <Mark />
        Felich Ginting
      </button>
      <nav aria-label={t("Navigation", "Navigasi")}>
        {[
          ["", t("Home", "Beranda")],
          ["work", t("Work", "Proyek")],
          ["studio/overview", t("Studio", "Studio")],
          ["contacts", t("Contact", "Kontak")],
        ].map(([key, label]) => (
          <button
            key={key}
            aria-current={
              current === key ||
              (key === "work" &&
                (current.startsWith("work/") || current.startsWith("case/"))) ||
              (key === "studio/overview" && current.startsWith("studio/"))
                ? "page"
                : undefined
            }
            onClick={() => go(key)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="tools">
        <button
          onClick={lang}
          aria-label={t("Switch to Indonesian", "Beralih ke bahasa Inggris")}
        >
          <Globe2 size={17} />
          {id ? "ID" : "EN"}
        </button>
        <button
          className="hot"
          title={t("Search", "Cari")}
          onClick={() => search(true)}
        >
          <Search size={16} />
          <span>{navigator.platform.includes("Mac") ? "⌘" : "Ctrl"} K</span>
        </button>
        <button className="pill talk" onClick={() => go("discuss")}>
          {t("Let’s talk", "Diskusi")} <ArrowUpRight size={17} />
        </button>
        <button
          className="mobileMenu"
          onClick={() => search(false)}
          aria-label="Menu"
        >
          <Menu />
        </button>
      </div>
    </header>
  );
}

function Modal({
  children,
  label,
  exit,
  autoFocus = true,
  motion = true,
}: {
  children: React.ReactNode;
  label: string;
  exit: () => void;
  autoFocus?: boolean;
  motion?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [closing, setClosing] = useState(false);
  const timer = useRef<number | null>(null);

  const requestClose = () => {
    if (!motion) {
      exit();
      return;
    }
    if (closing) return;
    setClosing(true);
    timer.current = window.setTimeout(() => {
      exit();
    }, 150);
  };

  useEffect(() => {
    const el = ref.current!;
    const start = document.activeElement as HTMLElement;
    el.showModal();
    if (autoFocus)
      el.querySelector<HTMLInputElement>(".palette input")?.focus();
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
      if (el.open) el.close();
      if (start?.isConnected) start.focus({ preventScroll: true });
    };
  }, [autoFocus]);

  return (
    <dialog
      className={closing ? "closing" : undefined}
      aria-label={label}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) requestClose();
      }}
    >
      <div className="sheet">
        <button
          aria-label={useSite().t("Close", "Tutup")}
          className="close"
          onClick={requestClose}
        >
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}

export default function App() {
  const [current, set] = useState(route),
    [navDir, setNavDir] = useState(0),
    [id, language] = useState(() => preference("lichz_lang") === "id"),
    [cmd, show] = useState(false),
    [focusSearch, setFocusSearch] = useState(true),
    [simpleMotion, reduce] = useState(() => preference("motion") === "off"),
    [system, systemMotion] = useState(
      () => matchMedia("(prefers-reduced-motion:reduce)").matches,
    );
  const motion = !system && !simpleMotion;
  const index = projects.findIndex((p) =>
    [pathOf(p), "case/" + p.alias].includes(current),
  );
  const overlay = overlayPattern.test(current);
  const base = overlay ? history.state?.base || "" : current;
  const visible = projects.findIndex((p) =>
    [pathOf(p), "case/" + p.alias].includes(base),
  );
  const missingCase = base.startsWith("case/") && visible < 0;
  const t = (en: string, ind: string) => (id ? ind : en);

  function go(nextRaw: string, replace = false, dir = 0) {
    const next = normalizeRoute(nextRaw);
    show(false);
    if (next === current) return;
    const modal = overlayPattern.test(next);
    const state = {
      base: modal ? base : next,
      back: modal && (!overlay || history.state?.back),
    };
    if (replace || (overlay && modal))
      history.replaceState(state, "", "#" + next);
    else history.pushState(state, "", "#" + next);
    const isBaseSceneSwap = !modal && !overlay && dir === 0;
    withSceneTransition(motion && isBaseSceneSwap, () => {
      setNavDir(dir);
      set(next);
    });
  }

  function close() {
    if (cmd) show(false);
    else if (history.state?.back) history.back();
    else go(base || "", true);
  }

  useEffect(() => {
    const normalized = route();
    if (location.hash.slice(1) && location.hash.slice(1) !== normalized) {
      history.replaceState(history.state, "", "#" + normalized);
    }
    const m = matchMedia("(prefers-reduced-motion:reduce)"),
      change = () => systemMotion(m.matches);
    m.addEventListener("change", change);
    const update = () => {
      const next = route();
      if (location.hash.slice(1) && location.hash.slice(1) !== next) {
        history.replaceState(history.state, "", "#" + next);
      }
      show(false);
      setNavDir(0);
      set(next);
    };
    window.addEventListener("popstate", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("popstate", update);
      window.removeEventListener("hashchange", update);
      m.removeEventListener("change", change);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = id ? "id" : "en";
    document.documentElement.classList.toggle("still", !motion);
  }, [id, motion]);

  useEffect(() => {
    const suffix = "Felich Ginting";
    let nextTitle = "Felich Pehagasa Ginting — Software & Edge AI Engineer";
    if (visible >= 0 && !overlay)
      nextTitle = `${projects[visible].title} — ${suffix}`;
    else if (current === "work" || current.startsWith("work/")) {
      const sub = current.split("/")[1];
      const filterName =
        sub === "ai"
          ? "AI"
          : sub === "systems"
            ? id
              ? "Sistem"
              : "Systems"
            : sub === "websites"
              ? id
                ? "Situs web"
                : "Websites"
              : "";
      nextTitle = `${filterName ? filterName + " · " : ""}${id ? "Daftar proyek" : "Project index"} — ${suffix}`;
    } else if (current.startsWith("studio/")) {
      const tabIndex = Math.max(0, tabs.indexOf(current.split("/")[1]));
      nextTitle = `${labels[tabIndex][+id]} — Studio · ${suffix}`;
    } else if (current === "contacts")
      nextTitle = `${id ? "Kontak" : "Contact"} — ${suffix}`;
    else if (current === "discuss")
      nextTitle = `${id ? "Diskusi proyek" : "Start a project"} — ${suffix}`;
    else if (current === "resume")
      nextTitle = `${id ? "Resume & Dossier" : "Resume & Dossier"} — ${suffix}`;
    else if (current === "simple")
      nextTitle = `${id ? "Portofolio sederhana" : "Simple portfolio"} — ${suffix}`;
    else if (missingCase)
      nextTitle = `${id ? "Proyek tidak ditemukan" : "Project not found"} — ${suffix}`;
    document.title = nextTitle;
  }, [current, visible, overlay, missingCase, id]);

  useEffect(() => {
    if (!overlay && !cmd) {
      window.scrollTo(0, 0);
      document
        .querySelector<HTMLElement>("#scene")
        ?.focus({ preventScroll: true });
    }
  }, [base]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setFocusSearch(true);
        show(!cmd);
        return;
      }
      if (
        cmd ||
        overlay ||
        e.defaultPrevented ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey ||
        (e.target as HTMLElement).closest(
          "button,a,input,select,textarea,dialog,[contenteditable]",
        )
      )
        return;
      if (index >= 0) {
        if (e.key === "Escape") go("");
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          const step = e.key === "ArrowLeft" ? -1 : 1;
          go(
            pathOf(
              projects[(index + step + projects.length) % projects.length],
            ),
            false,
            step,
          );
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cmd, overlay, index, current, base, motion]);

  return (
    <pageContext.Provider
      value={{
        id,
        go,
        close,
        search: (autoFocus = true) => {
          setFocusSearch(autoFocus);
          show(true);
        },
        motion,
        systemReduced: system,
        navDir,
        toggleMotion: () => {
          if (system) return;
          preference("motion", simpleMotion ? "on" : "off");
          reduce(!simpleMotion);
        },
      }}
    >
      <div
        className={"app " + (visible >= 0 || base === "resume" ? "inside" : "")}
      >
        <a className="skip no-print" href="#work">
          {t("Skip to work", "Ke daftar proyek")}
        </a>
        <Header
          current={current}
          lang={() => {
            preference("lichz_lang", id ? "en" : "id");
            language(!id);
          }}
        />
        <main tabIndex={-1} id="scene">
          {visible >= 0 ? (
            <Viewer key={visible} index={visible} />
          ) : missingCase ? (
            <section className="not-found">
              <div className="kicker">404 / {base}</div>
              <h1>{t("Project not found", "Proyek tidak ditemukan")}</h1>
              <p>
                {t(
                  "This link may have moved or contains a typo. Browse all projects or return home.",
                  "Tautan ini mungkin sudah berpindah atau salah ketik. Lihat semua proyek atau kembali ke beranda.",
                )}
              </p>
              <div className="bar">
                <button className="pill" onClick={() => go("work")}>
                  {t("All projects", "Semua proyek")}
                </button>
                <button onClick={() => go("")}>{t("Home", "Beranda")}</button>
              </div>
            </section>
          ) : base === "resume" ? (
            <Resume />
          ) : base === "simple" ? (
            <Index simple />
          ) : (
            <Hero paused={cmd || overlay} />
          )}
        </main>
      </div>
      {overlay && (
        <Modal
          label={
            current === "work" || current.startsWith("work/")
              ? t("Project index", "Daftar proyek")
              : current.startsWith("studio")
                ? t("Profile", "Profil")
                : t("Contact", "Kontak")
          }
          motion={motion}
          exit={close}
        >
          <Panel current={current} />
        </Modal>
      )}
      {cmd && (
        <Modal
          label={t("Search", "Cari")}
          autoFocus={focusSearch}
          motion={motion}
          exit={() => show(false)}
        >
          <Palette autoFocus={focusSearch} />
        </Modal>
      )}
      <Analytics />
    </pageContext.Provider>
  );
}
