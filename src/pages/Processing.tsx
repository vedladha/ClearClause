import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '@/context/AnalysisContext';
import { extractText } from '@/lib/pdfUtils';
import { detectClauses } from '@/lib/clauseDetection';
import ProcessingSteps from '@/components/ProcessingSteps';
import type { ProcessingStep } from '@/components/ProcessingSteps';
import Navbar from '@/components/Navbar';

const stepLabels = [
  'Extracting text...',
  'Detecting clauses...',
  'Applying policy rules...',
  'Calculating risk score...',
  'Generating summary...',
];

const Processing = () => {
  const { file, setPages, setRawClauses } = useAnalysis();
  const navigate = useNavigate();
  const [steps, setSteps] = useState<ProcessingStep[]>(
    stepLabels.map((label, i) => ({ label, status: i === 0 ? 'active' : 'pending' }))
  );

  const setStepComplete = useCallback((index: number) => {
    setSteps((prev) =>
      prev.map((s, i) => {
        if (i === index) return { ...s, status: 'complete' as const };
        if (i === index + 1) return { ...s, status: 'active' as const };
        return s;
      })
    );
  }, []);

  useEffect(() => {
    if (!file) {
      navigate('/');
      return;
    }

    let cancelled = false;

    const run = async () => {
      try {
        // Step 1: Extract text
        const pages = await extractText(file);
        if (cancelled) return;
        setPages(pages);
        setStepComplete(0);

        await delay(400);

        // Step 2: Detect clauses
        const clauses = detectClauses(pages);
        if (cancelled) return;
        setRawClauses(clauses);
        setStepComplete(1);

        await delay(400);

        // Step 3: Policy rules (applied reactively in context)
        setStepComplete(2);
        await delay(400);

        // Step 4: Risk score (calculated reactively in context)
        setStepComplete(3);
        await delay(400);

        // Step 5: Done
        setStepComplete(4);
        await delay(600);

        if (!cancelled) navigate('/results');
      } catch (err) {
        console.error('Processing error:', err);
        alert('Error processing document. Please try again.');
        navigate('/');
      }
    };

    run();
    return () => { cancelled = true; };
  }, [file, navigate, setPages, setRawClauses, setStepComplete]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-lg text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full border-4 border-primary border-t-transparent animate-spin-slow" />
          <h1 className="text-2xl font-extrabold text-foreground mb-2">Analyzing your contract</h1>
          <p className="text-muted-foreground mb-10">
            {file?.name || 'document'}
          </p>
          <ProcessingSteps steps={steps} />
        </div>
      </div>
    </div>
  );
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default Processing;
