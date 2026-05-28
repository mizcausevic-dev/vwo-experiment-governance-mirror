// SPDX-License-Identifier: AGPL-3.0-or-later

import {
  experimentLane,
  guardrailGaps,
  releasePosture,
  summary
} from "../src/services/vwoExperimentGovernanceMirrorService.js";

console.log("vwo-experiment-governance-mirror demo");
console.log(JSON.stringify(summary(), null, 2));
console.log(`experiment lanes: ${experimentLane().length}`);
console.log(`guardrail gap findings: ${guardrailGaps().length}`);
console.log(`release packets: ${releasePosture().length}`);
