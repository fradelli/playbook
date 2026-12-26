// A labeled group of options where exactly one stays selected.
import { ToggleGroup, ToggleGroupItem } from "@fradelli/ui/toggle-group";
import { useId } from "react";

export function OptionToggle<Value extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: Value;
  options: { value: Value; label: string }[];
  onChange: (value: Value) => void;
}) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <span id={id} className="text-xs font-medium text-muted-foreground">
        {label}
      </span>
      <ToggleGroup
        aria-labelledby={id}
        variant="outline"
        size="sm"
        className="flex-wrap"
        value={[value]}
        onValueChange={(next: unknown[]) => {
          const chosen = options.find((option) => option.value === next[0]);
          if (chosen) onChange(chosen.value);
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem key={option.value} value={option.value}>
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
}
