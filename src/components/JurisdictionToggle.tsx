import type { Jurisdiction } from '@/lib/types';

interface JurisdictionToggleProps {
  value: Jurisdiction;
  onChange: (j: Jurisdiction) => void;
}

const JurisdictionToggle = ({ value, onChange }: JurisdictionToggleProps) => {
  return (
    <div className="inline-flex rounded-xl border border-border bg-card p-1">
      <button
        onClick={() => onChange('us')}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
          value === 'us' ? 'cta-gradient text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        🇺🇸 US General
      </button>
      <button
        onClick={() => onChange('wi')}
        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
          value === 'wi' ? 'cta-gradient text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        🧀 Wisconsin
      </button>
    </div>
  );
};

export default JurisdictionToggle;
