/**
 * Labor illusion: while a form is sending, show the real work being done,
 * one step at a time, instead of a bare "Sending…".
 */
export function SendSteps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol aria-live="polite" className="mt-6 space-y-2 text-[14px]">
      {steps.map((s, i) => {
        const state = i < current ? "done" : i === current ? "doing" : "todo";
        return (
          <li key={i} data-state={state} className="send-step flex items-center gap-3">
            <span aria-hidden="true" className="flex h-5 w-5 shrink-0 items-center justify-center">
              {state === "done" ? (
                <svg width="16" height="16" viewBox="0 0 16 16" className="text-navy">
                  <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
                </svg>
              ) : state === "doing" ? (
                <span className="spinner block h-4 w-4 rounded-full border-2 border-rule border-t-navy" />
              ) : (
                <span className="block h-1.5 w-1.5 rounded-full bg-grey" />
              )}
            </span>
            <span className={state === "doing" ? "font-semibold text-ink" : "text-grey"}>
              {s}
              {state === "done" && <span className="sr-only"> (done)</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** Exaggeration + peak-end rule: a tick that draws itself and pops, for the moment the form succeeds. */
export function SuccessTick() {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 52 52" className="success-tick text-navy">
      <circle cx="26" cy="26" r="24" fill="none" stroke="var(--yellow)" strokeWidth="3" />
      <path d="M15 27l7 7 15-15" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
