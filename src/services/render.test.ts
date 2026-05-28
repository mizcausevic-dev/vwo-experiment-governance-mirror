import { describe, expect, test } from "vitest";

import { renderDocs, renderOverview } from "./render.js";

describe("render surfaces", () => {
  test("overview carries the new experiment governance title", () => {
    expect(renderOverview()).toContain("VWO Experiment Governance Mirror");
    expect(renderOverview()).toContain("/experiment-lane");
  });

  test("docs route exposes the CLI and API shape", () => {
    const html = renderDocs();
    expect(html).toContain("vwo-experiment-audit");
    expect(html).toContain("/api/guardrail-gaps");
  });
});
