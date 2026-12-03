import { Button } from "@fradelli/ui/button";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@fradelli/ui/item";
import { ExternalLink } from "@fradelli/ui/lucide-icons";
import { MarkdownArticle } from "../components/Article";
import { FilterCard, SearchField, SelectField } from "../components/FilterBar";
import { EmptyNote, PageHeader, Title } from "../components/pieces";
import { useRoadmapContext } from "../lib/context";
import { editorHref } from "../lib/roadmap";
import { NotFound } from "./NotFound";

export function DocumentsPage() {
  const roadmap = useRoadmapContext();
  const { data } = roadmap;
  const filters = roadmap.view.docs;
  const set = (change: Partial<typeof filters>) => roadmap.setView((view) => ({ ...view, docs: { ...view.docs, ...change } }));
  const kinds = [...new Set(data.documents.map((document) => document.kind))].sort();
  const normalized = filters.query.trim().toLowerCase();
  const documents = data.documents.filter(
    (document) =>
      (filters.kind === "all" || document.kind === filters.kind) &&
      (!normalized || `${document.title} ${document.path}`.toLowerCase().includes(normalized)),
  );
  const folders = [...new Set(documents.map((document) => document.folder))];

  return (
    <>
      <PageHeader crumbs={[{ label: "Documentation" }]} heading="Documents">
        <p className="max-w-3xl text-xs text-muted-foreground">
          Shared standards, each project's index, active tasks, and overview, and the repository rules.
        </p>
      </PageHeader>
      <FilterCard>
        <SelectField
          id="doc-kind"
          label="Kind"
          value={filters.kind}
          onChange={(kind) => set({ kind })}
          options={[{ value: "all", label: `All (${data.documents.length})` }, ...kinds.map((kind) => ({ value: kind, label: kind }))]}
        />
        <SearchField id="doc-query" placeholder="Title or path" value={filters.query} onChange={(query) => set({ query })} />
        <span className="pb-2 text-xs text-muted-foreground">{documents.length} documents</span>
      </FilterCard>
      {folders.map((folder) => (
        <section key={folder} className="mb-6">
          <h2 className="mb-2 font-mono text-xs text-muted-foreground">{folder}</h2>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {documents
              .filter((document) => document.folder === folder)
              .map((document) => (
                <Item key={document.path} variant="outline" render={<a href={`#/doc/${document.path}`} />}>
                  <ItemContent className="min-w-0">
                    <ItemTitle>
                      <Title text={document.title} />
                    </ItemTitle>
                    <ItemDescription className="break-all">
                      {document.kind} · <code>{document.path}</code>
                    </ItemDescription>
                  </ItemContent>
                </Item>
              ))}
          </div>
        </section>
      ))}
      {documents.length ? null : <EmptyNote>No document matches these filters.</EmptyNote>}
    </>
  );
}

export function DocumentPage() {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const path = route.path.slice(1).join("/");
  const document = index.documentsByPath.get(path);
  if (!document) return <NotFound what={`Document ${path}`} />;
  return (
    <>
      <PageHeader crumbs={[{ label: "Documents", href: "#/docs" }, { label: <code>{document.folder}</code> }]} heading={<Title text={document.title} />}>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {document.kind}
          <Button asChild variant="outline" size="sm">
            <a href={editorHref(data, document.path)}>
              Open in editor
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </PageHeader>
      <MarkdownArticle source={document.markdown} path={document.path} />
    </>
  );
}
