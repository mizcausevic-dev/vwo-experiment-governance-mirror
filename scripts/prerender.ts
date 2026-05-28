// SPDX-License-Identifier: AGPL-3.0-or-later

import { mkdir, writeFile } from "node:fs/promises";

import {
  experimentLane,
  guardrailGaps,
  payload,
  releasePosture,
  summary,
  verification
} from "../src/services/vwoExperimentGovernanceMirrorService.js";
import {
  renderDocs,
  renderExperimentLane,
  renderGuardrailGaps,
  renderOverview,
  renderReleasePosture,
  renderValidation
} from "../src/services/render.js";

async function writePage(route: string, html: string) {
  const directory = route === "/" ? "site" : `site${route}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, html, "utf8");
}

async function writeJson(name: string, value: unknown) {
  await mkdir("site/api", { recursive: true });
  await writeFile(`site/api/${name}.json`, JSON.stringify(value, null, 2), "utf8");
}

await writePage("/", renderOverview());
await writePage("/experiment-lane", renderExperimentLane());
await writePage("/guardrail-gaps", renderGuardrailGaps());
await writePage("/release-posture", renderReleasePosture());
await writePage("/verification", renderValidation());
await writePage("/docs", renderDocs());

await writeJson("summary", summary());
await writeJson("experiment-lane", experimentLane());
await writeJson("guardrail-gaps", guardrailGaps());
await writeJson("release-posture", releasePosture());
await writeJson("verification", verification());
await writeJson("sample", payload());
