// Filters of the matrix and kanban, and the field pieces the documents page reuses.
import { Card, CardContent } from "@fradelli/ui/card";
import { Field, FieldLabel } from "@fradelli/ui/field";
import { Input } from "@fradelli/ui/input";
import { Label } from "@fradelli/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@fradelli/ui/select";
import { Switch } from "@fradelli/ui/switch";
import type { ReactNode } from "react";
import type { Filters } from "../lib/context";
import { inProject, useRoadmapContext } from "../lib/context";
import { ProjectFilter } from "./pieces";

export function SelectField({
  id,
  label,
  value,
  options,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const items = Object.fromEntries(options.map((option) => [option.value, option.label]));
  return (
    <Field className="w-full min-w-0 sm:w-auto sm:max-w-80">
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        items={items}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") onChange(next);
        }}
      >
        <SelectTrigger id={id} className="w-full min-w-0">
          <SelectValue className="truncate" />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

export function SearchField({
  id,
  placeholder,
  value,
  onChange,
}: {
  id: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Field className="w-full min-w-0 sm:w-auto sm:min-w-56 sm:flex-1">
      <FieldLabel htmlFor={id}>Search</FieldLabel>
      <Input id={id} type="search" placeholder={placeholder} value={value} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

function SwitchField({ id, label, checked, onChange }: { id: string; label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <div className="flex items-center gap-2">
      <Switch id={id} checked={checked} onCheckedChange={(value: boolean) => onChange(value)} />
      <Label htmlFor={id} className="text-xs">
        {label}
      </Label>
    </div>
  );
}

export function FilterCard({ children }: { children: ReactNode }) {
  return (
    <Card size="sm" surface="solid" className="mb-4">
      <CardContent className="flex flex-wrap items-end gap-4">{children}</CardContent>
    </Card>
  );
}

export function FilterBar({ page, finalLabel, showLane = false }: { page: "matrix" | "kanban"; finalLabel: string; showLane?: boolean }) {
  const roadmap = useRoadmapContext();
  const filters = roadmap.view[page];
  const epics = roadmap.data.epics.filter((epic) => inProject(roadmap, epic));
  const total = roadmap.data.tasks.filter((task) => inProject(roadmap, task)).length;
  const set = (change: Partial<Filters>) => roadmap.setView((view) => ({ ...view, [page]: { ...view[page], ...change } }));

  return (
    <FilterCard>
      <div className="w-full">
        <ProjectFilter />
      </div>
      <SelectField
        id={`${page}-epic`}
        label="Epic"
        value={filters.epic}
        onChange={(epic) => set({ epic })}
        options={[
          { value: "all", label: `All (${total})` },
          ...epics.map((epic) => ({ value: epic.id, label: `${epic.id} · ${epic.title.replaceAll("`", "")} (${epic.total})` })),
        ]}
      />
      <SearchField id={`${page}-query`} placeholder="Task ID or title" value={filters.query} onChange={(query) => set({ query })} />
      {showLane ? (
        <SelectField
          id={`${page}-lane`}
          label="Lanes"
          value={filters.lane}
          onChange={(lane) => set({ lane: lane === "wave" ? "wave" : "epic" })}
          options={[
            { value: "epic", label: "By epic" },
            { value: "wave", label: "By wave" },
          ]}
        />
      ) : null}
      <div className="flex flex-wrap gap-4 pb-1.5">
        <SwitchField id={`${page}-ready`} label="Only ready to start" checked={filters.onlyReady} onChange={(onlyReady) => set({ onlyReady })} />
        <SwitchField id={`${page}-final`} label={finalLabel} checked={filters.showFinal} onChange={(showFinal) => set({ showFinal })} />
      </div>
    </FilterCard>
  );
}
