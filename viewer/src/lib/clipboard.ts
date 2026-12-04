// Copies text to the clipboard. Over --host from another computer the page is not a secure context and has no
// clipboard API, so this rejects and the caller shows the text to copy by hand.
export async function copyText(text: string): Promise<void> {
  if (!window.isSecureContext || !navigator.clipboard?.writeText) throw new Error("The clipboard is not available.");
  await navigator.clipboard.writeText(text);
}
