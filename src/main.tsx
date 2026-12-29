import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/site-theme.css";
import { trackPageView } from "./lib/site-tracking";

// Keep the Bitrix redirect compatible with the existing /thanks/ URL goal.
if (location.pathname === "/thanks") {
  history.replaceState(history.state, "", "/thanks/" + location.search + location.hash);
}
trackPageView();
createRoot(document.getElementById("root")!).render(<App />);
