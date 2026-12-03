import { useEffect, useRef, useState } from "react";
import { Button } from "@fradelli/ui/button";
import { Copy, ExternalLink } from "@fradelli/ui/lucide-icons";
import { Textarea } from "@fradelli/ui/textarea";
import { MarkdownArticle } from "../components/Article";
import { FilterCard, SearchField } from "../components/FilterBar";
import { EmptyNote, PageHeader, Title } from "../components/pieces";
import type { RoadmapDocument } from "../data/types";
import { useRoadmapContext } from "../lib/context";
import { editorHref } from "../lib/roadmap";
import { NotFound } from "./NotFound";

const sections = ["Guides", "Standards", "Skills", "Agents", "Templates"] as const;

function SkillPrompt({ title, prompt }: { title: string; prompt: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (status === "manual") {
      field.current?.focus();
      field.current?.select();
    }
  }, [status]);

  async function copyPrompt() {
    try {
      if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(prompt);
      setStatus("copied");
    } catch {
      setStatus("manual");
      field.current?.focus();
      field.current?.select();
    }
  }

  return (
    <div className="shrink-0 sm:max-w-72">
      <Button type="button" size="sm" variant="outline" aria-label={"Copy prompt for " + title} onClick={() => void copyPrompt()}>
        <Copy aria-hidden="true" data-icon="inline-start" />
        Copy prompt
      </Button>
      <div role="status" className="mt-1 text-xs text-muted-foreground">
        {status === "copied" && "Prompt copied."}
        {status === "manual" && "Copy the selected text using your browser or keyboard."}
      </div>
      {status === "manual" && (
        <Textarea aria-label={"Prompt for " + title} ref={field} readOnly value={prompt} rows={4} className="mt-1 w-full font-mono text-xs" />
      )}
    </div>
  );
}

function DocumentRows({ documents }: { documents: RoadmapDocument[] }) {
  return (
    <ul className="divide-y rounded-lg border">
      {documents.map((document) => (
        <li key={document.path} className="flex min-w-0 flex-col gap-2 px-3 py-2.5 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0">
            <a href={"#/doc/" + document.path} className="break-words font-medium underline-offset-4 hover:underline">
              <Title text={document.title} />
            </a>
            {document.description && <p className="mt-0.5 text-sm text-muted-foreground">{document.description}</p>}
          </div>
          {document.prompt && <SkillPrompt title={document.title} prompt={document.prompt} />}
        </li>
      ))}
    </ul>
  );
}

export function DocumentsPage() {
  const roadmap = useRoadmapContext();
  const query = roadmap.view.docs.query;
  const normalized = query.trim().toLowerCase();
  const documents = roadmap.data.documents.filter((document) => {
    const searchable = [document.title, document.path, document.kind, document.section, document.group, document.description].join(" ").toLowerCase();
    return document.section && searchable.includes(normalized);
  });

  return (
    <>
      <PageHeader crumbs={[{ label: "Documentation" }]} heading="Documents" />
      <FilterCard>
        <SearchField id="doc-query" placeholder="Title, topic, or path" value={query}
          onChange={(value) => roadmap.setView((view) => ({ ...view, docs: { ...view.docs, query: value } }))} />
        <span role="status" className="pb-2 text-xs text-muted-foreground">
          {documents.length} {documents.length === 1 ? "result" : "results"}
        </span>
      </FilterCard>
      {sections.map((section) => {
        const matches = documents.filter((document) => document.section === section);
        if (!matches.length) return null;
        const groups = [...new Set(matches.map((document) => document.group))];
        return (
          <section key={section} className="mb-6 space-y-2">
            <h2 className="text-lg font-semibold">{section}</h2>
            {groups.map((group) => (
              <div key={group ?? section} className="space-y-1.5">
                {group && <h3 className="text-sm font-medium text-muted-foreground">{group}</h3>}
                <DocumentRows documents={matches.filter((document) => document.group === group)} />
              </div>
            ))}
          </section>
        );
      })}
      {!documents.length && <EmptyNote>No documents match your search.</EmptyNote>}
    </>
  );
}

export function DocumentPage() {
  const roadmap = useRoadmapContext();
  const { data, index, route } = roadmap;
  const path = route.path.slice(1).join("/");
  const document = index.documentsByPath.get(path);
  if (!document) return <NotFound what={"Document " + path} />;
  return (
    <>
      <PageHeader crumbs={[{ label: "Documents", href: "#/docs" }, { label: document.section ?? document.kind }]} heading={<Title text={document.title} />}>
        <div className="flex flex-wrap items-start gap-2 text-xs text-muted-foreground">
          <Button asChild variant="outline" size="sm">
            <a href={editorHref(data, document.path)}>
              Open in editor
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
          {document.prompt && <SkillPrompt title={document.title} prompt={document.prompt} />}
        </div>
      </PageHeader>
      {document.usage?.length ? (
        <section className="mb-4 space-y-2 rounded-lg border p-3">
          <h2 className="text-sm font-semibold">How to invoke Fradelli</h2>
          <dl className="space-y-2 text-sm">
            {document.usage.map(({ client, instruction, path: definition }) => (
              <div key={client}>
                <dt className="font-medium">{client}</dt>
                <dd className="break-words">
                  <code>{instruction}</code>
                  {" "}
                  <a href={definition === path ? editorHref(data, definition) : "#/doc/" + definition} className="underline underline-offset-4">
                    Read {client} definition
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <MarkdownArticle source={document.markdown} path={document.path} />
    </>
  );
}
