import { Field, FieldLabel } from "@fradelli/ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@fradelli/ui/select";
import { useId } from "react";

type FilterFieldProps<T extends string> = {
  label: string;
  value: T;
  options: readonly { value: T; label: string }[];
  onChange: (value: T) => void;
};

/**
 * A filter of the page. A panel or a confirmation needs `SelectField`: both cover the page with a native dialog, and
 * this list would open behind it.
 */
export function FilterField<T extends string>({ label, value, options, onChange }: FilterFieldProps<T>) {
  const id = useId();

  return (
    <Field className="w-full min-w-0 sm:w-auto">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select value={value} onValueChange={(next) => next !== null && onChange(next)}>
        <SelectTrigger id={id} className="w-full min-w-0 sm:min-w-28">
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
