import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Composition from "./composition.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Composition />
  </StrictMode>,
);
