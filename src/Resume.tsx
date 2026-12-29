import { ArrowLeft, Download, Printer } from "lucide-react";
import { casesID } from "./casesID";
import { bioID, educationID, recordsID } from "./profileID";
import { CV, data, pathOf, projects, useSite } from "./store";

export function Resume() {
  const { id, t, go } = useSite();
  const { profile, contact } = data;
  const bio = id ? bioID : profile.bio;
  const featured = projects.slice(0, 8);

  return (
    <section className="resume" aria-label={t("Resume", "Resume")}>
      <div className="resume-toolbar no-print">
        <button type="button" onClick={() => go("")}>
          <ArrowLeft size={16} />
          {t("Home", "Beranda")}
        </button>
        <div className="resume-actions">
          <button type="button" className="pill" onClick={() => window.print()}>
            <Printer size={16} />
            {t("Print / Save PDF", "Cetak / Simpan PDF")}
          </button>
          <a href={CV} download>
            <Download size={16} />
            {t("Original CV", "CV Asli")}
          </a>
        </div>
      </div>

      <article className="resume-sheet">
        <div className="resume-head">
          <div>
            <div className="kicker">Engineering Dossier</div>
            <h1>{profile.fullName}</h1>
            <p className="resume-role">
              {id
                ? "Software & Edge AI Engineer · Ketua Umum DPM 2027 · Pendiri 4tune.labs"
                : profile.tagline}
            </p>
          </div>
          <div className="resume-contact">
            <a href={"mailto:" + contact.email}>{contact.email}</a>
            <span>{contact.phone}</span>
            <a href={contact.web} target="_blank" rel="noreferrer">
              {contact.webLabel}
            </a>
            <a href={contact.github} target="_blank" rel="noreferrer">
              {contact.githubLabel}
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              {contact.linkedinLabel}
            </a>
          </div>
        </div>

        <section className="resume-section">
          <h2>{t("Summary", "Ringkasan")}</h2>
          <p>{bio[1]}</p>
        </section>

        <section className="resume-section">
          <h2>{t("Education", "Pendidikan")}</h2>
          <div className="resume-list">
            {profile.education.map((ed, i) => (
              <div key={ed.institution} className="resume-item">
                <div className="resume-row">
                  <strong>{ed.institution}</strong>
                  <span>
                    {id ? educationID[i]?.period || ed.period : ed.period}
                  </span>
                </div>
                <div className="resume-sub">
                  {id ? educationID[i]?.program || ed.program : ed.program}
                </div>
                <p>
                  {id
                    ? educationID[i]?.highlights || ed.highlights
                    : ed.highlights}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>{t("Leadership & Experience", "Kepemimpinan & Pengalaman")}</h2>
          <div className="resume-list">
            {data.journey.slice(0, 6).map((j, i) => (
              <div key={j.title} className="resume-item">
                <div className="resume-row">
                  <strong>{j.title}</strong>
                  <span>{j.period}</span>
                </div>
                <div className="resume-sub">{j.subtitle}</div>
                <p>{id ? recordsID[0][i] : j.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>{t("Selected Projects", "Proyek Pilihan")}</h2>
          <div className="resume-list">
            {featured.map((p) => (
              <div key={p.slug} className="resume-item">
                <div className="resume-row">
                  <strong>
                    <button
                      type="button"
                      className="resume-project-link"
                      onClick={() => go(pathOf(p))}
                    >
                      {p.title}
                    </button>
                  </strong>
                  <span>
                    {p.stack.slice(0, 4).join(" · ")} · {p.rows[2]}
                  </span>
                </div>
                {"metrics" in p && p.metrics && (
                  <div className="resume-sub">{p.metrics.join(" · ")}</div>
                )}
                <p>
                  {id
                    ? `${casesID[p.slug]?.[1]} ${casesID[p.slug]?.[2]}`
                    : `${p.caseStudy.architecture} ${p.caseStudy.outcome}`}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>{t("Technical Skills", "Keahlian Teknis")}</h2>
          <div className="resume-grid">
            {data.skills.map((s) => (
              <div key={s.id} className="resume-item">
                <strong>{s.title}: </strong>
                <span>{s.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h2>{t("Honors & Certifications", "Penghargaan & Sertifikasi")}</h2>
          <ul className="resume-bullets">
            {data.achievements.slice(0, 10).map((a) => (
              <li key={a.title}>
                <strong>{a.title}</strong> — {a.org} ({a.year})
              </li>
            ))}
          </ul>
        </section>
      </article>
    </section>
  );
}
