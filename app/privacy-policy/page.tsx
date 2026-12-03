import type { Metadata } from "next";
import { LegalDocumentPage } from "@/components/content/legal-document";
import { privacyPolicy } from "@/content/legal/privacy-policy";
import { buildMetadata } from "@/lib/seo";

const path = "/privacy-policy";

export const metadata: Metadata = buildMetadata({
  title: privacyPolicy.title,
  description: privacyPolicy.description,
  path,
});

export default function Page() {
  return <LegalDocumentPage document={privacyPolicy} path={path} />;
}
