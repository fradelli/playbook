// Shows whether a screen stayed or was replaced during an action. Run it in the page, before the
// action, with the selectors of what must stay; run `screenContinuity.report()` after the action.
// It reads the page and changes nothing. The procedure is in ../workflows/reuse-components.md.
window.screenContinuity = {
  start(...selectors) {
    const visible = (element) => element.getClientRects().length > 0;
    const name = (element) => (element.getAttribute("aria-label") ?? element.textContent).trim();
    const position = () => ({ address: location.pathname + location.search, scroll: scrollY });
    const main = () => document.querySelector("main") ?? document.body;
    const outline = () =>
      [...main().querySelectorAll("h1, h2, h3, button")].filter(visible).map(name).join(" | ");
    const before = position();
    const kept = selectors.map((selector) => [selector, document.querySelector(selector)]);
    const missing = kept.filter(([, element]) => !element).map(([selector]) => selector);
    if (missing.length) throw new Error(`Not on the page: ${missing.join(", ")}`);
    const moments = [outline()];
    let loading = false;
    const observer = new MutationObserver(() => {
      loading ||= !!document.querySelector('[aria-busy="true"], [data-slot*="skeleton"]');
      const now = outline();
      if (now !== moments.at(-1) && moments.length < 30) moments.push(now);
    });
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    this.report = () => {
      observer.disconnect();
      return {
        kept: Object.fromEntries(kept.map(([selector, element]) => [selector, element.isConnected])),
        before,
        after: position(),
        loading,
        moments,
      };
    };
  },
};
