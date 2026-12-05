import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";
import "@fontsource-variable/inter/opsz.css";
import "@fontsource-variable/heebo/wght.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "./index.css";
import { App } from "./App";
import { TripProvider } from "./app/TripContext";
import { SAMPLE_TRIP } from "./data/sample/trip";

const root = document.getElementById("root");
if (!root) throw new Error("missing root");

createRoot(root).render(
  <StrictMode>
    <TripProvider trip={SAMPLE_TRIP}>
      <App />
    </TripProvider>
  </StrictMode>,
);

if (import.meta.env.PROD) {
  registerSW({ immediate: true });
}
