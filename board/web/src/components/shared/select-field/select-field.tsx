import { Field, FieldLabel } from "@fradelli/ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@fradelli/ui/select";
import { useId } from "react";

type SelectFieldProps<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

/** A choice with a label, in the page, in a panel, or in a confirmation. */
export function SelectField<T extends string>({ label, value, options, onChange }: SelectFieldProps<T>) {
  const id = useId();

  return (
    <Field className="w-full min-w-0 sm:w-auto">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select value={value} onValueChange={(next) => next !== null && onChange(next)}>
        {/* An empty value is also a choice here, such as "Nobody", so it does not look like a missing one. */}
        <SelectTrigger id={id} className="w-full min-w-0 data-placeholder:text-foreground sm:min-w-28">
          <SelectValue className="min-w-0">
            {() => <span className="truncate">{options.find((option) => option.value === value)?.label}</span>}
          </SelectValue>
        </SelectTrigger>
        {/* An option can be longer than the current one, which gives the field its width. */}
        <SelectContent align="start" alignItemWithTrigger={false} className="w-auto min-w-(--anchor-width) max-w-(--available-width)">
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value} className="pr-8">
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </Field>
  );
}
