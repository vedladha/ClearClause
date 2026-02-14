import {
  Upload,
  ScanLine,
  Search,
  BookOpen,
  AlertTriangle,
  Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  { icon: Upload, label: "Upload", desc: "PDF, DOCX, or authorized URL" },
  {
    icon: ScanLine,
    label: "OCR & Chunk",
    desc: "Layout-aware document processing",
  },
  {
    icon: Search,
    label: "Clause Detect",
    desc: "AI identifies contract clauses",
  },
  {
    icon: BookOpen,
    label: "RAG Summary",
    desc: "Plain-English with citations",
  },
  { icon: AlertTriangle, label: "Risk Score", desc: "Low, Medium, High flags" },
  { icon: Download, label: "Export", desc: "PDF or Markdown format" },
];

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-muted/50">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-16">
          How it works
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 max-w-5xl mx-auto mb-12">
          {steps.map((s, i) => (
            <div key={s.label} className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground">
                <s.icon className="w-6 h-6" />
              </div>
              <span className="text-sm font-bold text-foreground">
                {i + 1}. {s.label}
              </span>
              <span className="text-xs text-muted-foreground">{s.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
