import { StrictMode, createElement } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import type { SitePage } from "./lib/pages";
import "./index.css";

const root = document.getElementById("root")!;
const requestedPage = root.dataset.page;
const page: SitePage = requestedPage === "about" || requestedPage === "work" || requestedPage === "services"
  ? requestedPage
  : "home";
const app = createElement(
  StrictMode,
  null,
  createElement(App, { page }),
);

if (root.dataset.prerendered === "true") {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
