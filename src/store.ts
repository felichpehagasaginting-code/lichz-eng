import { createContext, useContext } from "react";
import content from "./content.json";
export const data = content;
export const projects: (
  (typeof content.cases)[number] | (typeof content.specCases)[number]
)[] = [...content.cases, ...content.specCases];
export type Project = (typeof projects)[number];
export const pathOf = (p: Project) => "case/" + p.slug;
export const tabs = [
  "overview",
  "journey",
  "skills",
  "achievements",
  "uses",
  "projects",
];
export const labels = [
  ["Overview", "Profil"],
  ["Journey", "Perjalanan"],
  ["Skills", "Keahlian"],
  ["Achievements", "Prestasi"],
  ["Lab & gear", "Peralatan"],
  ["Projects", "Proyek"],
];
export const pageContext = createContext({
  id: false,
  go: (_route: string, _replace = false, _dir = 0) => {},
  close: () => {},
  search: (_autoFocus = true) => {},
  motion: true,
  systemReduced: false,
  navDir: 0,
  toggleMotion: () => {},
});
export function useSite() {
  let site = useContext(pageContext);
  return { ...site, t: (en: string, id: string) => (site.id ? id : en) };
}
export function preference(key: string, value?: string) {
  try {
    if (value !== undefined) localStorage.setItem(key, value);
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
export const CV = "/assets/cv-felich.pdf";
