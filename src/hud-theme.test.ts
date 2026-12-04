import type { RGBA } from "@opentui/core";
import { describe, expect, it } from "vitest";
import { hudColor } from "./hud-theme.js";

// Identity markers avoid loading OpenTUI's native renderer in unit tests.
const base = {} as RGBA;
const muted = {} as RGBA;
const running = {} as RGBA;
const success = {} as RGBA;
const warning = {} as RGBA;
const error = {} as RGBA;
const expected = { base, muted, running, success, warning, error };

describe("HUD theme compatibility", () => {
  it("renders current theme colors without the removed text.status object", () => {
    const theme = {
      text: {
        base,
        muted,
        feedback: {
          info: { base: running },
          success: { base: success },
          warning: { base: warning },
          error: { base: error },
        },
      },
    };
    for (const kind of Object.keys(expected) as (keyof typeof expected)[]) {
      expect(hudColor(theme, kind)).toBe(expected[kind]);
    }
  });

  it("preserves beta theme colors", () => {
    const theme = {
      text: {
        default: base,
        subdued: muted,
        status: { running: { default: running } },
        feedback: {
          success: { default: success },
          warning: { default: warning },
          error: { default: error },
        },
      },
    };
    for (const kind of Object.keys(expected) as (keyof typeof expected)[]) {
      expect(hudColor(theme, kind)).toBe(expected[kind]);
    }
  });

  it("reads changed theme tokens on every call", () => {
    const theme = { text: { base, feedback: { success: {}, warning: {}, error: {} } } };
    expect(hudColor(theme, "running")).toBe(base);
    theme.text.base = running;
    expect(hudColor(theme, "running")).toBe(running);
  });
});
