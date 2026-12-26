// Reads the design system tokens from the stylesheet that the viewer installs, so the palette on a project page is
// the published one: a color added, changed, or removed in @fradelli/ui appears here with the next version.
export type Swatch = { name: string; token: string; value: string };
export type DesignTokens = {
  // Shade ("solid", "100", …) to its colors, in the order of the stylesheet.
  shades: Map<string, Swatch[]>;
  neutrals: Swatch[];
  fontSizes: { name: string; token: string; value: string }[];
};

function customProperties(): string[] {
  const names = new Set<string>();
  const visit = (rules: CSSRuleList) => {
    for (const rule of rules) {
      if (rule instanceof CSSStyleRule) for (const name of rule.style) if (name.startsWith("--fd-")) names.add(name);
      if ("cssRules" in rule) visit(rule.cssRules as CSSRuleList);
    }
  };
  for (const sheet of document.styleSheets) {
    try {
      visit(sheet.cssRules);
    } catch {
      // A stylesheet of another origin, such as Google Fonts, can't be read and holds no token.
    }
  }
  return [...names];
}

export function readTokens(): DesignTokens {
  const style = getComputedStyle(document.documentElement);
  const value = (token: string) => style.getPropertyValue(token).trim();
  const shades = new Map<string, Swatch[]>();
  const neutrals: Swatch[] = [];
  const fontSizes: DesignTokens["fontSizes"] = [];
  for (const token of customProperties()) {
    const category = token.match(/^--fd-color-category-([a-z]+)-([a-z0-9]+)$/);
    const neutral = token.match(/^--fd-primitive-color-neutral-([a-z0-9]+)$/);
    const size = token.match(/^--fd-font-size-([a-z0-9]+)$/);
    // "foreground" is the text color for a category, not a shade of it.
    if (category && category[2] !== "foreground") {
      shades.set(category[2], [...(shades.get(category[2]) ?? []), { name: category[1], token, value: value(token) }]);
    } else if (neutral) neutrals.push({ name: neutral[1], token, value: value(token) });
    else if (size) fontSizes.push({ name: size[1], token, value: value(token) });
  }
  return { shades, neutrals, fontSizes: fontSizes.sort((a, b) => Number.parseFloat(a.value) - Number.parseFloat(b.value)) };
}
