export interface Clause {
  clauseTitle: string;
  explanation: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  pageNumber: number;
  textSnippet: string;
  whyMatters: string;
  whatToAsk: string;
}

export interface PageText {
  text: string;
  pageNumber: number;
}

export type Jurisdiction = 'us' | 'wi';
