// SPDX-License-Identifier: AGPL-3.0-or-later

import type { VwoExperimentGovernanceExport } from "../types.js";

export const sampleVwoExperimentGovernancePayload: VwoExperimentGovernanceExport = {
  programs: [
    {
      id: "EXP-104",
      experiment: "Pricing page CTA test",
      audience: "US SMB traffic > paid acquisition cohort",
      platform: "VWO + Snowflake",
      owner: "Growth Engineering",
      status: "AT_RISK",
      workflowHealthy: false,
      hoursToLaunch: 13,
      packet: "pricing-rollout packet",
      excerpt: "Need one source of truth for targeting, holdout, and metric posture before the CTA test goes live.",
      nextAction: "Restore targeting evidence and close the stale holdout packet."
    },
    {
      id: "EXP-211",
      experiment: "Homepage social-proof variant",
      audience: "Returning web visitors by ICP cohort",
      platform: "VWO + GA4",
      owner: "Lifecycle Growth",
      status: "ON_TRACK",
      workflowHealthy: true,
      hoursToLaunch: 20,
      packet: "homepage-release packet",
      excerpt: "Release and holdout checkpoints are healthy, but the final metric archive should still be attached.",
      nextAction: "Confirm the metric archive and keep the homepage launch window green."
    },
    {
      id: "EXP-318",
      experiment: "Onboarding offer gate",
      audience: "Net-new trial starts in the high-intent segment",
      platform: "VWO + Klaviyo",
      owner: "MarTech Operations",
      status: "AT_RISK",
      workflowHealthy: false,
      hoursToLaunch: 8,
      packet: "onboarding-gate packet",
      excerpt: "Targeting logic, release approvals, and measurement guardrails are still split across marketing and RevOps teams.",
      nextAction: "Repair the release posture before the onboarding experiment goes live."
    }
  ],
  packets: [
    {
      id: "PKT-801",
      programId: "EXP-104",
      experiment: "Pricing page CTA test",
      audience: "US SMB traffic > paid acquisition cohort",
      platform: "VWO + Snowflake",
      owner: "Growth Engineering",
      domain: "TARGETING",
      kind: "TargetingEvidence",
      severity: "high",
      status: "OPEN",
      scope: "Traffic eligibility proof",
      principal: "pricing-targeting",
      message: "Targeting evidence still does not reconcile traffic eligibility with the paid-acquisition audience export.",
      openedAt: "2026-05-24T14:00:00Z",
      dueAt: "2026-05-28T17:00:00Z"
    },
    {
      id: "PKT-802",
      programId: "EXP-104",
      experiment: "Pricing page CTA test",
      audience: "US SMB traffic > paid acquisition cohort",
      platform: "VWO + Snowflake",
      owner: "RevOps Governance",
      domain: "HOLDOUT",
      kind: "HoldoutIntegrity",
      severity: "medium",
      status: "OPEN",
      scope: "Control-group integrity",
      principal: "pricing-holdout",
      message: "The experiment still lacks one consolidated holdout artifact for the excluded traffic slice and ramp logic.",
      openedAt: "2026-05-26T13:00:00Z",
      dueAt: "2026-05-29T18:00:00Z"
    },
    {
      id: "PKT-910",
      programId: "EXP-211",
      experiment: "Homepage social-proof variant",
      audience: "Returning web visitors by ICP cohort",
      platform: "VWO + GA4",
      owner: "Lifecycle Growth",
      domain: "MEASUREMENT",
      kind: "MeasurementConfig",
      severity: "low",
      status: "RESOLVED",
      scope: "Primary metric mapping review",
      principal: "homepage-metrics",
      message: "Measurement packet approved and archived against the homepage control and variant.",
      openedAt: "2026-05-20T12:00:00Z",
      dueAt: "2026-05-22T12:00:00Z"
    },
    {
      id: "PKT-1011",
      programId: "EXP-318",
      experiment: "Onboarding offer gate",
      audience: "Net-new trial starts in the high-intent segment",
      platform: "VWO + Klaviyo",
      owner: "MarTech Operations",
      domain: "RELEASE",
      kind: "ReleaseReadiness",
      severity: "high",
      status: "OPEN",
      scope: "Rollout readiness",
      principal: "onboarding-release",
      message: "Release safeguards are incomplete for the onboarding gate; the test could ship before the latest QA and rollback evidence are locked.",
      openedAt: "2026-05-23T10:30:00Z",
      dueAt: "2026-05-27T16:00:00Z"
    },
    {
      id: "PKT-1012",
      programId: "EXP-318",
      experiment: "Onboarding offer gate",
      audience: "Net-new trial starts in the high-intent segment",
      platform: "VWO + Klaviyo",
      domain: "MEASUREMENT",
      kind: "MeasurementConfig",
      severity: "high",
      status: "OPEN",
      scope: "Primary metric and holdout chain",
      principal: "onboarding-measurement",
      message: "The onboarding experiment still lacks one owner-safe measurement chain for holdout logic and downstream revenue proof.",
      openedAt: "2026-05-22T15:00:00Z",
      dueAt: "2026-05-27T15:00:00Z"
    }
  ]
};

export const experimentLanePackets = [
  {
    id: "targeting-lane",
    lane: "Targeting evidence lane",
    owner: "Growth Engineering",
    focus: "Eligibility proof, exclusions, and traffic allocation posture",
    status: "RED",
    note: "Missing targeting evidence is the fastest way to turn an experiment into a customer-trust and data-quality problem.",
    nextAction: "Reconcile the targeting ledger and close the missing evidence packet."
  },
  {
    id: "holdout-lane",
    lane: "Holdout integrity lane",
    owner: "RevOps Governance",
    focus: "Control groups, exclusions, and ramp hygiene",
    status: "YELLOW",
    note: "Holdout posture is partially healthy, but one packet is still open against a sensitive pricing experiment.",
    nextAction: "Collapse duplicate holdout rules into one release-safe evidence packet."
  },
  {
    id: "release-lane",
    lane: "Release lane",
    owner: "MarTech Operations",
    focus: "QA readiness, rollback posture, and rollout safety",
    status: "RED",
    note: "Release posture is degraded for the onboarding test because QA and rollback proof are not fully locked.",
    nextAction: "Restore the rollout guardrail before release."
  },
  {
    id: "measurement-lane",
    lane: "Measurement lane",
    owner: "Analytics + Attribution",
    focus: "Primary metrics, holdout trust, and revenue proof",
    status: "YELLOW",
    note: "Measurement evidence exists, but some exception packets still depend on manual coordination.",
    nextAction: "Assign the remaining high-severity packet and validate the metric path."
  }
];

export const releasePackets = [
  {
    packetId: "REL-17",
    lane: "Pricing page CTA test",
    completenessScore: 56,
    owner: "Growth Engineering",
    status: "RED",
    blocker: "Targeting proof and holdout packet are still split across teams.",
    launchWindowHours: 13,
    decisionNote: "Do not launch until the targeting and holdout packets are reconciled."
  },
  {
    packetId: "REL-24",
    lane: "Homepage social-proof variant",
    completenessScore: 90,
    owner: "Lifecycle Growth",
    status: "GREEN",
    blocker: "No active blocker. Final metric archive still recommended.",
    launchWindowHours: 20,
    decisionNote: "Safe to schedule once the metric archive is attached."
  },
  {
    packetId: "REL-33",
    lane: "Onboarding offer gate",
    completenessScore: 60,
    owner: "MarTech Operations",
    status: "RED",
    blocker: "Release safeguards and measurement chain are incomplete for the onboarding experiment.",
    launchWindowHours: 8,
    decisionNote: "Hold until QA, rollback posture, and metric proof are validated."
  },
  {
    packetId: "REL-41",
    lane: "Audience split fallback",
    completenessScore: 79,
    owner: "RevOps Governance",
    status: "YELLOW",
    blocker: "Fallback exclusion review is still manual for one traffic branch.",
    launchWindowHours: 15,
    decisionNote: "Can clear if the fallback owner and exclusion archive are locked in the next cycle."
  }
];
