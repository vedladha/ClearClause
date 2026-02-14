import type { Clause, PageText } from './types';

interface ClausePattern {
  title: string;
  patterns: RegExp[];
  defaultSeverity: 'HIGH' | 'MEDIUM' | 'LOW';
  explanation: string;
  whyMatters: string;
  whatToAsk: string;
}

const clausePatterns: ClausePattern[] = [
  {
    title: 'Security Deposit',
    patterns: [/security\s+deposit/i, /damage\s+deposit/i, /deposit\s+amount/i],
    defaultSeverity: 'MEDIUM',
    explanation: 'This clause defines how much you must pay as a security deposit and conditions for its return.',
    whyMatters: 'Security deposits can be significant. Understanding return conditions prevents disputes.',
    whatToAsk: 'What specific conditions must be met for full deposit return? What is the timeline?',
  },
  {
    title: 'Automatic Renewal',
    patterns: [/auto(matic)?\s*(renewal|renew)/i, /automatically\s+renew/i, /auto[\s-]?renew/i],
    defaultSeverity: 'HIGH',
    explanation: 'This clause automatically extends your contract unless you take action to cancel.',
    whyMatters: 'You may be locked into another term without realizing it if you miss the cancellation window.',
    whatToAsk: 'What is the notice period to prevent automatic renewal? How do I cancel?',
  },
  {
    title: 'Late Fees',
    patterns: [/late\s+(fee|charge|penalty)/i, /penalty\s+for\s+late/i],
    defaultSeverity: 'MEDIUM',
    explanation: 'This clause specifies penalties for late payments.',
    whyMatters: 'Late fees can accumulate quickly and may be excessive or unenforceable.',
    whatToAsk: 'Is there a grace period? What is the maximum late fee allowed by law?',
  },
  {
    title: 'Arbitration',
    patterns: [/arbitration/i, /binding\s+arbitration/i, /dispute\s+resolution/i],
    defaultSeverity: 'HIGH',
    explanation: 'This clause requires disputes to be resolved through arbitration rather than court.',
    whyMatters: 'Arbitration clauses can limit your legal rights and ability to join class actions.',
    whatToAsk: 'Is arbitration mandatory? Can I opt out? Who pays for arbitration?',
  },
  {
    title: 'Termination',
    patterns: [/terminat(ion|e)\s/i, /early\s+termination/i, /cancel(lation)?\s+(clause|fee|polic)/i],
    defaultSeverity: 'MEDIUM',
    explanation: 'This clause defines how either party can end the contract.',
    whyMatters: 'Understanding termination rights prevents being trapped in unfavorable agreements.',
    whatToAsk: 'What are the penalties for early termination? How much notice is required?',
  },
  {
    title: 'Liability Limitation',
    patterns: [/limit(ation)?\s+(of\s+)?liability/i, /(?:shall|will)\s+not\s+be\s+liable/i, /indemnif/i],
    defaultSeverity: 'HIGH',
    explanation: "This clause limits one party's financial responsibility for damages.",
    whyMatters: 'Liability limitations can prevent you from recovering full damages if something goes wrong.',
    whatToAsk: 'What types of damages are excluded? Is the liability cap reasonable?',
  },
  {
    title: 'Confidentiality',
    patterns: [/confidential(ity)?\s/i, /non[\s-]?disclosure/i],
    defaultSeverity: 'LOW',
    explanation: 'This clause restricts sharing of information between parties.',
    whyMatters: 'Overly broad confidentiality clauses can restrict your future business activities.',
    whatToAsk: 'What information is considered confidential? How long does the obligation last?',
  },
  {
    title: 'Non-Compete',
    patterns: [/non[\s-]?compete/i, /non[\s-]?competition/i, /restrictive\s+covenant/i],
    defaultSeverity: 'HIGH',
    explanation: 'This clause restricts your ability to work for competitors or start competing businesses.',
    whyMatters: 'Non-compete clauses can severely limit your career options after leaving.',
    whatToAsk: 'What is the geographic scope and duration? Is it enforceable in your state?',
  },
  {
    title: 'Force Majeure',
    patterns: [/force\s+majeure/i, /act\s+of\s+god/i],
    defaultSeverity: 'LOW',
    explanation: 'This clause addresses what happens when extraordinary events prevent contract fulfillment.',
    whyMatters: 'Understanding force majeure protections is important for risk management.',
    whatToAsk: "What events qualify? What are each party's obligations during such events?",
  },
  {
    title: 'Governing Law',
    patterns: [/governing\s+law/i, /governed\s+by\s+the\s+law/i],
    defaultSeverity: 'LOW',
    explanation: "This clause specifies which state or country's laws apply to the contract.",
    whyMatters: 'The governing law affects your legal rights and where disputes must be resolved.',
    whatToAsk: 'Is the governing jurisdiction convenient for you? How does it affect your rights?',
  },
];

export function detectClauses(pages: PageText[]): Clause[] {
  const clauses: Clause[] = [];
  const found = new Set<string>();

  for (const page of pages) {
    for (const pattern of clausePatterns) {
      if (found.has(pattern.title)) continue;

      for (const regex of pattern.patterns) {
        const match = page.text.match(regex);
        if (match) {
          const idx = match.index || 0;
          const start = Math.max(0, idx - 60);
          const end = Math.min(page.text.length, idx + match[0].length + 120);
          const snippet = page.text.substring(start, end).trim();

          clauses.push({
            clauseTitle: pattern.title,
            explanation: pattern.explanation,
            severity: pattern.defaultSeverity,
            pageNumber: page.pageNumber,
            textSnippet: `...${snippet}...`,
            whyMatters: pattern.whyMatters,
            whatToAsk: pattern.whatToAsk,
          });
          found.add(pattern.title);
          break;
        }
      }
    }
  }

  return clauses;
}
