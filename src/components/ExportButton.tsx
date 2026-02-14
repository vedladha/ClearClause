import jsPDF from 'jspdf';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import type { Clause, Jurisdiction } from '@/lib/types';
import { getRiskLevel } from '@/lib/riskScoring';

interface ExportButtonProps {
  score: number;
  clauses: Clause[];
  jurisdiction: Jurisdiction;
}

const ExportButton = ({ score, clauses, jurisdiction }: ExportButtonProps) => {
  const handleExport = () => {
    const doc = new jsPDF();
    const level = getRiskLevel(score);
    const now = new Date().toLocaleString();

    doc.setFontSize(22);
    doc.text('ClearClause Analysis Report', 20, 25);

    doc.setFontSize(10);
    doc.setTextColor(120);
    doc.text(`Generated: ${now}`, 20, 33);
    doc.text(`Jurisdiction: ${jurisdiction === 'wi' ? 'Wisconsin' : 'US General'}`, 20, 39);

    doc.setFontSize(16);
    doc.setTextColor(0);
    doc.text(`Overall Risk Score: ${score}/100 (${level})`, 20, 55);

    doc.setDrawColor(200);
    doc.line(20, 60, 190, 60);

    let y = 70;

    clauses.forEach((clause, i) => {
      if (y > 260) {
        doc.addPage();
        y = 20;
      }

      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(`${i + 1}. ${clause.clauseTitle} [${clause.severity}]`, 20, y);
      y += 7;

      doc.setFontSize(9);
      doc.setTextColor(80);
      const lines = doc.splitTextToSize(clause.explanation.replace(/\n/g, ' '), 170);
      doc.text(lines, 20, y);
      y += lines.length * 4.5 + 3;

      doc.setTextColor(100);
      doc.text(`Page ${clause.pageNumber}`, 20, y);
      y += 10;
    });

    doc.save('clearclause-report.pdf');
  };

  return (
    <Button variant="outline" size="sm" onClick={handleExport} className="gap-2">
      <Download className="w-4 h-4" />
      Export Report
    </Button>
  );
};

export default ExportButton;
