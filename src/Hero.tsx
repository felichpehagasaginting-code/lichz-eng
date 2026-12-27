import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Clock3,
  Mouse,
  ArrowRight,
} from "lucide-react";
import { CV, data, projects, pathOf, useSite } from "./store";
export function Mark() {
  return (
    <svg
      className="mark"
      viewBox="0 0 38 32"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        d="M10 1h28l-4 7H6zm-5 10h24l-4 7H1zm-4 10h11L6 31H-5z"
        transform="translate(4 0) skewX(-2) scale(.9 1)"
      />
    </svg>
  );
}
function Time() {
  const [now, time] = useState(new Date());
  useEffect(() => {
    let timer = setInterval(() => time(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span>
      <Clock3 size={15} /> Jakarta, ID <i />{" "}
      {now.toLocaleTimeString("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
      })}{" "}
      WIB
    </span>
  );
}
export function Social() {
  return (
    <div className="social">
      {(["github", "linkedin", "instagram"] as const).map((key, i) => (
        <a key={key} href={data.contact[key]} target="_blank" rel="noreferrer">
          {["GitHub", "LinkedIn", "Instagram"][i]}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
export function Hero({ paused }: { paused: boolean }) {
  const { go, t, motion } = useSite(),
    stage = useRef<HTMLDivElement>(null),
    raf = useRef<number | null>(null),
    pointer = useRef({ x: 0, y: 0 }),
    [diving, dive] = useState(false);
  const enter = () => {
    if (!motion) go(pathOf(projects[0]));
    else dive(true);
  };
  useEffect(() => {
    if (!diving || paused) return;
    let timer = setTimeout(() => go(pathOf(projects[0])), 430);
    return () => clearTimeout(timer);
  }, [diving, paused]);
  useEffect(() => {
    if (paused) dive(false);
  }, [paused]);
  useEffect(() => {
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);
  useEffect(() => {
    if ((paused || !motion) && raf.current !== null) {
      cancelAnimationFrame(raf.current);
      raf.current = null;
    }
  }, [paused, motion]);
  useEffect(() => {
    const el = stage.current!;
    let amount = 0,
      last = 0;
    function wheel(e: WheelEvent) {
      if (
        paused ||
        e.ctrlKey ||
        e.metaKey ||
        document.documentElement.scrollHeight > innerHeight + 2 ||
        e.deltaY <= 0 ||
        (e.target as Element).closest("button,a")
      )
        return;
      let now = performance.now();
      amount =
        (now - last > 180 ? 0 : amount) + e.deltaY * (e.deltaMode ? 16 : 1);
      last = now;
      if (amount >= 100) enter();
    }
    el.addEventListener("wheel", wheel, { passive: true });
    return () => el.removeEventListener("wheel", wheel);
  }, [paused, motion]);
  return (
    <div
      ref={stage}
      className={"hero " + (diving ? "dive" : "")}
      onPointerMove={(e) => {
        if (!motion || paused || e.pointerType !== "mouse") return;
        pointer.current.x = e.clientX / innerWidth - 0.5;
        pointer.current.y = e.clientY / innerHeight - 0.5;
        if (raf.current !== null) return;
        raf.current = requestAnimationFrame(() => {
          raf.current = null;
          const el = stage.current;
          if (!el) return;
          el.style.setProperty("--x", String(pointer.current.x));
          el.style.setProperty("--y", String(pointer.current.y));
        });
      }}
    >
      <div className="art">
        <svg
          className="word"
          viewBox="0 0 1200 270"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#fff" />
              <stop offset=".52" stopColor="#e0e0e0" />
              <stop offset="1" stopColor="#797a7c" />
            </linearGradient>
          </defs>
          <text
            fill="url(#metal)"
            y="257"
            x="0"
            textLength="1200"
            lengthAdjust="spacingAndGlyphs"
          >
            FELICH
          </text>
        </svg>
        <img
          className="portrait"
          fetchPriority="high"
          src="/assets/hero/felich-main.webp"
          width={652}
          height={977}
          alt="Felich Pehagasa Ginting"
        />
        <button
          className="photo"
          onClick={() => go("studio/achievements")}
          aria-label={t("View achievements", "Lihat prestasi")}
        >
          <img
            alt=""
            src="/assets/hero/felich-ipc-scene.webp"
            width={714}
            height={900}
          />
          <span>
            IPC 2026 <ArrowUpRight />
          </span>
        </button>
        <button
          className="badge"
          onClick={() => go("studio/overview")}
          aria-label={t("Open profile", "Buka profil")}
        >
          <span className="strap" />
          <span className="clasp" />
          <span className="pass">
            <span className="slot" />
            <strong>
              ENGINEER
              <br />
              CARD
            </strong>
            <Mark />
            <span className="credentials">
              <img
                src="/assets/hero/felich-avatar.webp"
                width={360}
                height={440}
                alt=""
              />
              <span>
                FELICH P.
                <br />
                GINTING
                <small>
                  SOFTWARE
                  <br />& EDGE AI
                </small>
              </span>
            </span>
            <span className="barcode" />
            <span className="serial">
              FPG – 026 <b>4TUNE.LABS</b>
            </span>
          </span>
        </button>
        <button
          className="laptop"
          onClick={enter}
          aria-label={t("Enter laptop", "Masuk ke laptop")}
        >
          <span className="lid">
            <span className="wall">
              <Mark />
              <span className="dock" />
            </span>
          </span>
          <span className="base" />
          <span className="hand">
            {t("Click me", "Klik aku")}
            <svg
              viewBox="0 0 77 39"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
            >
              <path d="M74 4Q53 40 5 24m13-8L4 24l12 12" />
            </svg>
          </span>
        </button>
      </div>
      <div className="intro">
        <div className="status">
          <i />
          {t("Available for work", "Terbuka untuk bekerja")}
        </div>
        <h1>
          <span className="sr-only">Felich Pehagasa Ginting — </span>Software &
          <br />
          Edge AI Engineer<span>.</span>
        </h1>
      </div>
      <div className="actions">
        <button className="pill explore" onClick={enter}>
          {t("Explore work", "Lihat karya")} <ArrowUpRight size={21} />
        </button>
        <a href={CV} download>
          <Download size={16} />
          {t("Download CV", "Unduh CV")}
        </a>
      </div>
      <footer>
        <Social />
        <button className="scroll" onClick={enter}>
          <Mouse size={17} />
          {t("Scroll to explore", "Gulir untuk melihat")}
          <ArrowDown size={14} />
        </button>
        <Time />
        <button className="smallWork" onClick={() => go("work")}>
          {projects.length} {t("projects", "proyek")} <ArrowRight size={15} />
        </button>
      </footer>
    </div>
  );
}
