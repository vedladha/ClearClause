const { updateContract } = require("./db");

async function runWorker({ contractId }) {
  try {
    await updateContract(contractId, { status: "PROCESSING" });

    await new Promise((r) => setTimeout(r, 1500));

    const result = {
      summary: "Mock summary: This contract outlines key obligations, term, and liability limits.",
      riskScore: 72,
      clauses: [
        { type: "Arbitration", risk: "High", text: "Any dispute will be settled by arbitration..." },
        { type: "Auto-Renewal", risk: "Medium", text: "This agreement renews automatically unless..." },
      ],
      citations: [{ page: 3, snippet: "Any dispute will be settled by arbitration..." }],
    };

    await updateContract(contractId, { status: "DONE", result });
  } catch (e) {
    await updateContract(contractId, { status: "ERROR", error: String(e) });
  }
}

module.exports = { runWorker };