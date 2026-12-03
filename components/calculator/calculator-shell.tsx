import { cn } from "@/lib/utils";

interface CalculatorShellProps {
  title: string;
  description?: string;
  /** Unique id prefix (used for heading and panel ids). */
  id: string;
  inputs: React.ReactNode;
  results: React.ReactNode;
  resultsRef?: React.Ref<HTMLDivElement>;
  ref?: React.Ref<HTMLDivElement>;
  className?: string;
}

/** Calculator card: inputs left, results right, separated by one border line; stacked on mobile. */
export function CalculatorShell({ title, description, id, inputs, results, resultsRef, ref, className }: CalculatorShellProps) {
  return (
    <div ref={ref} className={cn("rounded-lg border bg-background shadow-[0_1px_3px_rgba(28,25,23,0.06)]", className)}>
      <div className="grid lg:grid-cols-12">
        <div className="p-5 sm:p-8 lg:col-span-7 lg:border-r">
          <h3 id={`${id}-title`} className="text-xl font-semibold">
            {title}
          </h3>
          {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
          <div className="mt-8">{inputs}</div>
        </div>
        <div
          ref={resultsRef}
          id={`${id}-results`}
          className="scroll-mt-24 border-t p-5 sm:p-8 lg:sticky lg:top-20 lg:col-span-5 lg:self-start lg:border-t-0"
        >
          {results}
        </div>
      </div>
    </div>
  );
}
