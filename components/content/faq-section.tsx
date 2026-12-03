import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/layout/section-heading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

interface FaqSectionProps {
  id?: string;
  title?: string;
  description?: string;
  faqs: readonly FaqItem[];
  tone?: "default" | "subtle";
}

/**
 * Data-driven FAQ: heading on the left, plain accordion on the right.
 * Answers are force-mounted so they are present in the server-rendered HTML.
 */
export function FaqSection({
  id = "faq",
  title = "Frequently asked questions",
  description,
  faqs,
  tone = "default",
}: FaqSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("border-t py-16 md:py-24", tone === "subtle" ? "bg-subtle" : "bg-background")}
    >
      <Container className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading id={headingId} title={title} description={description} />
          <p className="mt-4 text-base text-body">
            Still have questions?{" "}
            <Link href="/contact" className="text-primary underline underline-offset-4 hover:text-primary-hover">
              Contact us
            </Link>
            .
          </p>
        </div>
        <Accordion type="single" collapsible className="border-t">
          {faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`item-${index}`} className="border-b">
              <AccordionTrigger className="min-h-11 items-center rounded-none py-4 font-sans text-base font-medium text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent forceMount className="pb-5 text-base leading-7 text-body">
                <p>{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
