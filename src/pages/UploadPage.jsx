import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UploadPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  function onPickFile(e) {
    const f = e.target.files?.[0];
    setError("");
    if (!f) return;

    if (f.type !== "application/pdf") {
      setFile(null);
      setError("Please upload a PDF file.");
      return;
    }
    setFile(f);
  }

  function onAnalyze() {
    const jobId = "mock_job_123";
    navigate(`/processing/${jobId}`);
  }

  return (
    <div className="container">
      <div className="topbar">
        <div className="brand">
          <div className="logoDot" />
          <div>
            <h1 className="h1">ClearClause</h1>
            <p className="sub">
              Upload a contract PDF to get a plain-English summary, risk score,
              and clause-level citations.
            </p>
          </div>
        </div>
      </div>

      <div className="card cardPad">
        <div style={{ marginBottom: 18 }}>
          <div className="h2">Upload PDF</div>
          <div className="mini">
            We’ll analyze and generate a report with citations.
          </div>
        </div>

        <div
          style={{
            border: "1px dashed var(--border)",
            padding: 28,
            borderRadius: 14,
            textAlign: "center",
            background: "rgba(255,255,255,0.03)",
          }}
        >
          <input
            type="file"
            accept="application/pdf"
            onChange={onPickFile}
            style={{ marginBottom: 14 }}
          />

          <div className="mini">{file ? file.name : "No file selected"}</div>

          {error && (
            <div
              style={{ marginTop: 10, color: "var(--danger)", fontWeight: 700 }}
            >
              {error}
            </div>
          )}
        </div>

        <div style={{ marginTop: 20, textAlign: "right" }}>
          <button
            className={`btn btnPrimary ${!file ? "btnDisabled" : ""}`}
            onClick={onAnalyze}
            disabled={!file}
          >
            Analyze
          </button>
        </div>
      </div>

      <div style={{ marginTop: 14 }} className="mini">
        Tip: For demo, use any short PDF contract. Tomorrow we’ll replace mock
        flow with real API calls.
      </div>
    </div>
  );
}
