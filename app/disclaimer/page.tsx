import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/content/legal-document";
import { disclaimer } from "@/content/legal/disclaimer";
import { buildMetadata } from "@/lib/seo";

const path = "/disclaimer";

export const metadata: Metadata = buildMetadata({
  title: disclaimer.title,
  description: disclaimer.description,
  path,
});

export default function Page() {
  return <LegalDocumentPage document={disclaimer} path={path} />;
}
