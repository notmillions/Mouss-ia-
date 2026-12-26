import { Copy, Crown } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

function shortModelName(model) {
  if (!model) return '';
  const parts = model.split('/');
  return parts[1] || model;
}

export default function FinalAnswerCard({ model, text }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? '');
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-xl border border-neutral-700 bg-neutral-950/60 p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900">
            <Crown className="h-4 w-4 text-neutral-200" />
          </div>
          <div>
            <div className="text-sm font-semibold text-neutral-50">Final verdict</div>
            <div className="text-xs text-neutral-400">Chairman: {shortModelName(model)}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:bg-neutral-900"
          aria-label="Copy final answer"
          title="Copy"
        >
          <Copy className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 markdown-content text-neutral-100">
        <ReactMarkdown>{text ?? ''}</ReactMarkdown>
      </div>
    </div>
  );
}
