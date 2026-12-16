import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { preloadRoute } from "./lib/routeLoaders";

const root = document.getElementById("root")!;

preloadRoute(window.location.pathname)
  .catch(() => {})
  .finally(() => {
    createRoot(root).render(<App />);
  });
