import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home4component from "./home4";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <h1>Bismillah</h1>
    <Home4component />
  </StrictMode>
);
