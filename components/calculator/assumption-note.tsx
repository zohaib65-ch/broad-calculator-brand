import { cn } from "@/lib/utils";

/** Short, visible disclaimer about the assumptions a calculator makes. */
export function AssumptionNote({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("border-l-2 pl-3 text-sm leading-6 text-muted-foreground", className)}>{children}</p>;
}
