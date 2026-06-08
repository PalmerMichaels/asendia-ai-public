import type { Candidate, Job, PipelineStage, RecruiterTask, Scorecard } from "./types";

export const pipelineStages: PipelineStage[] = [
  "Sourced",
  "Contacted",
  "Screening",
  "Submitted",
  "Interviewing",
  "Offer"
];

export function calculateCandidateFit(candidate: Candidate, job: Job): Scorecard {
  const candidateSkills = candidate.skills.map((skill) => skill.toLowerCase());
  const matchedSkills = job.requirements.filter((requirement) =>
    candidateSkills.includes(requirement.toLowerCase())
  );
  const gaps = job.requirements.filter((requirement) => !matchedSkills.includes(requirement));

  const skillScore = (matchedSkills.length / job.requirements.length) * 48;
  const availabilityScore = Math.max(0, 18 - candidate.availabilityDays * 0.8);
  const rateDelta = candidate.desiredRate - job.billRate;
  const rateScore = rateDelta <= 0 ? 16 : Math.max(0, 16 - rateDelta * 0.9);
  const signalScore =
    candidate.signals.replyLikelihood * 10 + candidate.signals.retentionConfidence * 8;
  const urgencyBoost = job.urgency === "Urgent" && candidate.availabilityDays <= 7 ? 6 : 0;
  const compliancePenalty = candidate.signals.complianceReview ? 4 : 0;

  const score = Math.max(
    0,
    Math.min(
      100,
      Math.round(skillScore + availabilityScore + rateScore + signalScore + urgencyBoost - compliancePenalty)
    )
  );

  const reason = `${matchedSkills.length}/${job.requirements.length} requirements matched, ${candidate.availabilityDays}-day availability, ${Math.round(
    candidate.signals.replyLikelihood * 100
  )}% reply forecast`;

  return {
    candidateId: candidate.id,
    jobId: job.id,
    score,
    matchedSkills,
    gaps,
    reason
  };
}

export function groupCandidatesByStage(candidates: Candidate[]) {
  return pipelineStages.map((stage) => ({
    stage,
    candidates: candidates.filter((candidate) => candidate.stage === stage)
  }));
}

export function getScorecardsForJob(candidates: Candidate[], job: Job): Scorecard[] {
  return candidates
    .filter((candidate) => candidate.matchedJobIds.includes(job.id))
    .map((candidate) => calculateCandidateFit(candidate, job))
    .sort((left, right) => right.score - left.score);
}

export function createOutreachDraft(candidate: Candidate, job: Job) {
  const scorecard = calculateCandidateFit(candidate, job);
  const topSkill = scorecard.matchedSkills[0] ?? job.requirements[0];
  const preference = candidate.preferences[0] ?? "your current goals";

  return {
    subject: `${job.title} opportunity in ${job.location}`,
    body: [
      `Hi ${candidate.name.split(" ")[0]},`,
      `I am reviewing a ${job.employmentType.toLowerCase()} ${job.title} role with ${job.client}. Your background in ${topSkill} stood out for this opening, especially because you mentioned ${preference.toLowerCase()}.`,
      `The role is ${job.workMode.toLowerCase()} with a target start date of ${job.targetStart}. If the timing and scope look useful, I can share a recruiter-reviewed summary and confirm next steps.`,
      "This draft uses synthetic demo data and should be reviewed by a human recruiter before use."
    ].join("\n\n"),
    scorecard
  };
}

export function summarizeRecruiterMetrics(
  jobs: Job[],
  candidates: Candidate[],
  tasks: RecruiterTask[]
) {
  const allScorecards = jobs.flatMap((job) => getScorecardsForJob(candidates, job));
  const averageFit = allScorecards.length
    ? Math.round(allScorecards.reduce((total, scorecard) => total + scorecard.score, 0) / allScorecards.length)
    : 0;
  const responseForecast = candidates.length
    ? Math.round(
        (candidates.reduce((total, candidate) => total + candidate.signals.replyLikelihood, 0) /
          candidates.length) *
          100
      )
    : 0;
  const pipelineGoal = jobs.reduce((total, job) => total + job.pipelineGoal, 0);
  const submittedOrLater = candidates.filter((candidate) =>
    ["Submitted", "Interviewing", "Offer"].includes(candidate.stage)
  ).length;
  const openTasks = tasks.filter((task) => task.status !== "Blocked").length;
  const complianceQueue = candidates.filter((candidate) => candidate.signals.complianceReview).length;

  return {
    activeJobs: jobs.length,
    activeCandidates: candidates.length,
    averageFit,
    responseForecast,
    pipelineCoverage: pipelineGoal ? Math.round((candidates.length / pipelineGoal) * 100) : 0,
    submittedOrLater,
    openTasks,
    complianceQueue
  };
}

export function nextBestActions(candidate: Candidate, job: Job): string[] {
  const scorecard = calculateCandidateFit(candidate, job);
  const actions: string[] = [];

  if (scorecard.gaps.length > 0) {
    actions.push(`Confirm ${scorecard.gaps[0]} experience before client submission.`);
  }

  if (candidate.desiredRate > job.billRate) {
    actions.push("Resolve rate alignment with the client before scheduling a final interview.");
  }

  if (candidate.signals.complianceReview) {
    actions.push("Route credential and work authorization checks to the compliance queue.");
  }

  if (candidate.availabilityDays <= 7) {
    actions.push("Offer same-week screening slots while availability is warm.");
  }

  return actions.length ? actions : ["Prepare recruiter-reviewed submission packet."];
}

export function validateSeedData(
  jobs: Job[],
  candidates: Candidate[],
  tasks: RecruiterTask[]
): string[] {
  const errors: string[] = [];
  const jobIds = new Set(jobs.map((job) => job.id));
  const candidateIds = new Set(candidates.map((candidate) => candidate.id));
  const validStages = new Set(pipelineStages);

  if (jobs.length < 3) {
    errors.push("Expected at least three synthetic jobs.");
  }

  if (candidates.length < 6) {
    errors.push("Expected at least six synthetic candidates.");
  }

  jobs.forEach((job) => {
    if (!job.client || !job.title) {
      errors.push(`Job ${job.id} is missing a client or title.`);
    }

    if (job.requirements.length < 3) {
      errors.push(`Job ${job.id} should have at least three requirements.`);
    }
  });

  candidates.forEach((candidate) => {
    if (!validStages.has(candidate.stage)) {
      errors.push(`Candidate ${candidate.id} has an invalid stage.`);
    }

    if (!candidate.anonymized) {
      errors.push(`Candidate ${candidate.id} must be marked as synthetic/anonymized.`);
    }

    if (candidate.matchedJobIds.length === 0) {
      errors.push(`Candidate ${candidate.id} must be matched to at least one job.`);
    }

    candidate.matchedJobIds.forEach((jobId) => {
      if (!jobIds.has(jobId)) {
        errors.push(`Candidate ${candidate.id} references unknown job ${jobId}.`);
      }
    });
  });

  tasks.forEach((task) => {
    if (task.relatedJobId && !jobIds.has(task.relatedJobId)) {
      errors.push(`Task ${task.id} references unknown job ${task.relatedJobId}.`);
    }

    if (task.relatedCandidateId && !candidateIds.has(task.relatedCandidateId)) {
      errors.push(`Task ${task.id} references unknown candidate ${task.relatedCandidateId}.`);
    }
  });

  return errors;
}
