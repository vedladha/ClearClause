import type { Clause } from './types';

const severityWeights: Record<string, number> = { HIGH: 3, MEDIUM: 2, LOW: 1 };

export function calculateRiskScore(clauses: Clause[]): number {
  if (clauses.length === 0) return 0;
  const total = clauses.reduce((sum, c) => sum + severityWeights[c.severity], 0);
  const max = clauses.length * 3;
  return Math.min(100, Math.max(0, Math.round((total / max) * 100)));
}

export function getRiskLevel(score: number): 'LOW' | 'MEDIUM' | 'HIGH' {
  if (score >= 66) return 'HIGH';
  if (score >= 33) return 'MEDIUM';
  return 'LOW';
}

export function getRiskColor(score: number): string {
  if (score >= 66) return 'hsl(0, 80%, 55%)';
  if (score >= 33) return 'hsl(40, 90%, 50%)';
  return 'hsl(140, 70%, 40%)';
}
