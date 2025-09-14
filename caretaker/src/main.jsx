import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { CaretakerProvider } from "./Context/CaretakerContext.jsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <CaretakerProvider>
    <App />
    </CaretakerProvider>
  </BrowserRouter>
);