// The brand of one project: its artwork on dark and light backgrounds, its colors, and its files.
import { Button } from "@fradelli/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@fradelli/ui/card";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemTitle } from "@fradelli/ui/item";
import { Download, FileText } from "@fradelli/ui/lucide-icons";
import { useState } from "react";
import type { Brand } from "../data/types";
import { ColorButton, CopyMessage, swatchGrid, useCopy } from "./CopyValue";
import { OptionToggle } from "./OptionToggle";

type Layout = "horizontal" | "stacked" | "symbol";
type Background = "dark" | "light";
type Size = "fit" | "64" | "32" | "16";

// The two backgrounds the artwork is drawn for, from the design system neutrals.
const BACKGROUND: Record<Background, string> = {
  dark: "var(--fd-primitive-color-neutral-950)",
  light: "var(--fd-primitive-color-neutral-50)",
};
const GROUPS = [
  { folder: "exports/lockup/", title: "Name and symbol" },
  { folder: "exports/symbol/", title: "Symbol" },
  { folder: "exports/social/", title: "Social networks" },
];

export function BrandKit({ brand }: { brand: Brand }) {
  const [version, setVersion] = useState("variant");
  const variant = version === "variant" ? brand.variant : undefined;
  const artwork = variant ?? brand;
  const kitPath = variant ? `/brands/${brand.id}/${variant.folder}` : `/brands/${brand.id}`;
  const archiveName = variant ? `${variant.folder.split("/").at(-1)}.zip` : `${brand.id}-brand-kit.zip`;
  const fileUrl = (path: string) => `${kitPath}/${path}`;
  const [layout, setLayout] = useState<Layout>("horizontal");
  const [background, setBackground] = useState<Background>("dark");
  const [size, setSize] = useState<Size>("fit");
  const { message, copy } = useCopy();
  const path =
    layout === "symbol"
      ? `exports/symbol/${brand.id}-transparent-512.png`
      : `exports/lockup/${brand.id}-${layout}-on-${background}-2048.png`;
  const pixels = layout === "symbol" && size !== "fit" ? Number(size) : null;

  return (
    <div className="flex flex-col gap-3">
      <Card size="sm" surface="solid">
        <CardContent className="flex flex-col gap-4">
          <p className="max-w-3xl text-sm">{brand.meaning}</p>
          {brand.variant ? (
            <OptionToggle
              label="Version"
              value={version}
              onChange={setVersion}
              options={[
                { value: "variant", label: brand.variant.label },
                { value: "vivid", label: "Vivid" },
              ]}
            />
          ) : null}
          <div className="flex flex-wrap gap-4">
            <OptionToggle
              label="Artwork"
              value={layout}
              onChange={setLayout}
              options={[
                { value: "horizontal", label: "Horizontal" },
                { value: "stacked", label: "Stacked" },
                { value: "symbol", label: "Symbol" },
              ]}
            />
            <OptionToggle
              label="Background"
              value={background}
              onChange={setBackground}
              options={[
                { value: "dark", label: "Dark" },
                { value: "light", label: "Light" },
              ]}
            />
            {layout === "symbol" ? (
              <OptionToggle
                label="Size"
                value={size}
                onChange={setSize}
                options={[
                  { value: "fit", label: "Fit" },
                  { value: "64", label: "64 px" },
                  { value: "32", label: "32 px" },
                  { value: "16", label: "16 px" },
                ]}
              />
            ) : null}
          </div>
          <div className="flex h-56 items-center justify-center rounded-lg border border-border p-4 sm:h-80" style={{ background: BACKGROUND[background] }}>
            <img
              src={fileUrl(path)}
              alt={`${brand.name} ${layout === "symbol" ? "symbol" : `${layout} lockup`} on a ${background} background`}
              className={pixels ? undefined : "max-h-full max-w-full object-contain"}
              {...(pixels ? { width: pixels, height: pixels } : {})}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm">
              <a href={`${kitPath}.zip`} download={archiveName}>
                <Download aria-hidden="true" data-icon="inline-start" />
                Download brand kit
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={fileUrl(path)} download>
                <Download aria-hidden="true" data-icon="inline-start" />
                Download this image
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <a href={`#/doc${kitPath}/README.md`}>
                <FileText aria-hidden="true" data-icon="inline-start" />
                Read brand guide
              </a>
            </Button>
            {variant ? (
              <Button asChild size="sm" variant="outline">
                <a href={fileUrl("brand-board.png")} download>
                  <Download aria-hidden="true" data-icon="inline-start" />
                  Download brand board
                </a>
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {artwork.colors.length ? (
        <Card size="sm" surface="solid">
          <CardHeader>
            <CardTitle>
              <h3>Artwork colors</h3>
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground">Colors of the symbol only. The interface uses the design system below.</p>
            <div className={swatchGrid}>
              {artwork.colors.map((color) => (
                <ColorButton key={color.value} name={color.name} value={color.value} copies={color.value} onCopy={(text) => void copy(text)} />
              ))}
            </div>
            <CopyMessage message={message} />
          </CardContent>
        </Card>
      ) : null}

      <div className="grid gap-3 lg:grid-cols-3">
        {GROUPS.map((group) => (
          <Card key={group.folder} size="sm" surface="solid" className="min-w-0">
            <CardHeader>
              <CardTitle>
                <h3>{group.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ItemGroup className="gap-2">
                {artwork.assets
                  .filter((asset) => asset.path.startsWith(group.folder))
                  .map((asset) => {
                    const name = asset.path.slice(group.folder.length);
                    return (
                      <Item key={asset.path} role="listitem" variant="outline" size="sm" className="flex-nowrap">
                        <ItemContent className="min-w-0">
                          <ItemTitle className="w-auto text-xs break-all">{name}</ItemTitle>
                          {asset.width ? (
                            <ItemDescription className="text-xs">
                              {asset.width} × {asset.height} px
                            </ItemDescription>
                          ) : null}
                        </ItemContent>
                        <ItemActions>
                          <Button asChild variant="ghost" size="icon">
                            <a href={fileUrl(asset.path)} download aria-label={`Download ${name}`}>
                              <Download aria-hidden="true" />
                            </a>
                          </Button>
                        </ItemActions>
                      </Item>
                    );
                  })}
              </ItemGroup>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
