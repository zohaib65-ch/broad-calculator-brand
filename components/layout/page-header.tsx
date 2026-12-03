import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbJsonLd, webPageJsonLd, type JsonLdNode } from "@/lib/seo";
import type { BreadcrumbEntry } from "@/types";
import { Breadcrumbs } from "./breadcrumbs";
import { Container } from "./container";

interface PageHeaderProps {
  /** Visible H1. */
  title: string;
  /** Intro paragraph below the H1. */
  description: string;
  /** Description used in structured data (defaults to `description`). */
  seoDescription?: string;
  /** Breadcrumb trail after Home. The last entry is the current page. */
  trail: readonly BreadcrumbEntry[];
  /** Extra JSON-LD nodes for this page (e.g. WebApplication). */
  structuredData?: readonly JsonLdNode[];
  children?: React.ReactNode;
}

/** Shared header for inner pages: breadcrumbs, H1, intro and WebPage/BreadcrumbList JSON-LD. */
export function PageHeader({
  title,
  description,
  seoDescription,
  trail,
  structuredData = [],
  children,
}: PageHeaderProps) {
  const path = trail[trail.length - 1]?.href ?? "/";
  return (
    <header>
      <JsonLd
        nodes={[
          webPageJsonLd({ name: title, description: seoDescription ?? description, path }),
          breadcrumbJsonLd(trail),
          ...structuredData,
        ]}
      />
      <Container className="pt-8 pb-12 md:pt-10 md:pb-16">
        <Breadcrumbs trail={trail} />
        <h1 className="mt-8 max-w-3xl text-4xl font-bold text-balance sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-body">{description}</p>
        {children}
      </Container>
    </header>
  );
}
