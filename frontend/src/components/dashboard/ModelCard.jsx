import { Copy, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../../lib/cn';

function shortModelName(model) {
  if (!model) return '';
  const parts = model.split('/');
  return parts[1] || model;
}

export default function ModelCard({ model, text, status }) {
  const isThinking = status === 'thinking';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? '');
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={cn(
        'rounded-xl border border-neutral-800 bg-neutral-950/40 p-4 shadow-sm',
        'transition-all'
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900">
            <Sparkles className="h-4 w-4 text-neutral-200" />
          </div>
          <div>
            <div className="text-sm font-medium text-neutral-100">{shortModelName(model)}</div>
            <div className="text-xs text-neutral-400">{model}</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isThinking ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-2 py-1 text-xs text-neutral-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-neutral-200" />
              thinking
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-2 py-1 text-xs text-neutral-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
              complete
            </span>
          )}

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:bg-neutral-900"
            aria-label="Copy response"
            title="Copy"
          >
            <Copy className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className={cn('mt-3', isThinking && 'opacity-60')}>
        {text ? (
          <div className="markdown-content">
            <ReactMarkdown>{text}</ReactMarkdown>
          </div>
        ) : (
          <div className="space-y-2">
            <div className="h-3 w-2/3 animate-pulse rounded bg-neutral-900" />
            <div className="h-3 w-full animate-pulse rounded bg-neutral-900" />
            <div className="h-3 w-5/6 animate-pulse rounded bg-neutral-900" />
          </div>
        )}
      </div>
    </div>
  );
}
