import { slugify } from "@/lib/utils";

/** Sticky "On this page" list of anchor links (desktop only). */
export function TableOfContents({ headings, label = "On this page" }: { headings: readonly string[]; label?: string }) {
  return (
    <nav aria-label={label} className="hidden lg:block">
      <div className="sticky top-24">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        <ol className="mt-4 space-y-1 border-l">
          {headings.map((heading) => (
            <li key={heading}>
              <a
                href={`#${slugify(heading)}`}
                className="-ml-px flex min-h-9 items-center border-l-2 border-transparent py-1.5 pl-4 text-sm leading-5 text-muted-foreground transition-colors outline-none hover:border-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
              >
                {heading}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}
