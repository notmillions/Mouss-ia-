import { useMemo } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '../../lib/cn';

const tabButton = cva(
  'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition border',
  {
    variants: {
      active: {
        true: 'bg-neutral-900 text-neutral-50 border-neutral-700',
        false: 'bg-transparent text-neutral-400 border-transparent hover:border-neutral-800 hover:bg-neutral-950/40',
      },
    },
    defaultVariants: {
      active: false,
    },
  }
);

const roundDefs = [
  { key: 'stage1', label: 'Round 1 — Proposals' },
  { key: 'stage2', label: 'Round 2 — Cross Examination' },
  { key: 'stage3', label: 'Round 3 — Final Verdict' },
];

export default function RoundTabs({ value, onChange, available }) {
  const availableSet = useMemo(() => new Set(available ?? roundDefs.map((r) => r.key)), [available]);

  return (
    <div className="flex flex-wrap items-center gap-2">
      {roundDefs.map((r) => {
        const isDisabled = !availableSet.has(r.key);
        const isActive = value === r.key;

        return (
          <button
            key={r.key}
            type="button"
            className={cn(tabButton({ active: isActive }), isDisabled && 'opacity-40 cursor-not-allowed')}
            onClick={() => !isDisabled && onChange(r.key)}
            disabled={isDisabled}
          >
            {r.label}
          </button>
        );
      })}
    </div>
  );
}
