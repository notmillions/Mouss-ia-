import { Copy, MessageSquareQuote } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function CritiqueCard({ title, text, references }) {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text ?? '');
    } catch {
      // ignore
    }
  };

  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900">
            <MessageSquareQuote className="h-4 w-4 text-neutral-200" />
          </div>
          <div>
            <div className="text-sm font-medium text-neutral-100">{title}</div>
            {references?.length ? (
              <div className="mt-0.5 text-xs text-neutral-400">
                targets: {references.join(', ')}
              </div>
            ) : (
              <div className="mt-0.5 text-xs text-neutral-500">cross examination</div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950/60 text-neutral-300 hover:bg-neutral-900"
          aria-label="Copy critique"
          title="Copy"
        >
          <Copy className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3 markdown-content text-neutral-200">
        <ReactMarkdown>{text ?? ''}</ReactMarkdown>
      </div>
    </div>
  );
}
