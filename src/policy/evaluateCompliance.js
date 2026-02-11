import wi from "./policies.wi.json";
import usg from "./policies.us_general.json";

// --- tiny extractors (MVP) ---
function extractDepositReturnDays(text) {
  // catches “within 30 days”, “within thirty (30) days”, “30 days”
  const m =
    text.match(/within\s+(\d{1,3})\s*days/i) ||
    text.match(/\b(\d{1,3})\s*days\b/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return Number.isFinite(n) ? n : null;
}

function hasNoticeLanguage(text) {
  // crude but useful: looks for “notice”, “written notice”, “days notice”
  return /written notice|notice\s+of|days?\s+notice/i.test(text);
}

function mentionsLateFee(text) {
  return /late fee|late charge|late rent fee|penalt(y|ies)/i.test(text);
}

// --- main ---
export function evaluateCompliance({ clause, jurisdiction, contractType }) {
  const lib = jurisdiction === "wi" ? wi : usg;
  const findings = [];

  // Only check rules matching contractType
  const rules = lib.rules.filter(
    (r) =>
      r.contract_types.includes("any") ||
      r.contract_types.includes(contractType)
  );

  for (const rule of rules) {
    if (rule.topic !== clause.topic && rule.topic !== clause.type) continue;

    let status = "PASS";
    let reason = "No issues detected.";
    let extracted = {};

    for (const req of rule.requirements) {
      if (
        req.type === "numeric_max_days" &&
        req.field === "deposit_return_days"
      ) {
        const days = extractDepositReturnDays(
          clause.text || clause.excerpt || ""
        );
        extracted.deposit_return_days = days;

        if (days == null) {
          status = "UNKNOWN";
          reason = "Could not find a specific day-count in clause text.";
        } else if (days > req.max_days) {
          status = "FAIL";
          reason = `Clause indicates ${days} days; baseline expects ≤ ${req.max_days} days.`;
        }
      }

      if (req.type === "must_have_notice_clause") {
        const ok = hasNoticeLanguage(clause.text || clause.excerpt || "");
        extracted.has_notice_language = ok;
        if (!ok) {
          status = "FAIL";
          reason =
            "Clause appears to auto-renew without clear notice language.";
        }
      }

      if (req.type === "must_be_specified") {
        // This is only meaningful if clause is about late fees, otherwise skip.
        const hasLF = mentionsLateFee(clause.text || clause.excerpt || "");
        extracted.mentions_late_fee = hasLF;

        // If your pipeline detects a “late fees” clause, it should indeed mention it.
        if (!hasLF) {
          status = "UNKNOWN";
          reason =
            "This item applies when a late-fee is present; clause text may not include fee language.";
        }
      }
    }

    findings.push({
      rule_id: rule.id,
      topic: rule.topic,
      status,
      compliance_risk:
        status === "FAIL"
          ? rule.severity_if_violate
          : status === "UNKNOWN"
          ? "UNKNOWN"
          : "LOW",
      reason,
      extracted,
      citations: rule.citations || [],
    });
  }

  // If nothing matched, return empty (means: no baseline rule loaded for this clause type)
  return findings;
}
