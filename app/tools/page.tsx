import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { calculatorCategories, calculators } from "@/config/calculators";
import { buildMetadata } from "@/lib/seo";

const path = "/tools";
const description = "Every calculator on the site, from pizza planning to countdowns, time conversions and date maths.";

export const metadata: Metadata = buildMetadata({ title: "All Calculators", description, path });

export default function ToolsPage() {
  return (
    <>
      <PageHeader title="All Calculators" description={description} trail={[{ name: "Tools", href: path }]} />
      <Container className="space-y-14 border-t py-12 md:py-16">
        {calculatorCategories.map((category) => {
          const items = calculators.filter((item) => item.category === category.id);
          const headingId = `category-${category.id}`;
          return (
            <section key={category.id} aria-labelledby={headingId}>
              <h2 id={headingId} className="text-2xl font-semibold">
                {category.title}
              </h2>
              <ul className="mt-4 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <li key={item.slug} className="border-t py-4">
                    <Link
                      href={item.href}
                      className="text-base font-medium text-primary underline-offset-4 hover:text-primary-hover hover:underline"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm leading-6 text-body">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Container>
    </>
  );
}
