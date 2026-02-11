// src/pages/ResultsPage.jsx
import { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import result from "../mock/result.json";
import { evaluateCompliance } from "../policy/evaluateCompliance.js";

function RiskPill({ level }) {
  const isHigh = level === "HIGH";
  const isMed = level === "MEDIUM";

  const bg = isHigh
    ? "var(--danger-bg)"
    : isMed
    ? "var(--warn-bg)"
    : "var(--ok-bg)";
  const fg = isHigh ? "var(--danger)" : isMed ? "var(--warn)" : "var(--ok)";

  return (
    <span
      className="pill"
      style={{
        background: bg,
        color: fg,
        borderColor: "rgba(255,255,255,0.12)",
      }}
    >
      <span className="pillDot" style={{ background: fg }} />
      {level}
    </span>
  );
}

function StatusPill({ status }) {
  const level =
    status === "FAIL" ? "HIGH" : status === "UNKNOWN" ? "MEDIUM" : "LOW";
  return <RiskPill level={level} />;
}

export default function ResultsPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [filter, setFilter] = useState("ALL"); // ALL | HIGH | MEDIUM | LOW
  const [openClauseId, setOpenClauseId] = useState(
    result.clauses?.[0]?.id ?? null
  );

  // Baseline toggle
  const [jurisdiction, setJurisdiction] = useState("wi"); // "wi" | "us_general"
  const [contractType, setContractType] = useState("lease"); // MVP: hardcode

  const clauses = useMemo(() => {
    if (!result.clauses) return [];
    if (filter === "ALL") return result.clauses;
    return result.clauses.filter((c) => c.severity === filter);
  }, [filter]);

  const selected = clauses.find((c) => c.id === openClauseId) ?? clauses[0];

  const compliance = useMemo(() => {
    if (!selected) return [];
    return evaluateCompliance({
      clause: selected,
      jurisdiction,
      contractType,
    });
  }, [selected, jurisdiction, contractType]);

  function onCitationClick(cit) {
    alert(`Citation clicked → jump to page ${cit.page} (PDF viewer next)`);
  }

  return (
    <div className="container">
      {/* Top Bar */}
      <div className="topbar">
        <div className="brand">
          <div className="logoDot" />
          <div>
            <h1 className="h1">ClearClause</h1>
            <p className="sub">
              Results for <b>{result.document?.name}</b> • Job{" "}
              <code style={{ color: "rgba(255,255,255,0.78)" }}>{jobId}</code>
            </p>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn" onClick={() => navigate("/")}>
            Upload another
          </button>
          <button
            className="btn btnPrimary"
            onClick={() => alert("Export coming next")}
          >
            Export
          </button>
        </div>
      </div>

      <div className="grid2">
        {/* LEFT: Summary + Risk + Clauses */}
        <div style={{ display: "grid", gap: 16 }}>
          {/* Summary */}
          <div className="card cardPad">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div>
                <div className="h2">Plain-English Summary</div>
                <div className="h3">Quick overview + key points</div>
              </div>
              <RiskPill level={result.risk?.level ?? "LOW"} />
            </div>

            <p
              className="p"
              style={{ marginTop: 12, color: "rgba(255,255,255,0.80)" }}
            >
              {result.summary?.plain_english}
            </p>

            <div className="hr" />

            <div style={{ fontWeight: 900, marginBottom: 10 }}>Key points</div>
            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.6,
              }}
            >
              {(result.summary?.key_points ?? []).map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          {/* Risk */}
          <div className="card cardPad">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div>
                <div className="h2">Overall Risk</div>
                <div className="h3">Score + reasons</div>
              </div>
              <div style={{ fontWeight: 900, fontSize: 14 }}>
                {result.risk?.score ?? 0}
                <span style={{ color: "var(--muted)" }}>/100</span>
              </div>
            </div>

            <div className="hr" />

            <ul
              style={{
                margin: 0,
                paddingLeft: 18,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.6,
              }}
            >
              {(result.risk?.reasons ?? []).map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {/* Clauses */}
          <div className="card cardPad">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div>
                <div className="h2">Clauses</div>
                <div className="h3">Click to view details + citations</div>
              </div>

              <div className="chips">
                {["ALL", "HIGH", "MEDIUM", "LOW"].map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`chipBtn ${filter === f ? "chipBtnOn" : ""}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 12 }} className="list">
              {clauses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setOpenClauseId(c.id)}
                  className={`listItem ${
                    openClauseId === c.id ? "listItemActive" : ""
                  }`}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <div
                        style={{ fontWeight: 950, letterSpacing: "-0.01em" }}
                      >
                        {c.title}
                      </div>
                      <div className="mini">{c.type}</div>
                    </div>
                    <RiskPill level={c.severity} />
                  </div>

                  <div className="quote" style={{ marginTop: 10 }}>
                    {c.excerpt?.slice(0, 140)}
                    {c.excerpt?.length > 140 ? "…" : ""}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="mini">
            Mock mode • processing: {result.metadata?.processing_seconds ?? 0}s
          </div>
        </div>

        {/* RIGHT: Selected clause + Viewer */}
        <div style={{ display: "grid", gap: 16 }}>
          <div className="card cardPad">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
                alignItems: "center",
              }}
            >
              <div>
                <div className="h2">Selected clause</div>
                <div className="h3">{selected?.type}</div>
              </div>
              {selected?.severity && <RiskPill level={selected.severity} />}
            </div>

            {!selected ? (
              <p className="p">Pick a clause to see details.</p>
            ) : (
              <>
                <div className="hr" />

                <div style={{ fontWeight: 950, marginBottom: 8 }}>
                  {selected.title}
                </div>

                <div className="mini" style={{ marginBottom: 6 }}>
                  What it says
                </div>
                <div className="quote">{selected.excerpt}</div>

                <div style={{ height: 12 }} />

                <div className="mini" style={{ marginBottom: 6 }}>
                  Why it matters
                </div>
                <div className="quote">{selected.explanation}</div>

                <div style={{ height: 12 }} />

                <div className="mini" style={{ marginBottom: 6 }}>
                  Suggested negotiation edit
                </div>
                <div className="quote">{selected.suggested_edit}</div>

                <div style={{ height: 12 }} />

                <div className="mini" style={{ marginBottom: 8 }}>
                  Citations
                </div>
                <div className="chips">
                  {(selected.citations ?? []).map((cit, i) => (
                    <button
                      key={i}
                      className="chipBtn"
                      onClick={() => onCitationClick(cit)}
                      title={cit.location_hint || ""}
                    >
                      Page {cit.page} • “{cit.quote}”
                    </button>
                  ))}
                </div>

                {/* ✅ Legal baseline check */}
                <div style={{ height: 14 }} />
                <div className="mini" style={{ marginBottom: 8 }}>
                  Legal baseline check
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 10,
                    flexWrap: "wrap",
                    marginBottom: 10,
                  }}
                >
                  <div className="chips">
                    <button
                      className={`chipBtn ${
                        jurisdiction === "us_general" ? "chipBtnOn" : ""
                      }`}
                      onClick={() => setJurisdiction("us_general")}
                    >
                      US
                    </button>
                    <button
                      className={`chipBtn ${
                        jurisdiction === "wi" ? "chipBtnOn" : ""
                      }`}
                      onClick={() => setJurisdiction("wi")}
                    >
                      WI
                    </button>
                  </div>

                  <div className="chips">
                    {/* MVP: only lease supported for now */}
                    <button
                      className={`chipBtn ${
                        contractType === "lease" ? "chipBtnOn" : ""
                      }`}
                      onClick={() => setContractType("lease")}
                      title="MVP: baseline rules currently written for lease"
                    >
                      Lease
                    </button>
                  </div>
                </div>

                {compliance.length === 0 ? (
                  <div className="quote">
                    No baseline rules matched this clause. (Tip: add
                    <code style={{ marginLeft: 6 }}>topic</code> like{" "}
                    <code>security_deposit</code>, <code>auto_renewal</code>,{" "}
                    <code>late_fees</code> in your mock clause.)
                  </div>
                ) : (
                  <div className="list">
                    {compliance.map((f) => (
                      <div
                        key={f.rule_id}
                        className="listItem"
                        style={{ cursor: "default" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            gap: 12,
                            alignItems: "center",
                          }}
                        >
                          <div style={{ fontWeight: 950 }}>{f.rule_id}</div>
                          <StatusPill
                            status={f.status}
                            risk={f.compliance_risk}
                          />
                        </div>

                        <div className="mini" style={{ marginTop: 6 }}>
                          {f.reason}
                        </div>

                        {(f.citations ?? []).length > 0 && (
                          <div className="chips" style={{ marginTop: 10 }}>
                            {f.citations.map((c, i) => (
                              <a
                                key={i}
                                className="chipBtn"
                                href={c.url}
                                target="_blank"
                                rel="noreferrer"
                                title={c.title}
                              >
                                Source
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div
            className="card cardPad"
            style={{
              borderStyle: "dashed",
              borderColor: "rgba(255,255,255,0.18)",
            }}
          >
            <div className="h2">PDF Viewer (next)</div>
            <p className="p">
              We’ll embed a PDF viewer here and make citation clicks jump to the
              right page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
