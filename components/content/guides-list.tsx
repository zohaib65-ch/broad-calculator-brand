import Link from "next/link";
import type { GuideSummary } from "@/lib/guides";
import { formatDate } from "@/lib/utils";

/** List of published guides, or a one-line empty state when there are none. */
export function GuidesList({ guides }: { guides: readonly GuideSummary[] }) {
  if (guides.length === 0) {
    return (
      <p className="text-base text-body">
        Guides are on the way.{" "}
        <Link href="/pizza-calculator" className="text-primary underline underline-offset-4 hover:text-primary-hover">
          Open the pizza calculator
        </Link>
      </p>
    );
  }

  return (
    <ul className="grid gap-x-8 md:grid-cols-3">
      {guides.map((guide) => (
        <li key={guide.slug} className="border-t py-5">
          <article>
            <p className="text-sm text-muted-foreground">
              <time dateTime={guide.publishedAt}>{formatDate(guide.publishedAt)}</time> · {guide.author}
            </p>
            <h3 className="mt-2 text-lg font-semibold">{guide.title}</h3>
            <p className="mt-2 text-base leading-7 text-body">{guide.description}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
