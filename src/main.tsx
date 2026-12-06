import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Gate } from "./app/Gate";
import { TripRoot } from "./app/TripRoot";

const root = document.getElementById("root");
if (!root) throw new Error("missing root");

createRoot(root).render(
  <StrictMode>
    <Gate hash={import.meta.env.VITE_GATE_SHA1}>
      <TripRoot />
    </Gate>
  </StrictMode>,
);
