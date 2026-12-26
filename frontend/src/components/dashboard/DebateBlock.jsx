import { useMemo, useState } from 'react';
import RoundTabs from './RoundTabs';
import ModelCard from './ModelCard';
import CritiqueCard from './CritiqueCard';
import FinalAnswerCard from './FinalAnswerCard';

function extractReferences(text) {
  if (!text) return [];
  const matches = Array.from(text.matchAll(/Response\s+([A-Z])/g)).map((m) => `Response ${m[1]}`);
  return Array.from(new Set(matches));
}

export default function DebateBlock({ assistantMessage }) {
  const [round, setRound] = useState('stage1');

  const available = useMemo(() => {
    const a = [];
    if (assistantMessage?.stage1 || assistantMessage?.loading?.stage1) a.push('stage1');
    if (assistantMessage?.stage2 || assistantMessage?.loading?.stage2) a.push('stage2');
    if (assistantMessage?.stage3 || assistantMessage?.loading?.stage3) a.push('stage3');
    return a.length ? a : ['stage1', 'stage2', 'stage3'];
  }, [assistantMessage]);

  const stage1 = assistantMessage?.stage1;
  const stage2 = assistantMessage?.stage2;
  const stage3 = assistantMessage?.stage3;

  return (
    <div className="mt-3 rounded-xl border border-neutral-800 bg-neutral-950/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-sm font-medium text-neutral-100">Debate</div>
        <RoundTabs value={round} onChange={setRound} available={available} />
      </div>

      {round === 'stage1' && (
        <div className="mt-4 grid gap-3">
          {assistantMessage?.loading?.stage1 && !stage1 ? (
            <ModelCard model="Council" status="thinking" />
          ) : null}
          {(stage1 ?? []).map((r, idx) => (
            <ModelCard key={idx} model={r.model} text={r.response} status="complete" />
          ))}
        </div>
      )}

      {round === 'stage2' && (
        <div className="mt-4 grid gap-3">
          {assistantMessage?.loading?.stage2 && !stage2 ? (
            <CritiqueCard title="Models (anonymized)" text="Cross examination in progress…" />
          ) : null}
          {(stage2 ?? []).map((r, idx) => (
            <CritiqueCard
              key={idx}
              title={`Model ${String.fromCharCode(65 + idx)}`}
              text={r.ranking}
              references={extractReferences(r.ranking)}
            />
          ))}
        </div>
      )}

      {round === 'stage3' && (
        <div className="mt-4">
          {assistantMessage?.loading?.stage3 && !stage3 ? (
            <FinalAnswerCard model="Chairman" text="Synthesizing…" />
          ) : (
            <FinalAnswerCard model={stage3?.model} text={stage3?.response} />
          )}
        </div>
      )}
    </div>
  );
}
