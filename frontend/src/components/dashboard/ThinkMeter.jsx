import { cn } from '../../lib/cn';

const steps = [
  { key: 'drafting', label: 'Drafting' },
  { key: 'stage1', label: 'Critiquing' },
  { key: 'stage3', label: 'Synthesizing' },
];

export default function ThinkMeter({ stage }) {
  const activeIndex = (() => {
    if (stage === 'stage3') return 2;
    if (stage === 'stage2' || stage === 'stage1') return 1;
    return 0;
  })();

  return (
    <div className="px-6 pt-5">
      <div className="flex items-center justify-between text-xs text-neutral-400">
        {steps.map((s, idx) => (
          <div key={s.key} className={cn('flex items-center gap-2', idx <= activeIndex && 'text-neutral-200')}>
            <span
              className={cn(
                'h-1.5 w-1.5 rounded-full bg-neutral-700',
                idx < activeIndex && 'bg-neutral-300',
                idx === activeIndex && 'bg-white'
              )}
            />
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-neutral-900">
        <div
          className="h-full rounded-full bg-neutral-200 transition-all"
          style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  );
}
