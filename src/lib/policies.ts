import type { Clause, Jurisdiction } from './types';

interface PolicyRule {
  clauseTitle: string;
  severityOverride?: 'HIGH' | 'MEDIUM' | 'LOW';
  additionalNote: string;
  statute?: string;
}

const wisconsinPolicies: PolicyRule[] = [
  {
    clauseTitle: 'Security Deposit',
    severityOverride: 'HIGH',
    additionalNote: 'Under Wisconsin law (ATCP 134.06), landlords must return security deposits within 21 days. The deposit cannot exceed one month\'s rent.',
    statute: 'WI ATCP 134.06',
  },
  {
    clauseTitle: 'Late Fees',
    additionalNote: 'Wisconsin does not cap late fees, but they must be "reasonable" and specified in the lease.',
    statute: 'WI Stat. § 704',
  },
  {
    clauseTitle: 'Termination',
    additionalNote: 'Wisconsin requires 28 days notice for month-to-month tenancies.',
    statute: 'WI Stat. § 704.19',
  },
  {
    clauseTitle: 'Non-Compete',
    severityOverride: 'HIGH',
    additionalNote: 'Wisconsin enforces non-competes but requires they be reasonable in scope, duration, and geography.',
    statute: 'WI Stat. § 103.465',
  },
  {
    clauseTitle: 'Automatic Renewal',
    severityOverride: 'HIGH',
    additionalNote: 'Wisconsin requires clear disclosure of automatic renewal terms in consumer contracts.',
    statute: 'WI Stat. § 134.49',
  },
];

const usGeneralPolicies: PolicyRule[] = [
  {
    clauseTitle: 'Arbitration',
    additionalNote: 'The Federal Arbitration Act generally enforces arbitration clauses, but some states have additional consumer protections.',
    statute: '9 U.S.C. § 1-16',
  },
  {
    clauseTitle: 'Non-Compete',
    additionalNote: 'FTC has proposed rules to limit non-compete agreements. Enforceability varies widely by state.',
  },
  {
    clauseTitle: 'Liability Limitation',
    additionalNote: 'Under the UCC, limitation of liability clauses are generally enforceable if not unconscionable.',
  },
];

export function applyPolicies(clauses: Clause[], jurisdiction: Jurisdiction): Clause[] {
  const policies = jurisdiction === 'wi' ? wisconsinPolicies : usGeneralPolicies;

  return clauses.map((clause) => {
    const policy = policies.find((p) => p.clauseTitle === clause.clauseTitle);
    if (!policy) return clause;

    return {
      ...clause,
      severity: policy.severityOverride || clause.severity,
      explanation: `${clause.explanation}\n\n📜 ${policy.statute ? `${policy.statute}: ` : ''}${policy.additionalNote}`,
    };
  });
}
