import { Field, FieldDescription, FieldError, FieldLabel } from "@fradelli/ui/field";
import { Textarea } from "@fradelli/ui/textarea";
import { useId } from "react";
import { useFormContext, useFormState } from "react-hook-form";

type TextareaFieldProps = { name: string; label: string; description?: string; rows?: number };

/** A text of several lines in the form around it, with its label, description, and error. */
export function TextareaField({ name, label, description, rows = 3 }: TextareaFieldProps) {
  const id = useId();
  const { register, getFieldState } = useFormContext();
  const { error } = getFieldState(name, useFormState({ name }));
  const describedBy = [description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        {...register(name)}
        id={id}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      {error && <FieldError id={`${id}-error`}>{error.message}</FieldError>}
    </Field>
  );
}
