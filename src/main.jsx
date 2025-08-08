import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ReactForm } from "./components/reactform.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ReactForm />
  </StrictMode>
);
