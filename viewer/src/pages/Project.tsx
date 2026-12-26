// The page of one project: what it is, its brand, and the design system it uses. The roadmap stays in Projects.
import { Button } from "@fradelli/ui/button";
import { Card, CardContent } from "@fradelli/ui/card";
import { ExternalLink } from "@fradelli/ui/lucide-icons";
import type { ReactNode } from "react";
import { BrandKit } from "../components/BrandKit";
import { DesignSystem } from "../components/DesignSystem";
import { EmptyNote, PageHeader, ProgressBar, ProjectMark, StatusBar } from "../components/pieces";
import { useRoadmapContext } from "../lib/context";
import { anchorHref } from "../lib/route";
import { NotFound } from "./NotFound";

const SECTIONS = [
  { id: "overview", title: "Overview" },
  { id: "brand-kit", title: "Brand kit" },
  { id: "design-system", title: "Design system" },
];

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-8">
      <h2 id={id} className="mb-3 scroll-mt-28 font-heading text-lg font-semibold">
        {SECTIONS.find((section) => section.id === id)?.title}
      </h2>
      {children}
    </section>
  );
}

export function ProjectPage() {
  const { data, index, route } = useRoadmapContext();
  const id = route.path[1] ?? "";
  const project = index.projectsById.get(id);
  if (!project) return <NotFound what={`Project ${id}`} />;
  const { profile } = project;
  const brand = data.brands.find((item) => item.id === profile?.brand);
  const total = project.total - project.counts.CANCELLED;
  const missing = project.profileError ? "The project profile has an error. Run npm run roadmap:check to see it." : "Project profile not available.";

  return (
    // The key resets the chosen artwork and shade when another project opens.
    <div key={project.id}>
      <PageHeader
        crumbs={[{ label: "Projects", href: "#/projects" }, { label: project.name }]}
        heading={
          <span className="inline-flex items-center gap-2">
            <ProjectMark project={project.id} />
            {project.name}
          </span>
        }
      >
        {profile ? <p className="max-w-3xl text-sm text-muted-foreground">{profile.summary}</p> : null}
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {SECTIONS.map((section) => (
            <Button key={section.id} asChild size="sm" variant="outline">
              <a href={anchorHref(route.raw, section.id)}>{section.title}</a>
            </Button>
          ))}
        </nav>
      </PageHeader>

      <Section id="overview">
        <Card size="sm" surface="solid">
          <CardContent className="flex flex-col gap-4">
            {total ? (
              <>
                <ProgressBar value={Math.round((project.counts.DONE / total) * 100)} label={`${project.counts.DONE} of ${total} tasks done`} />
                <StatusBar counts={project.counts} />
              </>
            ) : (
              <EmptyNote>No tasks yet.</EmptyNote>
            )}
            {profile ? null : <EmptyNote>{missing}</EmptyNote>}
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <a href={`#/projects?project=${project.id}`}>View roadmap</a>
              </Button>
              {profile?.links.map((link) => (
                <Button key={link.url} asChild size="sm" variant="outline">
                  <a href={link.url} target="_blank" rel="noopener">
                    {link.label}
                    <ExternalLink aria-hidden="true" data-icon="inline-end" />
                  </a>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section id="brand-kit">{brand ? <BrandKit brand={brand} /> : <EmptyNote>No brand kit yet.</EmptyNote>}</Section>

      <Section id="design-system">
        {profile?.designSystem ? <DesignSystem project={project.id} /> : <EmptyNote>No design system declared.</EmptyNote>}
      </Section>
    </div>
  );
}
