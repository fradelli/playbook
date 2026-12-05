import { Card, CardContent } from "@fradelli/ui/card";
import { useCallback } from "react";
import { EmptyNote, PageHeader, ProjectFilter } from "../components/pieces";
import { useRoadmapContext } from "../lib/context";
import { MapLegend, ProjectMap } from "../map/ProjectMap";

// One project at a time. With the filter on "all", the first project that has a map.
export function MapPage() {
  const roadmap = useRoadmapContext();
  const { data, index, view } = roadmap;
  const project = index.projectsById.get(view.project) ?? data.projects.find((item) => item.map) ?? data.projects[0];
  const overview = `projects/${project.id}/OVERVIEW.md`;
  // Stable while the data stays the same, so the memoized stations do not render again when the page does.
  const nameOf = useCallback((id: string) => index.projectsById.get(id)?.name ?? id, [index]);
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Epics" }]}
        heading={`${project.name} map`}
        info="One project at a time, by area and phase. Point at or focus an epic to see its links; click to open it."
      />
      <Card size="sm" surface="solid" className="mb-3">
        <CardContent>
          <ProjectFilter selected={project.id} withAll={false} />
        </CardContent>
      </Card>
      {project.map ? (
        <>
          <p className="mb-3 max-w-3xl text-xs text-muted-foreground">
            Lines are areas and columns are phases. An arrow goes from an epic to one that depends on it.
          </p>
          <ProjectMap map={project.map} epicsById={index.epicsById} projectName={nameOf} />
          <MapLegend />
        </>
      ) : (
        <EmptyNote>
          {project.name} has no map. Add the <code>Phases</code> and <code>Map</code> tables to <code>{overview}</code>.
        </EmptyNote>
      )}
    </>
  );
}
