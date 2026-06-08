# Staffing Agent Console

An original clean-room TypeScript demo of AI recruiter workflows for staffing agencies. The app shows how a recruiter-facing agent could organize job intake, candidate matching, outreach drafting, screening notes, task follow-up, performance analytics, synthetic data, and mock integrations.

This repository is a public demonstration for the Asendia AI clean-room reimplementation assignment. It is not affiliated with, endorsed by, or connected to Asendia AI.

## What It Includes

- Client and job intake cards with SLA, bill-rate, requirements, risk flags, and mock ATS references.
- Candidate pipeline board with stage filtering and scorecards for selected requisitions.
- Outreach assistant that creates recruiter-reviewable draft messages from synthetic candidate and job data.
- Screening notes, gaps, compliance-review flags, and next-best-action guidance.
- Recruiter task board with local completion toggles.
- Performance dashboard with fit, coverage, response, and compliance queue metrics.
- Mock integrations for ATS, email, calendar, payroll, and job-board workflows.
- Validation script and Vitest tests for seed data and workflow calculations.

## Clean-Room Notes

- No proprietary source code, private data, logos, trademarks, branding, marketing copy, visual design, or assets were copied.
- All jobs, candidates, clients, integrations, notes, and metrics are synthetic mock data.
- The app is based only on the public assignment scope and common staffing-agency workflow concepts.
- The demo is intentionally labeled as independent and unofficial.

## Disclaimers

This project is a software demo only. It does not provide employment, recruiting, hiring, legal, compliance, compensation, credentialing, immigration, or workplace advice. A qualified human recruiter or compliance reviewer should validate any real-world recruiting decision, communication, credential check, candidate ranking, or client submission.

## Run Locally

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run tests:

```bash
npm test
```

Validate synthetic seed data:

```bash
npm run validate
```

## Project Structure

- `src/data.ts`: Synthetic recruiting jobs, candidates, recruiter tasks, and mock integrations.
- `src/workflows.ts`: Candidate fit scoring, pipeline grouping, outreach drafts, metrics, next actions, and validation.
- `src/App.tsx`: React UI for the recruiter console.
- `src/workflows.test.ts`: Workflow and seed-data tests.
- `scripts/validate-data.ts`: CLI validation script for synthetic data integrity.
- `PLAN.md`: Implementation plan and clean-room boundary notes created before app code.
