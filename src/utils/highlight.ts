export type HighlightPart = { text: string; highlighted: boolean };
export type HighlightResult = { parts: HighlightPart[]; error?: string };

export function highlightMatches(
  text: string,
  pattern: string,
  flags: string
): HighlightResult {
  if (!pattern) return { parts: [{ text, highlighted: false }] };

  try {
    const regex = new RegExp(pattern, flags);
    const parts: HighlightPart[] = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      const start = match.index;
      const end = regex.lastIndex;
      if (start > lastIndex)
        parts.push({ text: text.slice(lastIndex, start), highlighted: false });
      parts.push({ text: text.slice(start, end), highlighted: true });
      lastIndex = end;
      if (!regex.global) break;
    }

    if (lastIndex < text.length)
      parts.push({ text: text.slice(lastIndex), highlighted: false });

    return { parts };
  } catch (e: unknown) {
    const message =
      e instanceof Error ? e.message : "Invalid regular expression";
    return { parts: [{ text, highlighted: false }], error: message };
  }
}
