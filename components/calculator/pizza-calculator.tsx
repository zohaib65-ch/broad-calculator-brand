"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { calculatePizza, summarizePizzaResult } from "@/lib/calculators/pizza/calculate";
import { getPizzaSize, PIZZA_LIMITS, PIZZA_SIZES, type PizzaSize } from "@/lib/calculators/pizza/config";
import { pizzaAssumptionNote } from "@/lib/calculators/pizza/content";
import {
  PIZZA_DEFAULT_FORM_VALUES,
  pizzaInputSchema,
  type PizzaField,
  type PizzaFormValues,
  type PizzaInput,
} from "@/lib/calculators/pizza/schema";
import { cn } from "@/lib/utils";
import { AssumptionNote } from "./assumption-note";
import { CalculatorShell } from "./calculator-shell";
import { NumberField } from "./number-field";
import { ResultRow } from "./result-row";
import { SizeCardGroup } from "./size-card-group";

const sizeOptions = PIZZA_SIZES.map((size, index) => ({
  value: size.value,
  label: size.label,
  detail: `${size.diameterIn}″ · ${size.defaultSlices} slices`,
  slices: size.defaultSlices,
  scale: index / (PIZZA_SIZES.length - 1),
}));

type FieldErrors = Partial<Record<PizzaField, string>>;

function getFieldErrors(values: PizzaFormValues): { data: PizzaInput | null; errors: FieldErrors } {
  const parsed = pizzaInputSchema.safeParse(values);
  if (parsed.success) return { data: parsed.data, errors: {} };
  const errors: FieldErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as PizzaField;
    errors[field] ??= issue.message;
  }
  return { data: null, errors };
}

function parseCount(value: string): number | null {
  const parsed = pizzaInputSchema.shape.adults.safeParse(value);
  return parsed.success ? parsed.data : null;
}

/** Group heading: muted step number + short dark label. */
function GroupHeading({ id, step, children }: { id?: string; step: number; children: React.ReactNode }) {
  return (
    <legend id={id} className="mb-4 font-sans text-sm font-semibold text-foreground">
      <span className="mr-2 text-muted-foreground tabular-nums">{step}</span>
      {children}
    </legend>
  );
}

export function PizzaCalculator() {
  const id = useId();
  const fieldId = (name: PizzaField) => `${id}-${name}`;
  const firstInputRef = useRef<HTMLInputElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<PizzaFormValues>(PIZZA_DEFAULT_FORM_VALUES);
  const [showBar, setShowBar] = useState(false);

  const { data, errors } = useMemo(() => getFieldErrors(values), [values]);
  const result = data ? calculatePizza(data) : null;
  const size = getPizzaSize(values.size);

  const adults = parseCount(values.adults);
  const children = parseCount(values.children);
  const totalGuests = adults !== null && children !== null ? adults + children : null;
  const ok = result?.status === "ok" ? result : null;

  // Mobile summary bar: visible while the calculator is on screen but its results are not.
  useEffect(() => {
    const shell = shellRef.current;
    const panel = resultsRef.current;
    if (!shell || !panel || !("IntersectionObserver" in window)) return;
    const visible = { shell: false, panel: false };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target === shell) visible.shell = entry.isIntersecting;
        if (entry.target === panel) visible.panel = entry.isIntersecting;
      }
      setShowBar(visible.shell && !visible.panel);
    });
    observer.observe(shell);
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  const setField = (field: PizzaField) => (value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const handleSizeChange = (next: PizzaSize) =>
    setValues((current) => ({
      ...current,
      size: next,
      slicesPerPizza: String(getPizzaSize(next).defaultSlices),
    }));

  const focusFirstInput = () => {
    firstInputRef.current?.focus();
    firstInputRef.current?.scrollIntoView({ block: "center" });
  };

  const handleReset = () => {
    setValues(PIZZA_DEFAULT_FORM_VALUES);
    focusFirstInput();
  };

  const { people, slicesPerPerson, slicesPerPizza } = PIZZA_LIMITS;
  const pizzaWord = ok?.pizzas === 1 ? "pizza" : "pizzas";

  const inputs = (
    <form noValidate onSubmit={(event) => event.preventDefault()} className="space-y-10">
      <fieldset>
        <GroupHeading step={1}>Guests</GroupHeading>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            ref={firstInputRef}
            id={fieldId("adults")}
            label="Number of adults"
            min={people.min}
            max={people.max}
            value={values.adults}
            onChange={setField("adults")}
            error={errors.adults}
          />
          <NumberField
            id={fieldId("children")}
            label="Number of children"
            min={people.min}
            max={people.max}
            value={values.children}
            onChange={setField("children")}
            error={errors.children}
          />
        </div>
        <p className="mt-3 text-sm text-body">
          Total guests:{" "}
          <output
            htmlFor={`${fieldId("adults")} ${fieldId("children")}`}
            className="font-semibold text-foreground tabular-nums"
          >
            {totalGuests ?? "–"}
          </output>
        </p>
      </fieldset>

      <fieldset>
        <GroupHeading step={2}>Slices per person</GroupHeading>
        <div className="grid gap-4 sm:grid-cols-2">
          <NumberField
            id={fieldId("slicesPerAdult")}
            label="Average slices per adult"
            min={slicesPerPerson.min}
            max={slicesPerPerson.max}
            value={values.slicesPerAdult}
            onChange={setField("slicesPerAdult")}
            error={errors.slicesPerAdult}
          />
          <NumberField
            id={fieldId("slicesPerChild")}
            label="Average slices per child"
            min={slicesPerPerson.min}
            max={slicesPerPerson.max}
            value={values.slicesPerChild}
            onChange={setField("slicesPerChild")}
            error={errors.slicesPerChild}
          />
        </div>
      </fieldset>

      <fieldset>
        <GroupHeading id={fieldId("size")} step={3}>
          Pizza size
        </GroupHeading>
        <SizeCardGroup
          id={`${fieldId("size")}-option`}
          labelledBy={fieldId("size")}
          value={values.size}
          options={sizeOptions}
          onValueChange={handleSizeChange}
        />
        <div className="mt-6 sm:max-w-[calc(50%-0.5rem)]">
          <NumberField
            id={fieldId("slicesPerPizza")}
            label="Slices per pizza"
            min={slicesPerPizza.min}
            max={slicesPerPizza.max}
            value={values.slicesPerPizza}
            onChange={setField("slicesPerPizza")}
            error={errors.slicesPerPizza}
            description="Filled in from the size. Change it to match your pizzeria."
          />
        </div>
      </fieldset>
    </form>
  );

  const results = (
    <div>
      <h3 className="sr-only">Results</h3>
      <div aria-live="polite">
        <p className="text-sm text-muted-foreground">You need</p>
        <p className="mt-1 flex items-baseline gap-3">
          <span className="font-heading text-7xl leading-none font-bold tracking-tight text-foreground tabular-nums">
            {ok ? ok.pizzas : <span aria-label="Not available">–</span>}
          </span>
          <span className="text-lg font-medium text-foreground">
            {size.label} {pizzaWord}
          </span>
        </p>

        <div className="mt-6 text-base leading-7 text-body">
          {!data ? (
            <p className="flex items-start gap-2 text-destructive">
              <CircleAlert className="mt-1 size-4 shrink-0" aria-hidden="true" />
              Fix the highlighted fields to see your results.
            </p>
          ) : result?.status === "no-guests" ? (
            <p>Enter at least one adult or child to see how many pizzas you need.</p>
          ) : result?.status === "no-slices" ? (
            <p>Slices per adult and per child are both 0. Increase one of them to get a recommendation.</p>
          ) : ok ? (
            <p>{summarizePizzaResult(ok, size.label)}</p>
          ) : null}
        </div>

        <dl className="mt-6 divide-y border-y">
          <ResultRow label="Slices needed" value={ok?.requiredSlices ?? null} />
          <ResultRow label="Slices available" value={ok?.availableSlices ?? null} />
          <ResultRow label="Leftover slices" value={ok?.leftoverSlices ?? null} tone="success" />
        </dl>
      </div>

      <div className="mt-6 flex items-center gap-5">
        <Button type="button" variant="outline" onClick={handleReset}>
          Reset
        </Button>
        <Button type="button" variant="link" onClick={focusFirstInput} className="h-11">
          Edit inputs
        </Button>
      </div>

      <AssumptionNote className="mt-8">{pizzaAssumptionNote}</AssumptionNote>
    </div>
  );

  return (
    <>
      <CalculatorShell
        ref={shellRef}
        resultsRef={resultsRef}
        id={`${id}-pizza`}
        title="Pizza Calculator"
        description="Results update as you type."
        inputs={inputs}
        results={results}
      />

      {/* Mobile summary bar (fixed, so it never shifts layout). */}
      <div
        inert={!showBar}
        aria-hidden={!showBar}
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t bg-background px-4 py-2 transition-transform duration-200 motion-reduce:transition-none lg:hidden",
          showBar ? "translate-y-0" : "translate-y-full",
        )}
      >
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <p className="text-sm font-medium text-foreground tabular-nums">
            {ok ? `${ok.pizzas} ${pizzaWord} · ${ok.availableSlices} slices` : "Check your inputs"}
          </p>
          <Button type="button" onClick={() => resultsRef.current?.scrollIntoView({ block: "start" })}>
            See results
          </Button>
        </div>
      </div>
    </>
  );
}
