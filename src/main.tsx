import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/rubik/wght.css";
import "./index.css";
import { App } from "./app/App";
import { Gate } from "./app/Gate";
import { TripProvider } from "./app/TripContext";
import { SAMPLE_TRIP } from "./data/sample/trip";

const root = document.getElementById("root");
if (!root) throw new Error("missing root");

createRoot(root).render(
  <StrictMode>
    <Gate hash={import.meta.env.VITE_GATE_SHA1}>
      <TripProvider trip={SAMPLE_TRIP}>
        <App />
      </TripProvider>
    </Gate>
  </StrictMode>,
);
