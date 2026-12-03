import { Section } from "@/components/layout/section";
import type { StepItem } from "@/types";

interface HowItWorksProps {
  id?: string;
  title?: string;
  description?: string;
  steps: readonly StepItem[];
  tone?: "default" | "subtle";
}

export function HowItWorks({ id = "how-it-works", title = "How it works", description, steps, tone }: HowItWorksProps) {
  return (
    <Section id={id} title={title} description={description} tone={tone}>
      <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
        {steps.map((step, index) => (
          <li key={step.title} className="border-t pt-5">
            <span className="text-sm font-medium text-muted-foreground tabular-nums">{index + 1}</span>
            <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
            <p className="mt-2 text-base leading-7 text-body">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
