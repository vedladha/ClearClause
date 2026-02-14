import { Check, Loader2 } from 'lucide-react';

export type StepStatus = 'pending' | 'active' | 'complete';

export interface ProcessingStep {
  label: string;
  status: StepStatus;
}

interface ProcessingStepsProps {
  steps: ProcessingStep[];
}

const ProcessingSteps = ({ steps }: ProcessingStepsProps) => {
  return (
    <div className="space-y-4 w-full max-w-sm mx-auto">
      {steps.map((step, i) => (
        <div
          key={i}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            step.status === 'active'
              ? 'bg-accent border border-primary/30'
              : step.status === 'complete'
              ? 'bg-muted/50'
              : 'opacity-40'
          }`}
        >
          <div className="w-6 h-6 flex items-center justify-center shrink-0">
            {step.status === 'complete' ? (
              <Check className="w-5 h-5 text-[hsl(var(--risk-low))]" />
            ) : step.status === 'active' ? (
              <Loader2 className="w-5 h-5 text-accent-foreground animate-spin" />
            ) : (
              <div className="w-2 h-2 rounded-full bg-muted-foreground" />
            )}
          </div>
          <span
            className={`text-sm font-medium ${
              step.status === 'active' ? 'text-foreground' : step.status === 'complete' ? 'text-muted-foreground' : 'text-muted-foreground'
            }`}
          >
            {step.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default ProcessingSteps;
