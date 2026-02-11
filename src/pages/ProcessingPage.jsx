import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function ProcessingPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [step, setStep] = useState("extracting_text");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = [
      { key: "extracting_text", label: "Extracting text" },
      { key: "chunking", label: "Chunking document" },
      { key: "analyzing", label: "Analyzing clauses & risks" },
      { key: "finalizing", label: "Finalizing report" },
    ];

    let i = 0;

    const interval = setInterval(() => {
      setProgress((p) => Math.min(1, p + 0.1));

      if (i < steps.length) {
        setStep(steps[i].key);
      }

      i += 1;

      if (i > steps.length + 3) {
        clearInterval(interval);
        navigate(`/results/${jobId}`);
      }
    }, 520);

    return () => clearInterval(interval);
  }, [jobId, navigate]);

  const label =
    step === "extracting_text"
      ? "Extracting text…"
      : step === "chunking"
      ? "Chunking document…"
      : step === "analyzing"
      ? "Analyzing clauses & risks…"
      : "Finalizing report…";

  return (
    <div className="container">
      {/* Top Bar */}
      <div className="topbar">
        <div className="brand">
          <div className="logoDot" />
          <div>
            <h1 className="h1">Processing</h1>
            <p className="sub">
              Job{" "}
              <code style={{ color: "rgba(255,255,255,0.78)" }}>{jobId}</code> •
              Please keep this tab open.
            </p>
          </div>
        </div>
      </div>

      {/* Processing Card */}
      <div className="card cardPad">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            marginBottom: 16,
          }}
        >
          <div style={{ fontWeight: 900, fontSize: 18 }}>{label}</div>
          <div className="mini">{Math.round(progress * 100)}%</div>
        </div>

        {/* Premium Progress Bar */}
        <div
          style={{
            height: 16,
            borderRadius: 999,
            background: "rgba(255,255,255,0.08)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${Math.round(progress * 100)}%`,
              height: "100%",
              background: "linear-gradient(135deg, #6ee7ff, #a78bfa)",
              boxShadow: "0 0 20px #6ee7ff",
              transition: "width 300ms ease",
            }}
          />
        </div>

        <div className="hr" />

        <div className="mini">
          What’s happening:
          <br />
          PDF → Text extraction → Clause detection → Risk scoring → Citations →
          Final report.
        </div>
      </div>
    </div>
  );
}
