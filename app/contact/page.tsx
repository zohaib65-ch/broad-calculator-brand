import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "./contact-form";

const path = "/contact";
const description =
  "Questions, feedback or an idea for a new calculator? Send us a message and we'll get back to you.";

export const metadata: Metadata = buildMetadata({ title: "Contact Us", description, path });

const topics = [
  "Questions about the pizza calculator or its results",
  "Feedback, corrections or a problem you've spotted",
  "Ideas for new calculators and guides",
];

const textLink = "text-primary underline underline-offset-4 hover:text-primary-hover";

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact Us" description={description} trail={[{ name: "Contact Us", href: path }]} />
      <Container className="grid gap-12 border-t py-12 md:py-16 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
        <div className="rounded-lg border p-5 sm:p-8">
          <h2 className="text-xl font-semibold">Send a message</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        <aside className="space-y-8 text-base leading-7 text-body">
          <div>
            <h2 className="text-lg font-semibold">What you can contact us about</h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-muted-foreground">
              {topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Before you write</h2>
            <p className="mt-2">
              For help with pizza quantities, the{" "}
              <Link href="/pizza-calculator" className={textLink}>
                pizza calculator
              </Link>{" "}
              and its FAQs answer the most common questions. We use the details you send only to reply to your
              message. See our{" "}
              <Link href="/privacy-policy" className={textLink}>
                privacy policy
              </Link>
              .
            </p>
          </div>
          <div>
            <h2 className="text-lg font-semibold">Email</h2>
            <a href={`mailto:${siteConfig.contactEmail}`} className={`mt-2 inline-block break-all ${textLink}`}>
              {siteConfig.contactEmail}
            </a>
          </div>
        </aside>
      </Container>
      <Toaster position="top-center" />
    </>
  );
}
