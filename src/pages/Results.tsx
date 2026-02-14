import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '@/context/AnalysisContext';
import Navbar from '@/components/Navbar';
import CircularRiskScore from '@/components/CircularRiskScore';
import ClauseCard from '@/components/ClauseCard';
import PDFViewer from '@/components/PDFViewer';
import JurisdictionToggle from '@/components/JurisdictionToggle';
import ExportButton from '@/components/ExportButton';

const Results = () => {
  const { file, clauses, riskScore, jurisdiction, setJurisdiction } = useAnalysis();
  const navigate = useNavigate();
  const [pdfPage, setPdfPage] = useState(1);
  const isPdf = file?.name.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    if (!file) navigate('/');
  }, [file, navigate]);

  if (!file) return null;

  const highCount = clauses.filter((c) => c.severity === 'HIGH').length;
  const medCount = clauses.filter((c) => c.severity === 'MEDIUM').length;
  const lowCount = clauses.filter((c) => c.severity === 'LOW').length;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        {/* Top bar */}
        <div className="border-b border-border bg-card px-6 py-3">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-4">
            <JurisdictionToggle value={jurisdiction} onChange={setJurisdiction} />
            <div className="flex items-center gap-3">
              <span className="text-sm text-muted-foreground hidden sm:inline">{file.name}</span>
              <ExportButton score={riskScore} clauses={clauses} jurisdiction={jurisdiction} />
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="container mx-auto px-6 py-8">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Left panel */}
            <div className="lg:col-span-3 space-y-8">
              {/* Score */}
              <div className="bg-card border border-border rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-8">
                <CircularRiskScore score={riskScore} />
                <div className="text-center sm:text-left">
                  <h2 className="text-xl font-extrabold text-foreground mb-3">Risk Overview</h2>
                  <div className="flex flex-wrap gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm">
                      <span className="w-3 h-3 rounded-full bg-[hsl(var(--risk-high))]" />
                      {highCount} High
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm">
                      <span className="w-3 h-3 rounded-full bg-[hsl(var(--risk-medium))]" />
                      {medCount} Medium
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm">
                      <span className="w-3 h-3 rounded-full bg-[hsl(var(--risk-low))]" />
                      {lowCount} Low
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3">
                    {clauses.length} clause{clauses.length !== 1 ? 's' : ''} detected ·{' '}
                    {jurisdiction === 'wi' ? 'Wisconsin' : 'US General'} policy
                  </p>
                </div>
              </div>

              {/* Clause cards */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-foreground">Detected Clauses</h3>
                {clauses.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No clauses detected in this document.</p>
                ) : (
                  clauses.map((clause, i) => (
                    <ClauseCard key={i} clause={clause} onJumpToPage={(p) => setPdfPage(p)} />
                  ))
                )}
              </div>
            </div>

            {/* Right panel - PDF viewer */}
            <div className="lg:col-span-2">
              <div className="sticky top-24">
                {isPdf ? (
                  <PDFViewer file={file} currentPage={pdfPage} onPageChange={setPdfPage} />
                ) : (
                  <div className="bg-muted rounded-xl border border-border p-8 text-center">
                    <p className="text-muted-foreground text-sm">
                      PDF viewer is available for PDF files only. This DOCX file was processed for text analysis.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Results;
