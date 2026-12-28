import { Field, FieldDescription, FieldError, FieldLabel } from "@fradelli/ui/field";
import { Input } from "@fradelli/ui/input";
import { type ComponentProps, useId } from "react";
import { useFormContext, useFormState } from "react-hook-form";

type TextFieldProps = Omit<ComponentProps<typeof Input>, "id" | "name"> & {
  name: string;
  label: string;
  description?: string;
};

/** A text input of the form around it, with its label, description, and error. */
export function TextField({ name, label, description, ...input }: TextFieldProps) {
  const id = useId();
  const { register, getFieldState } = useFormContext();
  const { error } = getFieldState(name, useFormState({ name }));
  const describedBy = [description && `${id}-description`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <Field data-invalid={error ? true : undefined}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        {...input}
        {...register(name)}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
      />
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      {error && <FieldError id={`${id}-error`}>{error.message}</FieldError>}
    </Field>
  );
}
