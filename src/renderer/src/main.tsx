import "./assets/main.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./pages/app";

const root = document.getElementById("root")

if (root) {
    createRoot(root).render(
        <StrictMode>
            <App />
        </StrictMode>,
    );
} else {
    alert("windy is a bum");
}
