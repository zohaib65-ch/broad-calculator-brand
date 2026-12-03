import { cn } from "@/lib/utils";

/** H2 + optional description, used by every content section. */
export function SectionHeading({
  id,
  title,
  description,
  className,
}: {
  id?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      <h2 id={id} className="text-3xl font-semibold text-balance md:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-3 text-lg leading-8 text-muted-foreground">{description}</p> : null}
    </div>
  );
}
