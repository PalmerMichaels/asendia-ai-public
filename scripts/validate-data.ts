import { candidates, jobs, mockIntegrations, recruiterTasks } from "../src/data";
import {
  getScorecardsForJob,
  summarizeRecruiterMetrics,
  validateSeedData
} from "../src/workflows";

const errors = validateSeedData(jobs, candidates, recruiterTasks);

if (errors.length > 0) {
  console.error("Synthetic data validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

const metrics = summarizeRecruiterMetrics(jobs, candidates, recruiterTasks);
const everyJobHasScorecard = jobs.every((job) => getScorecardsForJob(candidates, job).length > 0);

if (!everyJobHasScorecard) {
  console.error("Each job must have at least one candidate scorecard.");
  process.exit(1);
}

if (mockIntegrations.length < 4) {
  console.error("Expected at least four mock integrations.");
  process.exit(1);
}

console.log("Synthetic recruiting data validated.");
console.log(`${metrics.activeJobs} jobs, ${metrics.activeCandidates} candidates, ${mockIntegrations.length} mock integrations.`);
console.log(`Average fit: ${metrics.averageFit}%, reply forecast: ${metrics.responseForecast}%.`);
