import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/content/legal-document";
import { termsOfService } from "@/content/legal/terms";
import { buildMetadata } from "@/lib/seo";

const path = "/terms";

export const metadata: Metadata = buildMetadata({
  title: termsOfService.title,
  description: termsOfService.description,
  path,
});

export default function Page() {
  return <LegalDocumentPage document={termsOfService} path={path} />;
}
