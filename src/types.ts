export type PipelineStage =
  | "Sourced"
  | "Contacted"
  | "Screening"
  | "Submitted"
  | "Interviewing"
  | "Offer";

export type Priority = "Low" | "Medium" | "High" | "Urgent";

export type Job = {
  id: string;
  client: string;
  title: string;
  location: string;
  workMode: "Onsite" | "Hybrid" | "Remote";
  employmentType: "Contract" | "Contract-to-hire" | "Direct hire";
  billRate: number;
  urgency: Priority;
  openDate: string;
  slaDays: number;
  targetStart: string;
  owner: string;
  pipelineGoal: number;
  requirements: string[];
  dealDrivers: string[];
  riskFlags: string[];
  integrationRefs: {
    atsTicket: string;
    clientPortal: string;
    emailThread: string;
  };
};

export type Candidate = {
  id: string;
  name: string;
  currentTitle: string;
  location: string;
  desiredRate: number;
  availabilityDays: number;
  stage: PipelineStage;
  source: string;
  skills: string[];
  matchedJobIds: string[];
  lastTouch: string;
  preferences: string[];
  screeningNotes: string[];
  signals: {
    replyLikelihood: number;
    retentionConfidence: number;
    complianceReview: boolean;
  };
  anonymized: boolean;
};

export type RecruiterTask = {
  id: string;
  title: string;
  owner: string;
  priority: Priority;
  dueInHours: number;
  relatedJobId?: string;
  relatedCandidateId?: string;
  status: "Open" | "Blocked" | "Waiting";
};

export type MockIntegration = {
  name: string;
  category: "ATS" | "Calendar" | "Email" | "Payroll" | "Job board";
  status: "Sandbox synced" | "Needs review" | "Mock only";
  lastSync: string;
  records: number;
  description: string;
};

export type Scorecard = {
  candidateId: string;
  jobId: string;
  score: number;
  matchedSkills: string[];
  gaps: string[];
  reason: string;
};
