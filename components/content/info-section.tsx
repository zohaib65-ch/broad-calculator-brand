import { cn, slugify } from "@/lib/utils";
import type { ContentBlock } from "@/types";

/**
 * Heading + prose block. Renders an H2 by default, or an H3 when nested under
 * a section heading. The heading gets an anchor id for the table of contents.
 */
export function InfoSection({
  block,
  level = 2,
  className,
  children,
}: {
  block: ContentBlock;
  level?: 2 | 3;
  className?: string;
  children?: React.ReactNode;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className={cn("prose-content", className)}>
      <Heading id={slugify(block.heading)} className={level === 2 ? "mt-0!" : "mt-0! text-2xl!"}>
        {block.heading}
      </Heading>
      {block.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {block.list ? (
        <ul>
          {block.list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      {children}
    </div>
  );
}
