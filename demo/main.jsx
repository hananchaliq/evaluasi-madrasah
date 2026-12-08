import "./demo.css";
import { createRoot } from "react-dom/client";
import DemoApp from "./DemoApp";

const rootEl = document.getElementById("demo-root");
if (rootEl) {
    createRoot(rootEl).render(<DemoApp />);
}
