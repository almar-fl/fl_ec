import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@/style/index.css";
import App from "@/app/App";
import { msalInstance } from "@/features/auth/msalInstance";

// Azure's redirect URI is ".../EmployeeConnect/" (with the trailing slash).
// If someone opens ".../EmployeeConnect" without it, add the slash first.
// BASE_URL is "/EmployeeConnect/", so BASE_URL without its last character
// is "/EmployeeConnect".
const baseNoSlash = import.meta.env.BASE_URL.replace(/\/$/, "");
if (baseNoSlash && window.location.pathname === baseNoSlash) {
  window.location.replace(
    `${baseNoSlash}/${window.location.search}${window.location.hash}`
  );
}

// MSAL must finish initializing before the app renders
msalInstance.initialize().then(() => {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});