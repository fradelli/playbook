// The design system of a project: the version its repository declares, and the shared palette and typography.
// Nothing here is a copy: versions come from each manifest and tokens from the installed @fradelli/ui.
import manifest from "@fradelli/ui/package.json";
import { Badge } from "@fradelli/ui/badge";
import { Button } from "@fradelli/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { ExternalLink } from "@fradelli/ui/lucide-icons";
import { Spinner } from "@fradelli/ui/spinner";
import { useEffect, useMemo, useState } from "react";
import type { DesignSystemVersions } from "../data/types";
import { useRoadmapContext } from "../lib/context";
import { readTokens } from "../lib/tokens";
import { ColorButton, CopyMessage, swatchGrid, useCopy } from "./CopyValue";
import { OptionToggle } from "./OptionToggle";
import { EmptyNote } from "./pieces";

const CATALOG = "https://fradelli.github.io/design-system/";

function useVersions() {
  const { data } = useRoadmapContext();
  const [state, setState] = useState<{ versions: DesignSystemVersions | null; failed: boolean }>({ versions: null, failed: false });
  useEffect(() => {
    let disposed = false;
    fetch("design-system.json", { cache: "no-store" })
      .then((response) => (response.ok ? (response.json() as Promise<DesignSystemVersions>) : Promise.reject(new Error(response.statusText))))
      .then((versions) => !disposed && setState({ versions, failed: false }))
      .catch(() => !disposed && setState((previous) => ({ ...previous, failed: true })));
    return () => {
      disposed = true;
    };
    // A redraw of the roadmap may bring another profile.
  }, [data.generatedAt]);
  return state;
}

function Versions({ project }: { project: string }) {
  const { versions, failed } = useVersions();
  if (!versions) {
    return failed ? (
      <EmptyNote>The versions could not be read. Reload the page to try again.</EmptyNote>
    ) : (
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <Spinner aria-label="Reading the versions" />
        Reading the version from the repository…
      </p>
    );
  }
  const declared = versions.declared.filter((item) => item.project === project);
  return (
    <ItemGroup className="gap-2">
      {declared.map((item) => (
        <Item key={item.branch} role="listitem" variant="outline" size="sm">
          <ItemContent className="min-w-0">
            <ItemTitle className="w-auto flex-wrap">
              <code className="break-all">
                {versions.package}
                {item.version ? ` ${item.version}` : ""}
              </code>
              {item.version && item.version === versions.latest ? <Badge variant="secondary">Latest release</Badge> : null}
            </ItemTitle>
            <ItemDescription className="line-clamp-none">
              {item.error
                ? `The manifest of the branch ${item.branch} could not be read.`
                : item.version
                  ? `Declared on the branch ${item.branch}.${versions.latest && item.version !== versions.latest ? ` The latest release is ${versions.latest}.` : ""}`
                  : `The branch ${item.branch} does not declare the design system.`}
            </ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button asChild variant="ghost" size="sm">
              <a href={item.url} target="_blank" rel="noopener" aria-label={`Open the manifest of the branch ${item.branch}`}>
                Manifest
                <ExternalLink aria-hidden="true" data-icon="inline-end" />
              </a>
            </Button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

function Palette() {
  const tokens = useMemo(readTokens, []);
  const [shade, setShade] = useState("solid");
  const { message, copy } = useCopy();
  const onCopy = (text: string) => void copy(text);
  return (
    <>
      <Card size="sm" surface="solid">
        <CardHeader>
          <CardTitle>
            <h3>Colors</h3>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <OptionToggle label="Shade" value={shade} onChange={setShade} options={[...tokens.shades.keys()].map((name) => ({ value: name, label: name }))} />
          <div className={swatchGrid}>
            {(tokens.shades.get(shade) ?? []).map((color) => (
              <ColorButton key={color.token} name={color.name} value={color.value} copies={`var(${color.token})`} onCopy={onCopy} />
            ))}
          </div>
          <h4 className="text-xs font-medium text-muted-foreground">Neutrals</h4>
          <div className={swatchGrid}>
            {tokens.neutrals.map((color) => (
              <ColorButton key={color.token} name={color.name} value={color.value} copies={`var(${color.token})`} onCopy={onCopy} />
            ))}
          </div>
          <CopyMessage message={message} />
        </CardContent>
      </Card>
      <Card size="sm" surface="solid">
        <CardHeader>
          <CardTitle>
            <h3>Typography</h3>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <p className="font-heading text-2xl font-semibold">Figtree for titles</p>
          <p>IBM Plex Sans for text, fields, and controls</p>
          <ul className="flex flex-col gap-2">
            {tokens.fontSizes.map((size) => (
              <li key={size.token} className="flex min-w-0 flex-wrap items-baseline gap-x-3">
                <span style={{ fontSize: `var(${size.token})` }}>Sample text</span>
                <code className="break-all text-muted-foreground">
                  {size.name} · {size.value}
                </code>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  );
}

export function DesignSystem({ project }: { project: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Card size="sm" surface="solid">
        <CardContent className="flex flex-col gap-3">
          <Versions project={project} />
          <p className="max-w-3xl text-xs text-muted-foreground">
            Every project shares one design system. The colors and sizes below come from version {manifest.version}, the one this viewer installs. To
            change them, change the design system repository and publish a version.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <a href={CATALOG} target="_blank" rel="noopener">
                Open component catalog
                <ExternalLink aria-hidden="true" data-icon="inline-end" />
              </a>
            </Button>
            {project === "design-system" ? null : (
              <Button asChild size="sm" variant="outline">
                <a href="#/project/design-system">Open Design system project</a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
      <Palette />
    </div>
  );
}
