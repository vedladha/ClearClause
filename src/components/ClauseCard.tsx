import { useState } from 'react';
import { ChevronDown, ChevronUp, FileText } from 'lucide-react';
import type { Clause } from '@/lib/types';

const severityStyles: Record<string, string> = {
  HIGH: 'bg-[hsl(var(--risk-high))] text-white',
  MEDIUM: 'bg-[hsl(var(--risk-medium))] text-white',
  LOW: 'bg-[hsl(var(--risk-low))] text-white',
};

interface ClauseCardProps {
  clause: Clause;
  onJumpToPage: (page: number) => void;
}

const ClauseCard = ({ clause, onJumpToPage }: ClauseCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow animate-fade-in-up">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-bold text-foreground">{clause.clauseTitle}</h3>
            <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${severityStyles[clause.severity]}`}>
              {clause.severity}
            </span>
          </div>
          <p className="text-sm text-muted-foreground whitespace-pre-line">{clause.explanation}</p>
        </div>
        <button
          onClick={() => setExpanded(!expanded)}
          className="text-muted-foreground hover:text-foreground p-1 mt-1 shrink-0"
        >
          {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>
      </div>

      {expanded && (
        <div className="mt-4 space-y-3 border-t border-border pt-4 text-sm">
          <div>
            <span className="font-semibold text-foreground">💡 Why this matters:</span>
            <p className="text-muted-foreground mt-1">{clause.whyMatters}</p>
          </div>
          <div>
            <span className="font-semibold text-foreground">❓ What to ask:</span>
            <p className="text-muted-foreground mt-1">{clause.whatToAsk}</p>
          </div>
          <div className="bg-muted rounded-lg p-3">
            <span className="font-semibold text-foreground text-xs block mb-1">Cited Text (Page {clause.pageNumber}):</span>
            <p className="text-xs text-muted-foreground italic">{clause.textSnippet}</p>
          </div>
          <button
            onClick={() => onJumpToPage(clause.pageNumber)}
            className="flex items-center gap-1.5 text-accent-foreground hover:underline text-xs font-semibold"
          >
            <FileText className="w-3.5 h-3.5" />
            Jump to page {clause.pageNumber}
          </button>
        </div>
      )}
    </div>
  );
};

export default ClauseCard;
