import React from 'react';

interface QualitySelectorProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const qualities = [
  { value: '128', label: '128 kbps', description: 'Standard' },
  { value: '192', label: '192 kbps', description: 'High' },
  { value: '320', label: '320 kbps', description: 'Best' },
];

export const QualitySelector: React.FC<QualitySelectorProps> = ({
  value,
  onChange,
  disabled = false,
}) => {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        Audio Quality
      </label>
      <div className="grid grid-cols-3 gap-2">
        {qualities.map((quality) => (
          <button
            key={quality.value}
            type="button"
            disabled={disabled}
            onClick={() => onChange(quality.value)}
            className={`
              relative p-3 rounded-xl border-2 transition-all duration-200
              ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary/50'}
              ${value === quality.value 
                ? 'border-primary bg-primary/5 text-primary' 
                : 'border-input bg-background text-foreground hover:bg-muted/50'
              }
            `}
          >
            <div className="text-sm font-semibold">{quality.label}</div>
            <div className={`text-xs ${value === quality.value ? 'text-primary/70' : 'text-muted-foreground'}`}>
              {quality.description}
            </div>
            {value === quality.value && (
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-pulse-soft" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
