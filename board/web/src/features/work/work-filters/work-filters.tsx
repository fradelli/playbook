import { Button } from "@fradelli/ui/button";
import { useId, useState } from "react";
import type { Project } from "@/api/work";
import { SelectField } from "@/components/shared/select-field/select-field";
import { STATUS_LABEL, STATUSES } from "../work.constants";
import { countFilters, DEFAULT_FILTERS, isFiltered, type WorkFilters as Filters, type WorkGrouping } from "./work-filters.utils";

type WorkFiltersProps = {
  filters: Filters;
  /** Null in a view that has no groups. */
  grouping: WorkGrouping | null;
  projects: readonly Project[];
  onChange: (changes: Partial<Filters>) => void;
  onGroupingChange: (grouping: WorkGrouping) => void;
};

export function WorkFilters({ filters, grouping, projects, onChange, onGroupingChange }: WorkFiltersProps) {
  const id = useId();
  // A phone starts with the filters closed, so the work comes first. A larger screen always shows them.
  const [isOpen, setIsOpen] = useState(false);
  const amount = countFilters(filters);
  const projectOptions = projects.map(({ slug, name }) => ({ value: slug, label: name }));

  // The project of the address shows before the projects load, and also when it does not exist.
  if (filters.project !== "all" && !projectOptions.some(({ value }) => value === filters.project)) {
    projectOptions.push({ value: filters.project, label: filters.project });
  }

  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="outline"
        className="self-start sm:hidden"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen((current) => !current)}
      >
        {amount > 0 ? `Filters (${amount})` : "Filters"}
      </Button>
      <div
        id={id}
        data-open={isOpen}
        className="hidden grid-cols-2 items-end gap-3 data-[open=true]:grid sm:flex sm:flex-wrap sm:data-[open=true]:flex"
      >
        <SelectField
          label="Project"
          value={filters.project}
          options={[{ value: "all", label: "All projects" }, ...projectOptions]}
          onChange={(project) => onChange({ project })}
        />
        <SelectField
          label="Status"
          value={filters.status}
          options={[
            { value: "open", label: "Open" },
            { value: "all", label: "Open and finished" },
            ...STATUSES.map((status) => ({ value: status, label: STATUS_LABEL[status] })),
          ]}
          onChange={(status) => onChange({ status })}
        />
        <SelectField
          label="Readiness"
          value={filters.readiness}
          options={[
            { value: "all", label: "Any" },
            { value: "can_start", label: "Can start" },
            { value: "planned_without_open_dependency", label: "Planned, no open dependency" },
          ]}
          onChange={(readiness) => onChange({ readiness })}
        />
        <SelectField
          label="Priority"
          value={filters.priority}
          options={[
            { value: "all", label: "Any" },
            { value: "p0", label: "P0" },
            { value: "p1", label: "P1" },
            { value: "p2", label: "P2" },
            { value: "p3", label: "P3" },
          ]}
          onChange={(priority) => onChange({ priority })}
        />
        <SelectField
          label="Type"
          value={filters.type}
          options={[
            { value: "all", label: "Any" },
            { value: "epic", label: "Epics" },
            { value: "story", label: "Stories" },
            { value: "task", label: "Tasks" },
          ]}
          onChange={(type) => onChange({ type })}
        />
        <SelectField
          label="Assignee"
          value={filters.assignee}
          options={[
            { value: "all", label: "Anyone" },
            { value: "me", label: "Me" },
            { value: "nobody", label: "Nobody" },
          ]}
          onChange={(assignee) => onChange({ assignee })}
        />
        {grouping && (
          <SelectField
            label="Group by"
            value={grouping}
            options={[
              { value: "epic", label: "Epic" },
              { value: "status", label: "Status" },
              { value: "project", label: "Project" },
            ]}
            onChange={onGroupingChange}
          />
        )}
        {isFiltered(filters) && (
          <Button variant="ghost" onClick={() => onChange(DEFAULT_FILTERS)}>
            Clear filters
          </Button>
        )}
      </div>
    </div>
  );
}
