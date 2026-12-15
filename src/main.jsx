// App entry: global styles, shared data and toast providers, then the router.
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { AppStateProvider } from "./state/AppStateContext";
import { ToastProvider } from "./state/ToastContext";
import { applyThemedFavicon } from "./theme/applyThemedFavicon";

applyThemedFavicon();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AppStateProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </AppStateProvider>
  </StrictMode>,
);
