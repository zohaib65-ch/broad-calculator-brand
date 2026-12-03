import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/content/faq-section";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { getCalculator, getRelatedCalculators } from "@/config/calculators";
import { buildMetadata, webApplicationJsonLd } from "@/lib/seo";
import { getToolContent } from "@/lib/tools/content";

export function toolMetadata(slug: string): Metadata {
  const tool = getCalculator(slug);
  return buildMetadata({ title: tool.title, description: tool.description, path: tool.href });
}

/** Shared layout for every time & date tool page. The interactive tool is passed as children. */
export function ToolPage({ slug, children }: { slug: string; children: React.ReactNode }) {
  const tool = getCalculator(slug);
  const content = getToolContent(slug);
  const related = getRelatedCalculators(slug);
  const title = content.heading ?? tool.title;

  return (
    <>
      <PageHeader
        title={title}
        description={content.intro}
        seoDescription={tool.description}
        trail={[
          { name: "Tools", href: "/tools" },
          { name: tool.title, href: tool.href },
        ]}
        structuredData={[webApplicationJsonLd({ name: tool.title, description: tool.description, path: tool.href })]}
      />

      <Section id="tool" className="pt-10 md:pt-12" tone="subtle">
        <h2 className="sr-only">{tool.title}</h2>
        {children}
      </Section>

      <Section id="how-it-works" title="How it works">
        <ol className="max-w-[42rem] divide-y border-y">
          {content.how.map((line, index) => (
            <li key={line} className="flex gap-4 py-3 text-base leading-7 text-body">
              <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{index + 1}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="examples" title={content.examples.length > 1 ? "Examples" : "Example"} tone="subtle">
        <div className="grid gap-6 md:grid-cols-2">
          {content.examples.map((example) => (
            <article key={example.title} className="rounded-lg border bg-background p-5">
              <h3 className="text-lg font-semibold">{example.title}</h3>
              <p className="mt-2 text-base leading-7 text-body">{example.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <FaqSection id="faq" title={`${tool.title} FAQs`} faqs={content.faqs} />

      <Section id="related" title="Related tools" tone="subtle">
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {related.map((item) => (
            <li key={item.slug} className="border-t py-4">
              <Link href={item.href} className="text-base font-medium text-primary underline underline-offset-4 hover:text-primary-hover">
                {item.title}
              </Link>
              <p className="mt-1 text-sm leading-6 text-body">{item.description}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-base text-body">
          <Link href="/tools" className="text-primary underline underline-offset-4 hover:text-primary-hover">
            See all calculators
          </Link>
        </p>
      </Section>
    </>
  );
}
