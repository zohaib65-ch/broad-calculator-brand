import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { formatDate } from "@/lib/utils";
import type { LegalDocument } from "@/types";
import { InfoSection } from "./info-section";
import { TableOfContents } from "./table-of-contents";

/** Renders a legal page from an editable content file in `content/legal/`. */
export function LegalDocumentPage({ document, path }: { document: LegalDocument; path: string }) {
  return (
    <>
      <PageHeader title={document.title} description={document.description} trail={[{ name: document.title, href: path }]}>
        <p className="mt-4 text-sm text-muted-foreground">
          Last updated <time dateTime={document.updatedAt}>{formatDate(document.updatedAt)}</time>
        </p>
      </PageHeader>
      <Container className="grid gap-10 border-t py-12 md:py-16 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
        <TableOfContents headings={document.sections.map((section) => section.heading)} />
        <div>
          {document.notice ? (
            <div role="note" className="mb-12 max-w-[42rem] border-l-2 pl-4">
              <p className="text-sm font-semibold text-foreground">Before you publish</p>
              <p className="mt-1 text-sm leading-6 text-body">{document.notice}</p>
            </div>
          ) : null}
          <div className="space-y-12">
            {document.sections.map((section) => (
              <InfoSection key={section.heading} block={section} />
            ))}
          </div>
        </div>
      </Container>
    </>
  );
}
