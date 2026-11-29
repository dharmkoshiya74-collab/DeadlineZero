# DeadlineZero — Academic Mission Control

### Your Academic Operating System

DeadlineZero helps students turn academic deadlines into achievable study plans. It combines intelligent study scheduling, progress tracking, and an AI academic assistant.

**Team:** Team Vortex  
**Hackathon:** WeMakeDevs Toggle Wars 2026 — Track 01: Test Something Real  
**Project:** DeadlineZero

**Live application:** https://deadline-zero-eta.vercel.app/  
**Demo video:** https://youtu.be/VJzH7Zk_JsA

---

## The Problem

Students often struggle to manage multiple subjects, assignments, examinations, and deadlines. Traditional to-do lists do not help students decide how much time to study or recover when they miss a planned session.

## Our Solution

DeadlineZero provides an academic planning workspace that helps students organize their workload and track their progress.

## Features

- **Study Plan Creation:** Create study plans with subjects, estimated study duration, and deadlines.
- **Smart Planner:** Uses daily availability, difficulty, and priority to generate study sessions automatically.
- **Traditional Planner:** Provides a simpler manual planning experience.
- **Study Calendar:** View scheduled study sessions.
- **Progress Tracking:** Track completed sessions and study progress.
- **AI Academic Assistant:** Get academic planning and study-related assistance.
- **Authentication:** Student accounts and protected dashboard access.
- **A/B Experimentation:** Compare Traditional Planner and Smart Planner using Flagsmith.

## Our Flagsmith Experiment

### Hypothesis

> Does an intelligent study-planning experience increase successful study-plan creation compared with a traditional planning experience?

### Experiment configuration

| Experiment setting | Configuration |
|---|---|
| Experiment | DeadlineZero Study Planner A/B v2 |
| Feature flag | `study_planner_experience_v2` |
| Control | Traditional Planner |
| Treatment | Smart Planner (`smart_planner`) |
| Primary metric | Study Plan Creation |
| Primary event | `study_plan_created` |
| Secondary event | `study_session_completed` |
| Traffic allocation | 50% Control / 50% Smart Planner |

Flagsmith assigns eligible identities to experiment variations. The application evaluates the feature flag and records experiment exposure and custom study events.

### Experiment results

Our Flagsmith dashboard snapshot, dated **27 November 2026, 15:43 UTC**, showed:

| Metric | Result |
|---|---:|
| Users enrolled | 1,316 |
| Control exposures | 662 |
| Smart Planner exposures | 654 |
| Estimated lift for Smart Planner | +1.5% |
| Probability Smart Planner is best | 61% |
| 95% credible interval | -9.1% to +12.1% |

### Interpretation

Smart Planner was ahead in this dashboard snapshot, with a 61% probability of being the best-performing variation and an estimated lift of 1.5%.

However, the 95% credible interval ranges from -9.1% to +12.1% and includes zero. Therefore, the result is promising but not conclusive. We do not claim that Smart Planner has definitively won.

### Synthetic traffic disclosure

We used synthetic identities and simulated events to test the Flagsmith experimentation workflow. This is permitted by the hackathon rules.

A separate local simulation run processed 1,500 synthetic identities and reported:

- 777 study-plan events queued.
- 196 study-session events queued.
- Zero identity errors.
- Zero event-flush errors.

This 1,500-identity simulation is separate from the 1,316-user Flagsmith dashboard snapshot. Synthetic participants do not represent real students, and these results should not be interpreted as evidence of real-world student behaviour.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase Authentication and Database
- Flagsmith Cloud — Feature Flags and Experimentation
- Groq API for AI assistance

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project
- A Flagsmith environment
- A Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/dharmkoshiya74-collab/DeadlineZero.git
cd DeadlineZero
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_FLAGSMITH_ENVIRONMENT_ID=
GROQ_API_KEY=
```

Never commit `.env.local` or expose server-side API keys.

### 4. Start the development server

```bash
npm run dev
```

Open http://localhost:3000.

### 5. Create a production build

```bash
npm run build
```

## Project Structure

```text
deadlinezero/
├── app/
│   ├── api/
│   ├── login/
│   ├── flagsmith-test/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── lib/
├── public/
├── .env.example
├── .gitignore
└── package.json
```

## Demo

**Live application:** https://deadline-zero-eta.vercel.app/

**Demo video:** https://youtu.be/VJzH7Zk_JsA

## Team

**Team Vortex**

Built for the WeMakeDevs Toggle Wars Hackathon, November 2026.

---

## Project Status

DeadlineZero is an active hackathon project. Its experimentation workflow demonstrates how feature flags and custom events can help developers test competing product experiences and make evidence-informed product decisions.
