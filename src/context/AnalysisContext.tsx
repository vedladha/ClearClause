import React, { createContext, useContext, useState, useMemo } from 'react';
import type { Clause, PageText, Jurisdiction } from '@/lib/types';
import { applyPolicies } from '@/lib/policies';
import { calculateRiskScore } from '@/lib/riskScoring';

interface AnalysisContextType {
  file: File | null;
  setFile: (f: File | null) => void;
  pages: PageText[];
  setPages: (p: PageText[]) => void;
  rawClauses: Clause[];
  setRawClauses: (c: Clause[]) => void;
  clauses: Clause[];
  riskScore: number;
  jurisdiction: Jurisdiction;
  setJurisdiction: (j: Jurisdiction) => void;
  reset: () => void;
}

const AnalysisContext = createContext<AnalysisContextType | null>(null);

export function AnalysisProvider({ children }: { children: React.ReactNode }) {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PageText[]>([]);
  const [rawClauses, setRawClauses] = useState<Clause[]>([]);
  const [jurisdiction, setJurisdiction] = useState<Jurisdiction>('us');

  const clauses = useMemo(() => applyPolicies(rawClauses, jurisdiction), [rawClauses, jurisdiction]);
  const riskScore = useMemo(() => calculateRiskScore(clauses), [clauses]);

  const reset = () => {
    setFile(null);
    setPages([]);
    setRawClauses([]);
  };

  return (
    <AnalysisContext.Provider
      value={{ file, setFile, pages, setPages, rawClauses, setRawClauses, clauses, riskScore, jurisdiction, setJurisdiction, reset }}
    >
      {children}
    </AnalysisContext.Provider>
  );
}

export function useAnalysis() {
  const ctx = useContext(AnalysisContext);
  if (!ctx) throw new Error('useAnalysis must be used within AnalysisProvider');
  return ctx;
}
