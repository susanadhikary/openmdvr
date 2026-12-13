import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
// Apply the saved theme and listen to prefers-color-scheme (see lib/theme.ts).
import "./lib/theme";
// i18n must be imported before App so all components have access to translations.
import "./i18n";

// After a deploy, a tab still running the old build asks for page chunks whose
// hashes no longer exist (the service worker activates the new version and drops
// the old files). Reload once to pick up the new build; the timestamp guard stops
// a reload loop if a chunk is genuinely broken.
window.addEventListener("vite:preloadError", (event) => {
  const KEY = "omd-chunk-reload-at";
  try {
    if (Date.now() - (Number(sessionStorage.getItem(KEY)) || 0) < 10_000) return;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return; // no storage to guard with: let the error boundary show instead of risking a loop
  }
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
