import { useState } from "react";
import { candidates, jobs, mockIntegrations, recruiterTasks } from "./data";
import type { Candidate, Job, PipelineStage, RecruiterTask, Scorecard } from "./types";
import {
  createOutreachDraft,
  getScorecardsForJob,
  groupCandidatesByStage,
  nextBestActions,
  pipelineStages,
  summarizeRecruiterMetrics
} from "./workflows";

type StageFilter = PipelineStage | "All";

const priorityRank = {
  Urgent: 4,
  High: 3,
  Medium: 2,
  Low: 1
};

function App() {
  const [selectedJobId, setSelectedJobId] = useState(jobs[0].id);
  const [selectedCandidateId, setSelectedCandidateId] = useState(candidates[0].id);
  const [stageFilter, setStageFilter] = useState<StageFilter>("All");
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>([]);

  const selectedJob = jobs.find((job) => job.id === selectedJobId) ?? jobs[0];
  const scorecards = getScorecardsForJob(candidates, selectedJob);
  const selectedCandidate =
    candidates.find((candidate) => candidate.id === selectedCandidateId) ??
    candidates.find((candidate) => candidate.matchedJobIds.includes(selectedJob.id)) ??
    candidates[0];
  const outreach = createOutreachDraft(selectedCandidate, selectedJob);
  const metrics = summarizeRecruiterMetrics(jobs, candidates, recruiterTasks);
  const visibleCandidates = candidates.filter(
    (candidate) => stageFilter === "All" || candidate.stage === stageFilter
  );
  const sortedTasks = [...recruiterTasks].sort(
    (left, right) => priorityRank[right.priority] - priorityRank[left.priority] || left.dueInHours - right.dueInHours
  );

  function selectJob(job: Job) {
    setSelectedJobId(job.id);
    const bestCandidate = getScorecardsForJob(candidates, job)[0];
    if (bestCandidate) {
      setSelectedCandidateId(bestCandidate.candidateId);
    }
  }

  function toggleTask(taskId: string) {
    setCompletedTaskIds((current) =>
      current.includes(taskId) ? current.filter((id) => id !== taskId) : [...current, taskId]
    );
  }

  return (
    <main className="shell">
      <section className="hero panel">
        <div>
          <p className="eyebrow">Clean-room public staffing demo</p>
          <h1>Staffing Agent Console</h1>
          <p className="hero-copy">
            A synthetic AI recruiter workspace for staffing agencies: intake jobs, rank candidates,
            draft outreach, capture screening notes, and coordinate recruiter follow-up.
          </p>
          <div className="hero-actions">
            <a href="#pipeline">Review pipeline</a>
            <a href="#outreach">Draft outreach</a>
          </div>
        </div>
        <aside className="disclaimer-card">
          <strong>Independent demo</strong>
          <p>
            This is an original clean-room implementation. It is not affiliated with Asendia AI and
            does not provide employment, legal, compliance, or hiring advice.
          </p>
        </aside>
      </section>

      <section className="metric-grid" aria-label="Recruiter performance summary">
        <MetricCard label="Active jobs" value={metrics.activeJobs.toString()} detail="Client requisitions" />
        <MetricCard
          label="Avg. fit score"
          value={`${metrics.averageFit}%`}
          detail="Across synthetic matches"
        />
        <MetricCard
          label="Pipeline coverage"
          value={`${metrics.pipelineCoverage}%`}
          detail={`${metrics.activeCandidates} candidates / target pool`}
        />
        <MetricCard
          label="Reply forecast"
          value={`${metrics.responseForecast}%`}
          detail="Based on mock engagement signals"
        />
        <MetricCard
          label="Compliance queue"
          value={metrics.complianceQueue.toString()}
          detail="Needs human review"
        />
      </section>

      <section className="dashboard-grid">
        <section className="panel wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Client and job intake</p>
              <h2>Open requisitions</h2>
            </div>
            <span className="chip">Mock ATS synced</span>
          </div>
          <div className="job-grid">
            {jobs.map((job) => (
              <button
                className={`job-card ${job.id === selectedJob.id ? "selected" : ""}`}
                key={job.id}
                onClick={() => selectJob(job)}
                type="button"
              >
                <span className={`priority ${job.urgency.toLowerCase()}`}>{job.urgency}</span>
                <h3>{job.title}</h3>
                <p>{job.client}</p>
                <dl>
                  <div>
                    <dt>Location</dt>
                    <dd>{job.location}</dd>
                  </div>
                  <div>
                    <dt>SLA</dt>
                    <dd>{job.slaDays} days</dd>
                  </div>
                  <div>
                    <dt>Rate cap</dt>
                    <dd>${job.billRate}/hr</dd>
                  </div>
                </dl>
              </button>
            ))}
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Selected intake</p>
          <h2>{selectedJob.title}</h2>
          <p className="muted">{selectedJob.client} needs a {selectedJob.employmentType.toLowerCase()} shortlist by {selectedJob.targetStart}.</p>
          <div className="tag-list">
            {selectedJob.requirements.map((requirement) => (
              <span key={requirement}>{requirement}</span>
            ))}
          </div>
          <h3>Deal drivers</h3>
          <ul className="plain-list">
            {selectedJob.dealDrivers.map((driver) => (
              <li key={driver}>{driver}</li>
            ))}
          </ul>
          <h3>Human review flags</h3>
          <ul className="plain-list warning-list">
            {selectedJob.riskFlags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </section>
      </section>

      <section className="panel" id="pipeline">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Candidate pipeline</p>
            <h2>Stage board and fit scorecards</h2>
          </div>
          <div className="filter-row" aria-label="Pipeline stage filters">
            {(["All", ...pipelineStages] as StageFilter[]).map((stage) => (
              <button
                className={stageFilter === stage ? "active" : ""}
                key={stage}
                onClick={() => setStageFilter(stage)}
                type="button"
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        <div className="pipeline-layout">
          <div className="stage-board">
            {groupCandidatesByStage(visibleCandidates).map(({ stage, candidates: stagedCandidates }) => (
              <article className="stage-column" key={stage}>
                <div className="stage-title">
                  <strong>{stage}</strong>
                  <span>{stagedCandidates.length}</span>
                </div>
                {stagedCandidates.map((candidate) => (
                  <CandidateMiniCard
                    candidate={candidate}
                    isSelected={candidate.id === selectedCandidate.id}
                    key={candidate.id}
                    onSelect={() => setSelectedCandidateId(candidate.id)}
                  />
                ))}
              </article>
            ))}
          </div>

          <aside className="scorecard-panel">
            <p className="eyebrow">Scorecards for {selectedJob.title}</p>
            {scorecards.map((scorecard) => {
              const candidate = candidates.find((item) => item.id === scorecard.candidateId)!;
              return (
                <button
                  className={`scorecard-row ${candidate.id === selectedCandidate.id ? "selected" : ""}`}
                  key={scorecard.candidateId}
                  onClick={() => setSelectedCandidateId(candidate.id)}
                  type="button"
                >
                  <span>{candidate.name}</span>
                  <strong>{scorecard.score}%</strong>
                  <small>{scorecard.reason}</small>
                </button>
              );
            })}
          </aside>
        </div>
      </section>

      <section className="dashboard-grid">
        <section className="panel" id="outreach">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Outreach assistant</p>
              <h2>{selectedCandidate.name}</h2>
            </div>
            <span className="score-badge">{outreach.scorecard.score}% fit</span>
          </div>
          <p className="muted">
            {selectedCandidate.currentTitle} in {selectedCandidate.location}. Source: {selectedCandidate.source}.
          </p>
          <div className="draft-box">
            <label>Subject</label>
            <strong>{outreach.subject}</strong>
            <label>Draft body</label>
            <pre>{outreach.body}</pre>
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Screening notes</p>
          <h2>Recruiter review packet</h2>
          <ScorecardDetails scorecard={outreach.scorecard} />
          <h3>Notes</h3>
          <ul className="plain-list">
            {selectedCandidate.screeningNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
          <h3>Next best actions</h3>
          <ul className="plain-list action-list">
            {nextBestActions(selectedCandidate, selectedJob).map((action) => (
              <li key={action}>{action}</li>
            ))}
          </ul>
        </section>
      </section>

      <section className="dashboard-grid bottom-grid">
        <section className="panel wide">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Recruiter task board</p>
              <h2>Human-in-the-loop queue</h2>
            </div>
            <span className="chip">{metrics.openTasks} active tasks</span>
          </div>
          <div className="task-list">
            {sortedTasks.map((task) => (
              <TaskRow
                completed={completedTaskIds.includes(task.id)}
                key={task.id}
                onToggle={() => toggleTask(task.id)}
                task={task}
              />
            ))}
          </div>
        </section>

        <section className="panel">
          <p className="eyebrow">Mock integrations</p>
          <h2>Sandbox connectors</h2>
          <div className="integration-list">
            {mockIntegrations.map((integration) => (
              <article key={integration.name}>
                <div>
                  <strong>{integration.name}</strong>
                  <span>{integration.category}</span>
                </div>
                <p>{integration.description}</p>
                <small>{integration.status} | {integration.records} records | {integration.lastSync}</small>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <article className="metric-card">
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function CandidateMiniCard({
  candidate,
  isSelected,
  onSelect
}: {
  candidate: Candidate;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button className={`candidate-mini ${isSelected ? "selected" : ""}`} onClick={onSelect} type="button">
      <strong>{candidate.name}</strong>
      <span>{candidate.currentTitle}</span>
      <small>{Math.round(candidate.signals.replyLikelihood * 100)}% reply forecast</small>
    </button>
  );
}

function ScorecardDetails({ scorecard }: { scorecard: Scorecard }) {
  return (
    <div className="scorecard-details">
      <div>
        <span>Matched skills</span>
        <div className="tag-list compact">
          {scorecard.matchedSkills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>
      <div>
        <span>Gaps to confirm</span>
        <div className="tag-list compact gaps">
          {scorecard.gaps.length ? scorecard.gaps.map((gap) => <span key={gap}>{gap}</span>) : <span>None</span>}
        </div>
      </div>
    </div>
  );
}

function TaskRow({
  completed,
  onToggle,
  task
}: {
  completed: boolean;
  onToggle: () => void;
  task: RecruiterTask;
}) {
  return (
    <article className={`task-row ${completed ? "completed" : ""}`}>
      <button aria-label={`Toggle ${task.title}`} onClick={onToggle} type="button">
        {completed ? "Done" : "Open"}
      </button>
      <div>
        <strong>{task.title}</strong>
        <span>{task.owner} | due in {task.dueInHours}h | {task.status}</span>
      </div>
      <small className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</small>
    </article>
  );
}

export default App;
