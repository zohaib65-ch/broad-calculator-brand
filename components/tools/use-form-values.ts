"use client";

import { useState } from "react";

/** Simple string-valued form state with per-field setters and reset. */
export function useFormValues<T extends Record<string, string>>(defaults: T) {
  const [values, setValues] = useState<T>(defaults);
  const set = (field: keyof T) => (value: string) => setValues((current) => ({ ...current, [field]: value }));
  const reset = () => setValues(defaults);
  return { values, set, reset, setValues };
}
