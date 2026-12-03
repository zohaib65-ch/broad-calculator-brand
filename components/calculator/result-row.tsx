import { cn } from "@/lib/utils";

/** One line of a result list: label left, number right. */
export function ResultRow({
  label,
  value,
  tone = "default",
}: {
  label: string;
  /** Result (number or formatted text), or null for the neutral (no result) state. */
  value: number | string | null;
  /** "success" shows the number in basil green (e.g. leftovers). */
  tone?: "default" | "success";
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-3">
      <dt className="text-sm text-body">{label}</dt>
      <dd className={cn("text-base font-semibold tabular-nums", tone === "success" ? "text-basil" : "text-foreground")}>
        {value ?? <span aria-label="Not available">–</span>}
      </dd>
    </div>
  );
}
