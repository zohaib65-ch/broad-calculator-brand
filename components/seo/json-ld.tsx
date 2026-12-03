import type { JsonLdNode } from "@/lib/seo";

/** Renders one or more schema.org nodes as a single JSON-LD @graph. */
export function JsonLd({ nodes }: { nodes: readonly JsonLdNode[] }) {
  const data = { "@context": "https://schema.org", "@graph": nodes };
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag (XSS hardening).
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
