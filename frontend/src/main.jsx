import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// As tags de SEO do HTML estático (marcadas com data-seo) servem para quem lê
// a página sem JavaScript. No navegador, o <Seo> do React assume o controle.
document.querySelectorAll("[data-seo]").forEach((node) => node.remove());

const container = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Página pré-renderizada no build: reaproveita o HTML. Senão (dev/prévia): renderiza do zero.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
