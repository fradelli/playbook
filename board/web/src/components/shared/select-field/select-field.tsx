import { Field, FieldLabel } from "@fradelli/ui/field";
import { NativeSelect, NativeSelectOption } from "@fradelli/ui/native-select";
import { useId } from "react";

type SelectFieldProps<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

/** A choice in a panel, a confirmation, or an item, with the list of the browser, which opens over a native dialog. */
export function SelectField<T extends string>({ label, value, options, onChange }: SelectFieldProps<T>) {
  const id = useId();

  return (
    <Field className="w-full min-w-0 sm:w-auto">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <NativeSelect id={id} value={value} onChange={(event) => onChange(event.target.value as T)}>
        {options.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </Field>
  );
}
