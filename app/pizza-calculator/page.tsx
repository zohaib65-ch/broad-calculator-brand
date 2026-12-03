import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ads/ad-slot";
import { PizzaCalculator } from "@/components/calculator/pizza-calculator";
import { PizzaSizeTable } from "@/components/calculator/pizza-size-table";
import { FaqSection } from "@/components/content/faq-section";
import { HowItWorks } from "@/components/content/how-it-works";
import { ProTip } from "@/components/content/pro-tip";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { siteConfig } from "@/config/site";
import {
  pizzaCalculatorFaqs,
  pizzaCalculatorMeta,
  pizzaExamples,
  pizzaFormula,
  pizzaProTips,
  pizzaSteps,
  pizzaUsageTips,
} from "@/lib/calculators/pizza/content";
import { buildMetadata, webApplicationJsonLd } from "@/lib/seo";

const path = "/pizza-calculator";

export const metadata: Metadata = buildMetadata({
  title: pizzaCalculatorMeta.metaTitle,
  description: pizzaCalculatorMeta.description,
  path,
});

export default function PizzaCalculatorPage() {
  return (
    <>
      <PageHeader
        title={pizzaCalculatorMeta.title}
        description={pizzaCalculatorMeta.intro}
        seoDescription={pizzaCalculatorMeta.description}
        trail={[{ name: "Pizza Calculator", href: path }]}
        structuredData={[
          webApplicationJsonLd({
            name: "Pizza Calculator",
            description: pizzaCalculatorMeta.description,
            path,
          }),
        ]}
      />

      <Section id="calculator" title="Calculate your pizza order" tone="subtle">
        <PizzaCalculator />
      </Section>

      <HowItWorks id="how-to-use" title="How to use the pizza calculator" steps={pizzaSteps} />

      <Section id="tips" title="Tips for accurate results" tone="subtle">
        <ul className="prose-content">
          {pizzaUsageTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <ProTip className="mt-8">{pizzaProTips[0]}</ProTip>
      </Section>

      <Section id="formula" title={pizzaFormula.heading} description={pizzaFormula.intro}>
        <ol className="max-w-[42rem] divide-y border-y">
          {pizzaFormula.lines.map((line, index) => (
            <li key={line} className="flex gap-4 py-3 text-base leading-7 text-foreground">
              <span className="w-4 shrink-0 text-muted-foreground tabular-nums">{index + 1}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-[42rem] text-base leading-7 text-body">{pizzaFormula.note}</p>
      </Section>

      <Section
        id="sizes"
        title="How many slices are in a pizza?"
        description="Slice counts depend on the size and on how each pizzeria cuts its pizzas. Use these typical values as a starting point and change the slices per pizza in the calculator if yours are different."
        tone="subtle"
      >
        <PizzaSizeTable />
      </Section>

      <AdSlot slot={siteConfig.ads.slots.calculatorPageContent} />

      <Section
        id="examples"
        title="Pizza party examples"
        description="Three common situations worked through with the same formula the calculator uses."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {pizzaExamples.map((example) => (
            <article key={example.title} className="rounded-lg border p-5">
              <h3 className="text-lg font-semibold">{example.title}</h3>
              <p className="mt-2 text-base leading-7 text-body">{example.scenario}</p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">{example.working}</p>
              <p className="mt-3 text-base leading-7 font-medium text-foreground">{example.result}</p>
            </article>
          ))}
        </div>
      </Section>

      <FaqSection id="faq" title="Pizza calculator FAQs" faqs={pizzaCalculatorFaqs} tone="subtle" />

      <Section id="more" title="More pizza planning help">
        <p className="prose-content">
          Read our <Link href="/#planning-guide">pizza planning guide</Link> for advice on pizza sizes, children and
          adults, and planning around other food. Browse the <Link href="/#guides">guides</Link> section for in-depth
          articles, or <Link href="/contact">contact us</Link> if you have a suggestion for the calculator.
        </p>
      </Section>
    </>
  );
}
