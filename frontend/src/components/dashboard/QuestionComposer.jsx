import { SendHorizonal } from 'lucide-react';

export default function QuestionComposer({ value, onChange, onSubmit, disabled }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value?.trim() || disabled) return;
    onSubmit(value);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4">
      <div className="rounded-xl border border-neutral-800 bg-neutral-950/60 p-3 shadow-sm">
        <div className="text-xs font-medium text-neutral-400">Question</div>
        <textarea
          id="question-composer"
          className="mt-2 w-full resize-none bg-transparent text-sm text-neutral-100 placeholder:text-neutral-600 focus:outline-none"
          placeholder="Ask the council a question…"
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
        />
        <div className="mt-3 flex items-center justify-between">
          <div className="text-xs text-neutral-500">Enter to send · Shift+Enter for newline</div>
          <button
            type="submit"
            disabled={disabled || !value?.trim()}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-neutral-50 px-3 py-2 text-sm font-medium text-neutral-900 hover:bg-white disabled:opacity-50"
          >
            <SendHorizonal className="h-4 w-4" />
            Run council
          </button>
        </div>
      </div>
    </form>
  );
}
