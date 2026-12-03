import { cn } from "@/lib/utils";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

interface SectionProps extends Omit<React.ComponentProps<"section">, "title"> {
  title?: string;
  description?: string;
  /** Alternate background: white (default) or the neutral off-white. */
  tone?: "default" | "subtle";
  containerClassName?: string;
}

export function Section({
  id,
  title,
  description,
  tone = "default",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  const headingId = title && id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t py-16 md:py-24", tone === "subtle" ? "bg-subtle" : "bg-background", className)}
      {...props}
    >
      <Container className={containerClassName}>
        {title ? (
          <SectionHeading id={headingId} title={title} description={description} className="mb-10 md:mb-12" />
        ) : null}
        {children}
      </Container>
    </section>
  );
}
