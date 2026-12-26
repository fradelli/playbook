import { useEffect, useRef, useState } from "react";
import { Button } from "@fradelli/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { Copy, ExternalLink } from "@fradelli/ui/lucide-icons";
import { Textarea } from "@fradelli/ui/textarea";
import { MarkdownArticle } from "../components/Article";
import { FilterCard, SearchField } from "../components/FilterBar";
import { EmptyNote, PageHeader, TextLink, Title } from "../components/pieces";
import type { RoadmapDocument } from "../data/types";
import { copyText } from "../lib/clipboard";
import { useRoadmapContext } from "../lib/context";
import { editorHref } from "../lib/roadmap";
import { NotFound } from "./NotFound";

const sections = ["Guides", "Standards", "Skills", "Agents", "Templates", "Brands"] as const;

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
      await copyText(prompt);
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
    <ItemGroup className="gap-2">
      {documents.map((document) => (
        <Item key={document.path} role="listitem" variant="outline" size="sm" className="items-start">
          <ItemContent className="min-w-0">
            <ItemTitle className="w-auto text-sm">
              <TextLink href={"#/doc/" + document.path}>
                <Title text={document.title} />
              </TextLink>
            </ItemTitle>
            {document.description && <ItemDescription className="line-clamp-none text-sm">{document.description}</ItemDescription>}
          </ItemContent>
          {document.prompt && (
            <ItemActions className="basis-full sm:basis-auto">
              <SkillPrompt title={document.title} prompt={document.prompt} />
            </ItemActions>
          )}
        </Item>
      ))}
    </ItemGroup>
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
            <h2 className="font-heading text-lg font-semibold">{section}</h2>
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
        <Card size="sm" surface="solid" className="mb-4">
          <CardHeader>
            <CardTitle asChild><h2>How to invoke Fradelli</h2></CardTitle>
          </CardHeader>
          <CardContent>
            <ItemGroup className="gap-2">
              {document.usage.map(({ client, instruction, path: definition }) => (
                <Item key={client} role="listitem" variant="outline" size="sm">
                  <ItemContent className="min-w-0">
                    <ItemTitle className="text-sm">{client}</ItemTitle>
                    <ItemDescription className="line-clamp-none break-words text-sm">
                      <code>{instruction}</code>{" "}
                      <TextLink href={definition === path ? editorHref(data, definition) : "#/doc/" + definition}>
                        Read {client} definition
                      </TextLink>
                    </ItemDescription>
                  </ItemContent>
                </Item>
              ))}
            </ItemGroup>
          </CardContent>
        </Card>
      ) : null}
      <MarkdownArticle source={document.markdown} path={document.path} />
    </>
  );
}
