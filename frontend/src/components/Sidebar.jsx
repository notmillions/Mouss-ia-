import { Play, Plus, Settings2, Sparkles } from 'lucide-react';
import { cn } from '../lib/cn';

export default function Sidebar({
  conversations,
  currentConversationId,
  onSelectConversation,
  onNewConversation,
  models,
}) {
  const focusComposer = () => {
    const el = document.getElementById('question-composer');
    if (el && typeof el.focus === 'function') el.focus();
  };

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-neutral-800 px-4 py-4">
        <div>
          <div className="text-sm font-semibold text-neutral-50">AI Debate Dashboard</div>
          <div className="mt-0.5 text-xs text-neutral-500">LLM Council</div>
        </div>

        <button
          type="button"
          onClick={onNewConversation}
          className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/60 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-900"
        >
          <Plus className="h-4 w-4" />
          New
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3">
        <div className="mb-4 grid gap-2">
          <button
            type="button"
            onClick={focusComposer}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/60 px-3 py-2 text-sm text-neutral-200 hover:bg-neutral-900"
          >
            <Play className="h-4 w-4" />
            Run council
          </button>
        </div>

        <div className="mb-4">
          <div className="px-2 text-xs font-medium uppercase tracking-wide text-neutral-500">Models</div>
          <div className="mt-2 grid gap-2">
            {(models?.length ? models : ['—']).map((m, idx) => (
              <div
                key={`${m}-${idx}`}
                className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-950/40 px-3 py-2"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900">
                  <Sparkles className="h-4 w-4 text-neutral-200" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm text-neutral-200">{m}</div>
                  <div className="text-xs text-neutral-500">council member</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <div className="px-2 text-xs font-medium uppercase tracking-wide text-neutral-500">History</div>
          <div className="mt-2 grid gap-1">
            {conversations.length === 0 ? (
              <div className="px-2 py-3 text-sm text-neutral-500">No conversations yet</div>
            ) : (
              conversations.map((conv) => (
                <button
                  key={conv.id}
                  type="button"
                  className={cn(
                    'w-full rounded-lg border px-3 py-2 text-left transition',
                    conv.id === currentConversationId
                      ? 'border-neutral-700 bg-neutral-900/50'
                      : 'border-transparent hover:border-neutral-800 hover:bg-neutral-950/40'
                  )}
                  onClick={() => onSelectConversation(conv.id)}
                >
                  <div className="truncate text-sm text-neutral-200">{conv.title || 'New Conversation'}</div>
                  <div className="mt-0.5 text-xs text-neutral-500">{conv.message_count} messages</div>
                </button>
              ))
            )}
          </div>
        </div>

        <div>
          <div className="px-2 text-xs font-medium uppercase tracking-wide text-neutral-500">Settings</div>
          <div className="mt-2 rounded-lg border border-neutral-800 bg-neutral-950/40 p-3">
            <div className="flex items-center gap-2 text-sm text-neutral-200">
              <Settings2 className="h-4 w-4" />
              Streaming enabled
            </div>
            <div className="mt-1 text-xs text-neutral-500">Backend: http://localhost:8001</div>
          </div>
        </div>
      </div>
    </div>
  );
}
