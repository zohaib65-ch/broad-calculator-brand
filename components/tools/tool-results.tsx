import { CircleAlert } from "lucide-react";
import { AssumptionNote } from "@/components/calculator/assumption-note";
import { ResultRow } from "@/components/calculator/result-row";
import { Button } from "@/components/ui/button";

export interface ResultLine {
  label: string;
  value: number | string | null;
  tone?: "default" | "success";
}

interface ToolResultsProps {
  /** Small label above the main result, e.g. "Result". */
  label: string;
  /** Main result (large), or null for the neutral state. */
  value: string | null;
  /** Text next to the main result, e.g. "days". */
  unit?: string;
  /** A sentence under the main result. */
  summary?: React.ReactNode;
  /** Error (shown with an icon) or prompt that replaces the summary. */
  message?: { tone: "error" | "info"; text: string };
  rows?: readonly ResultLine[];
  /** Formula lines shown under the result list. */
  formula?: readonly string[];
  note?: string;
  onReset: () => void;
  /** Extra controls (e.g. Start/Pause) placed before Reset. */
  actions?: React.ReactNode;
  /** Shown after the rows (e.g. a lap list). */
  children?: React.ReactNode;
  /**
   * Announce result changes to screen readers (default). Turn off for values
   * that tick continuously (timers); messages are then announced on their own.
   */
  live?: boolean;
}

/** Results panel shared by every tool: big value, summary, result list, formula, actions and note. */
export function ToolResults({
  label,
  value,
  unit,
  summary,
  message,
  rows,
  formula,
  note,
  onReset,
  actions,
  children,
  live = true,
}: ToolResultsProps) {
  return (
    <div>
      <h3 className="sr-only">Results</h3>
      <div aria-live={live ? "polite" : undefined}>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-heading text-5xl leading-none font-bold tracking-tight break-all text-foreground tabular-nums sm:text-6xl">
            {value ?? <span aria-label="Not available">–</span>}
          </span>
          {unit && value !== null ? <span className="text-lg font-medium text-foreground">{unit}</span> : null}
        </p>

        <div className="mt-5 text-base leading-7 text-body">
          {message ? (
            <p
              role={live ? undefined : "status"}
              className={message.tone === "error" ? "flex items-start gap-2 text-destructive" : undefined}
            >
              {message.tone === "error" ? <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" /> : null}
              {message.text}
            </p>
          ) : summary ? (
            <p>{summary}</p>
          ) : null}
        </div>

        {rows && rows.length > 0 ? (
          <dl className="mt-5 divide-y border-y">
            {rows.map((row) => (
              <ResultRow key={row.label} label={row.label} value={row.value} tone={row.tone} />
            ))}
          </dl>
        ) : null}
      </div>

      {children}

      {formula && formula.length > 0 ? (
        <div className="mt-6">
          <p className="text-sm font-semibold text-foreground">Formula</p>
          <ul className="mt-1 space-y-1 text-sm leading-6 text-body">
            {formula.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {actions}
        <Button type="button" variant="outline" onClick={onReset}>
          Reset
        </Button>
      </div>

      {note ? <AssumptionNote className="mt-8">{note}</AssumptionNote> : null}
    </div>
  );
}
