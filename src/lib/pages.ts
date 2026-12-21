export type SitePage = "home" | "about" | "services";

export const PAGE_SECTION_IDS: Record<SitePage, string[]> = {
  home: ["home", "about-preview", "work", "case-stack-start", "services", "growth-notes", "contact"],
  about: ["about-anvesh-seeli", "about", "timeline", "credentials"],
  services: ["capabilities", "operating-system", "services", "service-audit", "service-sprint", "service-measurement", "service-fractional", "faq"],
};

export const PAGE_PATHS: Record<SitePage, string> = {
  home: "/",
  about: "/about/",
  services: "/services/",
};
