import type { RGBA } from "@opentui/core";

type Color = { readonly base?: RGBA; readonly default?: RGBA };
type Theme = {
  readonly text: Color & {
    readonly muted?: RGBA;
    readonly subdued?: RGBA;
    readonly status?: { readonly running?: Color };
    readonly feedback: {
      readonly success: Color;
      readonly warning: Color;
      readonly error: Color;
      readonly info?: Color;
    };
  };
};

/** Resolve semantic colors across the beta and current OpenCode theme APIs. */
export function hudColor(theme: Theme, kind: "base" | "muted" | "running" | "success" | "warning" | "error") {
  const text = theme.text;
  const base = text.base ?? text.default;
  if (kind === "base") return base;
  if (kind === "muted") return text.muted ?? text.subdued ?? base;
  const color = kind === "running" ? (text.status?.running ?? text.feedback.info) : text.feedback[kind];
  return color?.base ?? color?.default ?? base;
}
