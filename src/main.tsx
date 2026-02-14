import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import Index from "./pages/Index";

// Setup PDF.js worker before any components render
import { pdfjs } from "react-pdf";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.mjs`;

createRoot(document.getElementById("root")!).render(<App />);
