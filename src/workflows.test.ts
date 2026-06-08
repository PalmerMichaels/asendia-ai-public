import { describe, expect, it } from "vitest";
import { candidates, jobs, recruiterTasks } from "./data";
import {
  calculateCandidateFit,
  createOutreachDraft,
  getScorecardsForJob,
  summarizeRecruiterMetrics,
  validateSeedData
} from "./workflows";

describe("recruiting workflows", () => {
  it("validates the synthetic seed data", () => {
    expect(validateSeedData(jobs, candidates, recruiterTasks)).toEqual([]);
  });

  it("ranks candidates for a selected job by score", () => {
    const scorecards = getScorecardsForJob(candidates, jobs[0]);

    expect(scorecards.length).toBeGreaterThan(1);
    expect(scorecards[0].score).toBeGreaterThanOrEqual(scorecards[1].score);
    expect(scorecards[0].matchedSkills.length).toBeGreaterThan(0);
  });

  it("penalizes candidates who exceed the target bill rate", () => {
    const targetJob = jobs[0];
    const lowerRateCandidate = candidates.find((candidate) => candidate.id === "cand-amelia-patel")!;
    const higherRateCandidate = candidates.find((candidate) => candidate.id === "cand-jordan-ellis")!;

    expect(calculateCandidateFit(lowerRateCandidate, targetJob).score).toBeGreaterThan(
      calculateCandidateFit(higherRateCandidate, targetJob).score
    );
  });

  it("creates recruiter-reviewable outreach drafts", () => {
    const draft = createOutreachDraft(candidates[0], jobs[0]);

    expect(draft.subject).toContain(jobs[0].title);
    expect(draft.body).toContain("reviewed by a human recruiter");
  });

  it("summarizes recruiter performance metrics", () => {
    const metrics = summarizeRecruiterMetrics(jobs, candidates, recruiterTasks);

    expect(metrics.activeJobs).toBe(3);
    expect(metrics.activeCandidates).toBe(6);
    expect(metrics.averageFit).toBeGreaterThan(60);
    expect(metrics.complianceQueue).toBe(2);
  });
});
