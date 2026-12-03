import { CircleAlert } from "lucide-react";
import { FieldDescription, FieldError } from "@/components/ui/field";

/** Description and/or error for a field; errors always show an icon + text, never colour alone. */
export function FieldMessage({
  id,
  description,
  error,
}: {
  id: string;
  description?: string;
  error?: string;
}) {
  return (
    <>
      {description ? (
        <FieldDescription id={`${id}-description`} className="text-muted-foreground">
          {description}
        </FieldDescription>
      ) : null}
      {error ? (
        <FieldError id={`${id}-error`} className="flex items-start gap-1.5 font-medium">
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </FieldError>
      ) : null}
    </>
  );
}

/** Builds the aria-describedby value for a field. */
export function describedBy(id: string, hasDescription: boolean, hasError: boolean): string | undefined {
  const ids = [hasDescription && `${id}-description`, hasError && `${id}-error`].filter(Boolean);
  return ids.length ? ids.join(" ") : undefined;
}
