"use client";

import { useEffect, useRef, useState } from "react";
import { Controller, useForm, useWatch, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { describedBy, FieldMessage } from "@/components/calculator/field-message";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT_MESSAGE_MAX, contactSchema, type ContactInput } from "@/lib/contact-schema";
import { cn } from "@/lib/utils";
import { sendContactMessage, type ContactActionResult } from "./actions";

const DEFAULT_VALUES: ContactInput = { name: "", email: "", subject: "", message: "" };

const FIELDS: readonly {
  name: FieldPath<ContactInput>;
  label: string;
  autoComplete?: string;
  type?: string;
  multiline?: boolean;
  wide?: boolean;
}[] = [
  { name: "name", label: "Name", autoComplete: "name" },
  { name: "email", label: "Email", autoComplete: "email", type: "email" },
  { name: "subject", label: "Subject", wide: true },
  { name: "message", label: "Message", multiline: true, wide: true },
];

export function ContactForm() {
  const [result, setResult] = useState<ContactActionResult | null>(null);
  const startedAt = useRef(0);
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const onSubmit = async (values: ContactInput) => {
    setResult(null);
    let response: ContactActionResult;
    try {
      response = await sendContactMessage({
        ...values,
        website: honeypot.current?.value ?? "",
        startedAt: startedAt.current,
      });
    } catch {
      response = {
        status: "error",
        message: "Something went wrong while sending your message. Please check your connection and try again.",
      };
    }

    setResult(response);
    if (response.status === "success") {
      toast.success("Message sent");
      form.reset(DEFAULT_VALUES);
      startedAt.current = Date.now();
      return;
    }
    toast.error("Your message was not sent");
    for (const [field, messages] of Object.entries(response.fieldErrors ?? {})) {
      const message = messages?.[0];
      if (message) form.setError(field as FieldPath<ContactInput>, { message });
    }
  };

  const isSubmitting = form.formState.isSubmitting;
  const messageLength = useWatch({ control: form.control, name: "message" }).length;

  if (result?.status === "success") {
    return (
      <div aria-live="polite">
        <h3 className="text-lg font-semibold">Message sent</h3>
        <p className="mt-2 text-base leading-7 text-body">{result.message}</p>
        <Button type="button" variant="outline" className="mt-6" onClick={() => setResult(null)}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => form.handleSubmit(onSubmit)(event)}
      className="space-y-6"
      aria-describedby="contact-status"
    >
      <div id="contact-status" aria-live="polite">
        {result?.status === "error" ? (
          <Alert variant="destructive" className="rounded-md">
            <CircleAlert aria-hidden="true" />
            <AlertTitle>Message not sent</AlertTitle>
            <AlertDescription>{result.message}</AlertDescription>
          </Alert>
        ) : null}
      </div>

      <FieldGroup className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((config) => (
          <Controller
            key={config.name}
            name={config.name}
            control={form.control}
            render={({ field, fieldState }) => {
              const id = `contact-${config.name}`;
              const error = fieldState.error?.message;
              const commonProps = {
                ...field,
                id,
                "aria-invalid": fieldState.invalid,
                "aria-describedby": describedBy(id, false, Boolean(error)),
              };
              return (
                <Field data-invalid={fieldState.invalid} className={config.wide ? "sm:col-span-2" : undefined}>
                  <div className="flex items-baseline justify-between gap-3">
                    <FieldLabel htmlFor={id} className="text-sm font-medium text-foreground">
                      {config.label}
                    </FieldLabel>
                    {config.multiline ? (
                      <span
                        className={cn(
                          "text-xs tabular-nums",
                          messageLength > CONTACT_MESSAGE_MAX ? "font-semibold text-destructive" : "text-muted-foreground",
                        )}
                        aria-hidden="true"
                      >
                        {messageLength.toLocaleString("en-US")} / {CONTACT_MESSAGE_MAX.toLocaleString("en-US")}
                      </span>
                    ) : null}
                  </div>
                  {config.multiline ? (
                    <Textarea {...commonProps} rows={6} className="min-h-40 py-2.5" />
                  ) : (
                    <Input {...commonProps} type={config.type ?? "text"} autoComplete={config.autoComplete} />
                  )}
                  <FieldMessage id={id} error={error} />
                </Field>
              );
            }}
          />
        ))}
      </FieldGroup>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input ref={honeypot} id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? <Loader2 className="animate-spin" aria-hidden="true" /> : null}
        {isSubmitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
