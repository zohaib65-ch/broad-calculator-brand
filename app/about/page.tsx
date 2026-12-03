import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

const path = "/about";
const description = `${siteConfig.name} builds simple, accurate calculators that help you plan food for parties and groups.`;

export const metadata: Metadata = buildMetadata({ title: "About Us", description, path });

const values = [
  {
    title: "Accuracy",
    text: "We show the formula behind every result so you can check it yourself, and every default (slice counts, appetites) can be adjusted to match your pizzeria and your guests.",
  },
  {
    title: "Simplicity",
    text: "Clear inputs, instant results and plain-language summaries. The site is designed to work well on phones, with keyboards and with screen readers.",
  },
  {
    title: "Free to use",
    text: "No account and no sign-up. Calculators run in your browser and we do not store the numbers you enter.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" description={description} trail={[{ name: "About Us", href: path }]} />

      <Container className="space-y-16 border-t py-12 md:py-16">
        <div className="prose-content">
          <h2 className="mt-0!">What we do</h2>
          <p>
            {siteConfig.name} is a home for practical calculators about pizza and party planning. Our first tool, the{" "}
            <Link href="/pizza-calculator">pizza calculator</Link>, answers the question every host asks: how many
            pizzas do I need? It takes your guests, their appetites and the pizza size, and gives you a clear
            recommendation with the numbers behind it.
          </p>
        </div>

        <section aria-labelledby="values-heading">
          <h2 id="values-heading" className="text-2xl font-semibold">
            How we build our tools
          </h2>
          <ul className="mt-6 grid gap-8 md:grid-cols-3">
            {values.map((value) => (
              <li key={value.title} className="border-t pt-5">
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-base leading-7 text-body">{value.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="prose-content">
          <h2 className="mt-0!">What&apos;s next</h2>
          <p>
            We plan to add more food and party planning calculators and publish practical{" "}
            <Link href="/#guides">guides</Link>. Each new tool will follow the same principles: accurate, easy to use
            and honest about its assumptions.
          </p>
          <h2>Get in touch</h2>
          <p>
            Found a problem or have an idea for a calculator? <Link href="/contact">Send us a message</Link>. We read
            every one.
          </p>
        </div>
      </Container>
    </>
  );
}
