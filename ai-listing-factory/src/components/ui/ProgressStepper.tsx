"use client";

import { PROGRESS_STEPS, type StepStatus } from "@/types";

// ── Props ─────────────────────────────────────────────

interface ProgressStepperProps {
  steps: Record<string, StepStatus>;
}

// ── Helpers ───────────────────────────────────────────

function stepStyle(status: StepStatus) {
  switch (status) {
    case "done":
      return {
        dot: "bg-emerald-500 border-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]",
        line: "bg-emerald-200",
        label: "text-emerald-700",
        emoji: "opacity-100",
      };
    case "active":
      return {
        dot: "border-zinc-900 bg-white shadow-[0_0_0_3px_rgba(9,9,11,0.08)] animate-pulse",
        line: "bg-zinc-200",
        label: "text-zinc-900 font-medium",
        emoji: "opacity-100 animate-bounce",
      };
    default: // waiting
      return {
        dot: "border-zinc-200 bg-white",
        line: "bg-zinc-100",
        label: "text-zinc-400",
        emoji: "opacity-30",
      };
  }
}

// ── Component ─────────────────────────────────────────

export default function ProgressStepper({ steps }: ProgressStepperProps) {
  return (
    <div className="rounded-3xl border border-zinc-200/80 bg-white p-6 shadow-sm sm:p-8">
      <div className="mb-5 flex items-center gap-2">
        <span className="text-lg">⚡</span>
        <div>
          <h2 className="text-base font-semibold text-zinc-950">
            AI is generating your listings
          </h2>
          <p className="text-sm text-zinc-500">
            This takes a few seconds — sit tight.
          </p>
        </div>
      </div>

      <ol className="relative ml-1 space-y-0 border-l-2 border-zinc-100 pl-6">
        {PROGRESS_STEPS.map((step, i) => {
          const status: StepStatus = steps[step.id] || "waiting";
          const style = stepStyle(status);
          const isLast = i === PROGRESS_STEPS.length - 1;

          return (
            <li
              key={step.id}
              className="relative pb-5 last:pb-0"
            >
              {/* Connecting line (except last) */}
              {!isLast && (
                <span
                  className={
                    "absolute left-[-1.65rem] top-6 h-full w-0.5 rounded-full transition-colors duration-500 " +
                    (status === "done" ? style.line : "bg-zinc-100")
                  }
                  aria-hidden
                />
              )}

              {/* Dot */}
              <span
                className={
                  "absolute left-[-1.85rem] mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-500 " +
                  style.dot
                }
                aria-hidden
              >
                {status === "done" && (
                  <svg
                    className="h-2.5 w-2.5 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={4}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </span>

              {/* Content */}
              <div className="flex items-center gap-2.5 transition-all duration-500">
                <span
                  className={
                    "text-sm transition-all duration-500 " + style.emoji
                  }
                  aria-hidden
                >
                  {step.emoji}
                </span>
                <span
                  className={
                    "text-sm transition-all duration-500 " + style.label
                  }
                >
                  {step.label}
                </span>
                {status === "active" && (
                  <span className="inline-flex gap-0.5 pt-0.5">
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-400 [animation-delay:0ms]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-400 [animation-delay:150ms]" />
                    <span className="h-1 w-1 animate-bounce rounded-full bg-zinc-400 [animation-delay:300ms]" />
                  </span>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
