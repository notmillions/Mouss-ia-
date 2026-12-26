import { cn } from '../../lib/cn';

export default function AppLayout({ sidebar, children }) {
  return (
    <div className="h-screen w-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto flex h-full w-full max-w-[1600px] gap-4 p-4">
        <aside
          className={cn(
            'hidden h-full w-[320px] shrink-0 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950/40',
            'md:block'
          )}
        >
          {sidebar}
        </aside>
        <main className="min-w-0 flex-1 overflow-hidden rounded-xl border border-neutral-800 bg-neutral-950/30">
          {children}
        </main>
      </div>
    </div>
  );
}
