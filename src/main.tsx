import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionConfig } from "motion/react";
import { Toaster } from "sonner";
import App from "./App";
import "aos/dist/aos.css";
import "./styles/index.css";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Missing #root application element.");

const application = (
  <React.StrictMode>
    <MotionConfig reducedMotion="user"><App /></MotionConfig>
    <Toaster position="bottom-right" theme="dark" richColors closeButton />
  </React.StrictMode>
);

if (rootElement.dataset.prerendered === "true") {
  hydrateRoot(rootElement, application);
} else {
  createRoot(rootElement).render(application);
}
