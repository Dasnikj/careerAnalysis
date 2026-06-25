export interface Question {
  question_id: string;
  section: string;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  option_e: string;
}

export interface Skill {
  skill_id: string;
  skill_name: string;
}

export type AnswerOption = 'A' | 'B' | 'C' | 'D' | 'E';

export interface CandidateDetails {
  name: string;
  currentRole: string;
  yearsExperience: string;
  domain: string;
  mentorName: string;
  date: string;
}

export interface Scores {
  A: number;
  B: number;
  C: number;
  D: number;
  E: number;
}

export interface CareerPath {
  key: AnswerOption;
  title: string;
  explanation: string;
  focusAreas: string[];
  ninetyDayPlan: {
    days1_30: string[];
    days31_60: string[];
    days61_90: string[];
  };
  positioning: string;
}
