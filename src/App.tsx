import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Globe2, Search, Menu, X } from "lucide-react";
import { pageContext, preference, projects, pathOf, useSite } from "./store";
import { Hero, Mark } from "./Hero";
import { Panel, Palette } from "./Panels";
import { Viewer, Index } from "./Work";
import "./panels.css";
const route = () =>
  location.hash === "#studio" ? "studio/overview" : location.hash.slice(1);
function Header({ lang }: { lang: () => void }) {
  const { id, t, go, search } = useSite();
  return (
    <header>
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
              route() === key ||
              (key === "work" && route().startsWith("case/")) ||
              (key === "studio/overview" && route().startsWith("studio/"))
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
}: {
  children: React.ReactNode;
  label: string;
  exit: () => void;
  autoFocus?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const start = document.activeElement as HTMLElement;
    el.showModal();
    if (autoFocus)
      el.querySelector<HTMLInputElement>(".palette input")?.focus();
    return () => {
      el.close();
      if (start?.isConnected) start.focus({ preventScroll: true });
    };
  }, [autoFocus]);
  return (
    <dialog
      aria-label={label}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        exit();
      }}
      onClick={(e) => {
        if (e.target === ref.current) exit();
      }}
    >
      <div className="sheet">
        <button
          aria-label={useSite().t("Close", "Tutup")}
          className="close"
          onClick={exit}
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
  const overlay = /^(work$|studio\/|contacts$|discuss$)/.test(current);
  const base = overlay ? history.state?.base || "" : current;
  const visible = projects.findIndex((p) =>
    [pathOf(p), "case/" + p.alias].includes(base),
  );
  const t = (en: string, ind: string) => (id ? ind : en);
  function go(next: string, replace = false) {
    show(false);
    if (next === current) return;
    const modal = /^(work$|studio\/|contacts$|discuss$)/.test(next);
    let state = {
      base: modal ? base : next,
      back: modal && (!overlay || history.state?.back),
    };
    if (replace || (overlay && modal))
      history.replaceState(state, "", "#" + next);
    else history.pushState(state, "", "#" + next);
    set(next);
  }
  function close() {
    if (cmd) show(false);
    else if (history.state?.back) history.back();
    else go(base || "", true);
  }
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion:reduce)"),
      change = () => systemMotion(m.matches);
    m.addEventListener("change", change);
    const update = () => {
      show(false);
      set(route());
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
        if (["ArrowLeft", "ArrowRight"].includes(e.key))
          go(
            pathOf(
              projects[
                (index + (e.key === "ArrowLeft" ? -1 : 1) + projects.length) %
                  projects.length
              ],
            ),
          );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cmd, overlay, index, current, base]);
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
        toggleMotion: () => {
          if (system) return;
          preference("motion", simpleMotion ? "on" : "off");
          reduce(!simpleMotion);
        },
      }}
    >
      <div className={"app " + (visible >= 0 ? "inside" : "")}>
        <a className="skip" href="#work">
          {t("Skip to work", "Ke daftar proyek")}
        </a>
        <Header
          lang={() => {
            preference("lichz_lang", id ? "en" : "id");
            language(!id);
          }}
        />
        <main tabIndex={-1} id="scene">
          {visible >= 0 ? (
            <Viewer key={visible} index={visible} />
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
            current === "work"
              ? t("Project index", "Daftar proyek")
              : current.startsWith("studio")
                ? t("Profile", "Profil")
                : t("Contact", "Kontak")
          }
          exit={close}
        >
          <Panel current={current} />
        </Modal>
      )}
      {cmd && (
        <Modal
          label={t("Search", "Cari")}
          autoFocus={focusSearch}
          exit={() => show(false)}
        >
          <Palette autoFocus={focusSearch} />
        </Modal>
      )}
    </pageContext.Provider>
  );
}
