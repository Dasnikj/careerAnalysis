import type { AnswerOption, CareerPath, Scores } from '../types';

export const CAREER_PATHS: Record<AnswerOption, CareerPath> = {
  A: {
    key: 'A',
    title: 'QA Manager / Test Manager',
    explanation:
      'You are naturally aligned toward test leadership, release quality, QA ownership, and team guidance. Your experience positions you well to lead QA teams and own quality decisions.',
    focusAreas: [
      'Test strategy',
      'QA metrics',
      'Release risk management',
      'Team leadership',
      'Stakeholder communication',
      'Test governance',
    ],
    ninetyDayPlan: {
      days1_30: [
        'Document current QA responsibilities and leadership achievements',
        'Create one test strategy template',
        'Start tracking QA metrics: defect leakage, test coverage, open defects, release risk',
      ],
      days31_60: [
        'Practice QA status reporting with risks and recommendations',
        'Lead one defect triage or release readiness discussion',
        'Improve resume bullets around team leadership and release ownership',
      ],
      days61_90: [
        'Create a QA leadership portfolio',
        'Prepare for QA Manager / Test Manager interview questions',
        'Build a promotion or job-switch story',
      ],
    },
    positioning:
      'Senior QA Lead with strong test management and release-quality ownership.',
  },
  B: {
    key: 'B',
    title: 'Business Analyst / UAT Lead',
    explanation:
      'You are naturally aligned toward requirements, business workflows, user acceptance, and bridging business with technology. Your domain knowledge is your biggest asset.',
    focusAreas: [
      'Requirement analysis',
      'User stories',
      'Acceptance criteria',
      'UAT planning',
      'Business process mapping',
      'Client communication',
    ],
    ninetyDayPlan: {
      days1_30: [
        'Learn how to review requirements and find gaps',
        'Practice writing acceptance criteria',
        'Document one business workflow from current project',
      ],
      days31_60: [
        'Create UAT test scenarios',
        'Practice requirement clarification questions',
        'Improve resume bullets around UAT and business communication',
      ],
      days61_90: [
        'Build BA/UAT portfolio examples',
        'Prepare BA/UAT interview stories',
        'Position experience as domain + UAT leadership',
      ],
    },
    positioning:
      'QA professional transitioning toward BA/UAT leadership with strong domain understanding.',
  },
  C: {
    key: 'C',
    title: 'Compliance / Quality Governance Lead',
    explanation:
      'You are naturally aligned toward process, documentation, audit readiness, RTM, and government-project quality control. Your discipline and attention to evidence is a strong differentiator.',
    focusAreas: [
      'RTM (Requirement Traceability Matrix)',
      'Audit readiness',
      'QA documentation',
      'SOPs and process improvement',
      'Government project evidence',
      'Quality controls',
    ],
    ninetyDayPlan: {
      days1_30: [
        'Create or improve RTM template',
        'List all QA evidence currently produced',
        'Identify gaps in documentation and traceability',
      ],
      days31_60: [
        'Build QA audit checklist',
        'Create standard test summary report template',
        'Improve resume bullets around compliance and governance',
      ],
      days61_90: [
        'Build quality governance portfolio',
        'Prepare stories around audit readiness and process improvement',
        'Position profile for regulated/government QA leadership roles',
      ],
    },
    positioning:
      'Quality governance and compliance-focused QA Lead for regulated/government projects.',
  },
  D: {
    key: 'D',
    title: 'Scrum Master / Delivery Coordinator',
    explanation:
      'You are naturally aligned toward coordination, follow-ups, blockers, communication, and cross-team delivery support. Your ability to bring people together is a leadership strength.',
    focusAreas: [
      'Agile ceremonies',
      'Blocker management',
      'Cross-team coordination',
      'Status reporting',
      'Timeline tracking',
      'Communication discipline',
    ],
    ninetyDayPlan: {
      days1_30: [
        'Learn Agile/Scrum responsibilities clearly',
        'Track blockers and dependencies in current work',
        'Practice concise daily/weekly status reporting',
      ],
      days31_60: [
        'Facilitate or support one team coordination meeting',
        'Create blocker tracker and follow-up format',
        'Improve resume bullets around coordination and delivery',
      ],
      days61_90: [
        'Prepare Scrum Master / Delivery Coordinator interview stories',
        'Build examples of conflict resolution and timeline tracking',
        'Position profile toward delivery-support leadership',
      ],
    },
    positioning:
      'Delivery-focused QA Lead with strong coordination and stakeholder management skills.',
  },
  E: {
    key: 'E',
    title: 'Senior Manual QA Lead + AI-Enabled Modern QA Upgrade',
    explanation:
      'You have strong manual QA experience and should modernize without being forced into coding. The focus is on confidence, AI-assisted QA, basic technical awareness, and better career positioning.',
    focusAreas: [
      'Confidence building',
      'AI-assisted QA',
      'Basic SQL/API awareness (no coding pressure)',
      'Test case improvement',
      'Resume repositioning',
      'Gradual leadership development',
    ],
    ninetyDayPlan: {
      days1_30: [
        'Learn how to use AI for test cases, defect writing, and requirement review',
        'Refresh manual QA strengths',
        'Identify strongest domain/project achievements',
      ],
      days31_60: [
        'Learn basic SQL and API concepts at awareness level only',
        'Use AI to create better test scenarios and QA reports',
        'Improve resume from "manual tester" wording to "QA Lead" wording',
      ],
      days61_90: [
        'Build an AI-enabled QA workflow',
        'Prepare interview stories showing experience and modernization',
        'Position as experienced QA Lead, not entry-level automation engineer',
      ],
    },
    positioning:
      'Experienced manual QA Lead modernizing into AI-enabled quality leadership.',
  },
};

export function calculateScores(answers: Record<string, AnswerOption>): Scores {
  const scores: Scores = { A: 0, B: 0, C: 0, D: 0, E: 0 };
  Object.values(answers).forEach(ans => { scores[ans]++; });
  return scores;
}

export function getPrimaryPath(scores: Scores): AnswerOption {
  return (Object.keys(scores) as AnswerOption[]).reduce((a, b) =>
    scores[a] >= scores[b] ? a : b
  );
}

export function getSecondaryPath(scores: Scores, primary: AnswerOption): AnswerOption | null {
  const sorted = (Object.keys(scores) as AnswerOption[])
    .filter(k => k !== primary)
    .sort((a, b) => scores[b] - scores[a]);
  const second = sorted[0];
  if (scores[primary] - scores[second] <= 3) return second;
  return null;
}

export function isBlendedPath(scores: Scores): boolean {
  const vals = Object.values(scores).sort((a, b) => b - a);
  return vals[0] === vals[1];
}
