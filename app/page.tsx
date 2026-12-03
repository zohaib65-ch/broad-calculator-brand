import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/ads/ad-slot";
import { PizzaIllustration } from "@/components/brand/pizza-illustration";
import { PizzaCalculator } from "@/components/calculator/pizza-calculator";
import { PizzaSizeTable } from "@/components/calculator/pizza-size-table";
import { FaqSection } from "@/components/content/faq-section";
import { GuidesList } from "@/components/content/guides-list";
import { HowItWorks } from "@/components/content/how-it-works";
import { InfoSection } from "@/components/content/info-section";
import { ProTip } from "@/components/content/pro-tip";
import { TableOfContents } from "@/components/content/table-of-contents";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { JsonLd } from "@/components/seo/json-ld";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { homeFaqs } from "@/content/faqs";
import { pizzaPlanningGuide, pizzaProTips, pizzaSteps } from "@/lib/calculators/pizza/content";
import { getPublishedGuides } from "@/lib/guides";
import { buildMetadata, organizationJsonLd, webPageJsonLd, websiteJsonLd } from "@/lib/seo";

const pageTitle = "Pizza Party Calculator & Planning Guide";
const pageDescription =
  "Find out how many pizzas you need for your guests. Estimate slices, pizza sizes and servings for any party with our free pizza calculator and planning guide.";

export const metadata: Metadata = {
  ...buildMetadata({ title: pageTitle, description: pageDescription, path: "/" }),
  // The home page uses the full title without the "| Brand" template suffix.
  title: { absolute: `${siteConfig.name} – ${pageTitle}` },
};

const textLink = "text-primary underline underline-offset-4 hover:text-primary-hover";

export default async function HomePage() {
  const guides = await getPublishedGuides(3);

  return (
    <>
      <JsonLd
        nodes={[
          organizationJsonLd(),
          websiteJsonLd(),
          webPageJsonLd({ name: pageTitle, description: pageDescription, path: "/" }),
        ]}
      />

      {/* Hero */}
      <section aria-labelledby="hero-heading">
        <Container className="grid items-center gap-8 py-10 md:py-12 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
          <div>
            <h1 id="hero-heading" className="text-5xl font-bold text-balance md:text-[3.5rem] md:leading-[1.05]">
              Plan the Perfect Pizza Party
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-body">
              Find out how many pizzas you need for your guests with our easy-to-use pizza calculator. Estimate
              slices, pizza sizes, and servings in seconds.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button asChild size="lg">
                <Link href="#calculator">Calculate Pizzas</Link>
              </Button>
              <Link href="#planning-guide" className={`text-base ${textLink}`}>
                Read the pizza guide
              </Link>
            </div>
          </div>
          <PizzaIllustration className="mx-auto max-w-44 sm:max-w-56 lg:max-w-64" />
        </Container>
      </section>

      {/* Calculator */}
      <Section
        id="calculator"
        title="How many pizzas do you need?"
        description="Enter your guests and adjust the numbers."
        tone="subtle"
        className="pt-10 md:pt-12"
      >
        <PizzaCalculator />
        <p className="mt-6 text-base text-body">
          See the formula, party examples and tips on the{" "}
          <Link href="/pizza-calculator" className={textLink}>
            full pizza calculator page
          </Link>
          .
        </p>
      </Section>

      <HowItWorks steps={pizzaSteps} />

      <AdSlot slot={siteConfig.ads.slots.homeAfterHowItWorks} />

      {/* Planning guide */}
      <Section
        id="planning-guide"
        title="Pizza planning guide"
        description="Practical advice for ordering the right amount of pizza for any group."
        tone="subtle"
      >
        <div className="grid gap-10 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
          <TableOfContents headings={pizzaPlanningGuide.map((block) => block.heading)} />
          <div className="space-y-12">
            {pizzaPlanningGuide.map((block, index) => (
              <div key={block.heading} className="space-y-6">
                <InfoSection block={block} level={3}>
                  {/* The size reference table belongs with "How pizza size affects…". */}
                  {index === 1 ? <PizzaSizeTable /> : null}
                </InfoSection>
                {index === 0 ? <ProTip>{pizzaProTips[0]}</ProTip> : null}
                {index === pizzaPlanningGuide.length - 1 ? <ProTip>{pizzaProTips[1]}</ProTip> : null}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <AdSlot slot={siteConfig.ads.slots.homeAfterGuide} />

      <FaqSection faqs={homeFaqs} />

      {/* Latest guides */}
      <Section id="guides" title="Latest guides" tone="subtle">
        <GuidesList guides={guides} />
      </Section>
    </>
  );
}
