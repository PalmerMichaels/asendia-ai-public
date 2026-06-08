import type { Candidate, Job, MockIntegration, RecruiterTask } from "./types";

export const jobs: Job[] = [
  {
    id: "job-ops-nurse-01",
    client: "Northstar Care Partners",
    title: "Clinic Operations Nurse",
    location: "Columbus, OH",
    workMode: "Onsite",
    employmentType: "Contract-to-hire",
    billRate: 86,
    urgency: "Urgent",
    openDate: "2026-06-03",
    slaDays: 5,
    targetStart: "2026-06-17",
    owner: "Maya",
    pipelineGoal: 5,
    requirements: ["RN license", "triage", "patient scheduling", "EHR"],
    dealDrivers: ["Same-week shortlist", "Prior ambulatory care", "Low onboarding risk"],
    riskFlags: ["Credential verification required", "Client requires onsite interview"],
    integrationRefs: {
      atsTicket: "ATS-1042",
      clientPortal: "CP-NORTH-77",
      emailThread: "thread-northstar-ops"
    }
  },
  {
    id: "job-warehouse-02",
    client: "Harborline Logistics",
    title: "Warehouse Shift Supervisor",
    location: "Savannah, GA",
    workMode: "Onsite",
    employmentType: "Contract",
    billRate: 52,
    urgency: "High",
    openDate: "2026-06-01",
    slaDays: 7,
    targetStart: "2026-06-24",
    owner: "Owen",
    pipelineGoal: 4,
    requirements: ["WMS", "OSHA", "shift planning", "forklift safety"],
    dealDrivers: ["Night shift coverage", "Safety record", "Peak season readiness"],
    riskFlags: ["Background check lead time"],
    integrationRefs: {
      atsTicket: "ATS-1188",
      clientPortal: "CP-HARBOR-12",
      emailThread: "thread-harborline-supervisor"
    }
  },
  {
    id: "job-revenue-analyst-03",
    client: "CivicPoint Services",
    title: "Revenue Operations Analyst",
    location: "Denver, CO",
    workMode: "Hybrid",
    employmentType: "Direct hire",
    billRate: 72,
    urgency: "Medium",
    openDate: "2026-05-28",
    slaDays: 10,
    targetStart: "2026-07-08",
    owner: "Maya",
    pipelineGoal: 6,
    requirements: ["Salesforce", "SQL", "forecasting", "stakeholder updates"],
    dealDrivers: ["Analytical writing", "Executive-ready reporting", "Hybrid availability"],
    riskFlags: ["Compensation range alignment"],
    integrationRefs: {
      atsTicket: "ATS-1214",
      clientPortal: "CP-CIVIC-31",
      emailThread: "thread-civicpoint-revops"
    }
  }
];

export const candidates: Candidate[] = [
  {
    id: "cand-amelia-patel",
    name: "Amelia Patel",
    currentTitle: "Ambulatory RN Lead",
    location: "Columbus, OH",
    desiredRate: 79,
    availabilityDays: 6,
    stage: "Screening",
    source: "Referral program",
    skills: ["RN license", "triage", "patient scheduling", "EHR", "charge nurse"],
    matchedJobIds: ["job-ops-nurse-01"],
    lastTouch: "2026-06-07",
    preferences: ["Day shift", "Clinic setting", "Contract-to-hire"],
    screeningNotes: [
      "Led intake desk for a multi-site clinic group.",
      "Wants predictable patient volume and transparent conversion terms."
    ],
    signals: {
      replyLikelihood: 0.86,
      retentionConfidence: 0.78,
      complianceReview: true
    },
    anonymized: true
  },
  {
    id: "cand-jordan-ellis",
    name: "Jordan Ellis",
    currentTitle: "Travel RN",
    location: "Dayton, OH",
    desiredRate: 91,
    availabilityDays: 3,
    stage: "Submitted",
    source: "Nurture list",
    skills: ["RN license", "triage", "EHR", "patient education"],
    matchedJobIds: ["job-ops-nurse-01"],
    lastTouch: "2026-06-08",
    preferences: ["Short commute", "Four-day week", "Fast credentialing"],
    screeningNotes: [
      "Strong patient education examples from urgent care work.",
      "Rate is above target and needs client approval before final interview."
    ],
    signals: {
      replyLikelihood: 0.74,
      retentionConfidence: 0.65,
      complianceReview: true
    },
    anonymized: true
  },
  {
    id: "cand-luis-martinez",
    name: "Luis Martinez",
    currentTitle: "Warehouse Operations Lead",
    location: "Savannah, GA",
    desiredRate: 48,
    availabilityDays: 9,
    stage: "Interviewing",
    source: "Job board import",
    skills: ["WMS", "OSHA", "shift planning", "forklift safety", "cycle counts"],
    matchedJobIds: ["job-warehouse-02"],
    lastTouch: "2026-06-06",
    preferences: ["Night shift", "Safety-focused team", "Weekly pay"],
    screeningNotes: [
      "Reduced incident rate in prior facility by standardizing shift huddles.",
      "Can start after completing notice period."
    ],
    signals: {
      replyLikelihood: 0.81,
      retentionConfidence: 0.83,
      complianceReview: false
    },
    anonymized: true
  },
  {
    id: "cand-priya-shah",
    name: "Priya Shah",
    currentTitle: "Inventory Coordinator",
    location: "Pooler, GA",
    desiredRate: 46,
    availabilityDays: 2,
    stage: "Contacted",
    source: "Talent rediscovery",
    skills: ["WMS", "forklift safety", "cycle counts", "team training"],
    matchedJobIds: ["job-warehouse-02"],
    lastTouch: "2026-06-05",
    preferences: ["Second shift", "Growth path", "Hands-on team"],
    screeningNotes: [
      "Has led small teams during seasonal peaks.",
      "Needs deeper OSHA walkthrough before client submission."
    ],
    signals: {
      replyLikelihood: 0.68,
      retentionConfidence: 0.72,
      complianceReview: false
    },
    anonymized: true
  },
  {
    id: "cand-sam-rivera",
    name: "Sam Rivera",
    currentTitle: "Revenue Operations Specialist",
    location: "Denver, CO",
    desiredRate: 70,
    availabilityDays: 14,
    stage: "Screening",
    source: "CRM campaign",
    skills: ["Salesforce", "SQL", "forecasting", "stakeholder updates", "dashboard QA"],
    matchedJobIds: ["job-revenue-analyst-03"],
    lastTouch: "2026-06-07",
    preferences: ["Hybrid", "Mission-driven client", "Direct hire"],
    screeningNotes: [
      "Built renewal forecast process for a distributed services team.",
      "Wants clear scope around analyst versus admin responsibilities."
    ],
    signals: {
      replyLikelihood: 0.79,
      retentionConfidence: 0.8,
      complianceReview: false
    },
    anonymized: true
  },
  {
    id: "cand-taylor-nguyen",
    name: "Taylor Nguyen",
    currentTitle: "Salesforce Analyst",
    location: "Boulder, CO",
    desiredRate: 76,
    availabilityDays: 21,
    stage: "Sourced",
    source: "Mock LinkedIn export",
    skills: ["Salesforce", "stakeholder updates", "data hygiene", "enablement"],
    matchedJobIds: ["job-revenue-analyst-03"],
    lastTouch: "2026-06-04",
    preferences: ["Hybrid", "Collaborative manager", "Documented onboarding"],
    screeningNotes: [
      "Strong CRM process background, limited SQL examples so far.",
      "Needs availability confirmation before recruiter screen."
    ],
    signals: {
      replyLikelihood: 0.57,
      retentionConfidence: 0.7,
      complianceReview: false
    },
    anonymized: true
  }
];

export const recruiterTasks: RecruiterTask[] = [
  {
    id: "task-credential-amelia",
    title: "Verify RN license and onsite interview window",
    owner: "Maya",
    priority: "Urgent",
    dueInHours: 4,
    relatedJobId: "job-ops-nurse-01",
    relatedCandidateId: "cand-amelia-patel",
    status: "Open"
  },
  {
    id: "task-rate-jordan",
    title: "Request client exception for above-target bill rate",
    owner: "Maya",
    priority: "High",
    dueInHours: 8,
    relatedJobId: "job-ops-nurse-01",
    relatedCandidateId: "cand-jordan-ellis",
    status: "Waiting"
  },
  {
    id: "task-osha-priya",
    title: "Run OSHA scenario screen before submission",
    owner: "Owen",
    priority: "Medium",
    dueInHours: 18,
    relatedJobId: "job-warehouse-02",
    relatedCandidateId: "cand-priya-shah",
    status: "Open"
  },
  {
    id: "task-shortlist-revops",
    title: "Prepare three-candidate revenue ops shortlist",
    owner: "Maya",
    priority: "High",
    dueInHours: 24,
    relatedJobId: "job-revenue-analyst-03",
    status: "Blocked"
  },
  {
    id: "task-sync-harbor",
    title: "Sync interview feedback from mock client portal",
    owner: "Owen",
    priority: "Medium",
    dueInHours: 30,
    relatedJobId: "job-warehouse-02",
    relatedCandidateId: "cand-luis-martinez",
    status: "Open"
  }
];

export const mockIntegrations: MockIntegration[] = [
  {
    name: "Atlas ATS Sandbox",
    category: "ATS",
    status: "Sandbox synced",
    lastSync: "2026-06-08 09:15",
    records: 128,
    description: "Imports mock requisitions, stage changes, and submission packets."
  },
  {
    name: "Relay Mail Drafts",
    category: "Email",
    status: "Mock only",
    lastSync: "2026-06-08 09:20",
    records: 42,
    description: "Stages outreach drafts for recruiter review without sending messages."
  },
  {
    name: "Calendar Hold Simulator",
    category: "Calendar",
    status: "Needs review",
    lastSync: "2026-06-07 16:45",
    records: 19,
    description: "Creates synthetic interview availability holds and conflict warnings."
  },
  {
    name: "Payroll Eligibility Mock",
    category: "Payroll",
    status: "Mock only",
    lastSync: "2026-06-06 11:30",
    records: 33,
    description: "Flags sample onboarding checks and pay-rule questions for human review."
  },
  {
    name: "Regional Job Board Feed",
    category: "Job board",
    status: "Sandbox synced",
    lastSync: "2026-06-08 08:05",
    records: 214,
    description: "Provides synthetic applicant inflow and source attribution."
  }
];
