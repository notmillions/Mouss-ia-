import { useMemo, useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import ThinkMeter from './dashboard/ThinkMeter';
import QuestionComposer from './dashboard/QuestionComposer';
import DebateBlock from './dashboard/DebateBlock';

export default function ChatInterface({
  conversation,
  onSendMessage,
  isLoading,
}) {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation]);

  const handleSubmit = (content) => {
    if (!content?.trim() || isLoading) return;
    onSendMessage(content);
    setInput('');
  };

  const currentStage = useMemo(() => {
    const lastAssistant = conversation?.messages?.findLast?.((m) => m.role === 'assistant');
    if (!lastAssistant) return 'drafting';
    if (lastAssistant.loading?.stage3) return 'stage3';
    if (lastAssistant.loading?.stage2) return 'stage2';
    if (lastAssistant.loading?.stage1) return 'stage1';
    if (lastAssistant.stage3) return 'stage3';
    if (lastAssistant.stage2) return 'stage2';
    if (lastAssistant.stage1) return 'stage1';
    return 'drafting';
  }, [conversation]);

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-neutral-800">
        <ThinkMeter stage={currentStage} />
        <QuestionComposer value={input} onChange={setInput} onSubmit={handleSubmit} disabled={isLoading} />
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        {!conversation ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-neutral-800 bg-neutral-950/40 p-8">
            <div className="text-lg font-semibold text-neutral-50">Welcome</div>
            <div className="mt-2 text-sm text-neutral-400">
              Create a new conversation in the sidebar, then ask a question to run the 3-round debate.
            </div>
          </div>
        ) : conversation.messages.length === 0 ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-xl border border-neutral-800 bg-neutral-950/40 p-8">
            <div className="text-lg font-semibold text-neutral-50">Start a debate</div>
            <div className="mt-2 text-sm text-neutral-400">Ask a question to consult the council.</div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {conversation.messages.map((msg, index) => (
              <div key={index} className="rounded-xl border border-neutral-800 bg-neutral-950/20 p-5">
                {msg.role === 'user' ? (
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">You</div>
                    <div className="mt-3 markdown-content">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="text-xs font-medium uppercase tracking-wide text-neutral-500">LLM Council</div>
                    <DebateBlock assistantMessage={msg} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
