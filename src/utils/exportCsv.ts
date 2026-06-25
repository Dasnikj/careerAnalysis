import type { AnswerOption, CandidateDetails, Question, Scores } from '../types';
import { CAREER_PATHS, getPrimaryPath, getSecondaryPath } from './scoring';

function escapeCSV(val: string): string {
  if (val.includes(',') || val.includes('"') || val.includes('\n')) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}

function buildRow(values: string[]): string {
  return values.map(escapeCSV).join(',');
}

export function exportAnswersCSV(
  candidate: CandidateDetails,
  questions: Question[],
  answers: Record<string, AnswerOption>
): void {
  const headers = [
    'candidate_name', 'current_role', 'years_experience', 'domain',
    'date', 'question_id', 'section', 'question',
    'selected_option', 'selected_answer',
  ];
  const rows = [headers.join(',')];

  questions.forEach(q => {
    const opt = answers[q.question_id] as AnswerOption | undefined;
    const optionKey = `option_${opt?.toLowerCase()}` as keyof Question;
    const selectedAnswer = opt ? (q[optionKey] || '') : '';
    rows.push(buildRow([
      candidate.name,
      candidate.currentRole,
      candidate.yearsExperience,
      candidate.domain,
      candidate.date,
      q.question_id,
      q.section,
      q.question,
      opt || '',
      selectedAnswer,
    ]));
  });

  const safeName = (candidate.name || 'export').replace(/\s+/g, '_');
  downloadCSV(rows.join('\n'), `QA_Career_Answers_${safeName}.csv`);
}

export function exportResultCSV(
  candidate: CandidateDetails,
  scores: Scores
): void {
  const primary = getPrimaryPath(scores);
  const secondary = getSecondaryPath(scores, primary);

  const headers = [
    'candidate_name', 'primary_path', 'secondary_path',
    'score_a', 'score_b', 'score_c', 'score_d', 'score_e',
  ];
  const row = buildRow([
    candidate.name,
    CAREER_PATHS[primary].title,
    secondary ? CAREER_PATHS[secondary].title : '',
    String(scores.A),
    String(scores.B),
    String(scores.C),
    String(scores.D),
    String(scores.E),
  ]);

  downloadCSV([headers.join(','), row].join('\n'), `QA_Career_Result_${candidate.name || 'export'}.csv`);
}

function downloadCSV(content: string, filename: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function buildResultSummaryText(
  candidate: CandidateDetails,
  scores: Scores,
  totalAnswered: number,
  totalQuestions: number
): string {
  const primary = getPrimaryPath(scores);
  const secondary = getSecondaryPath(scores, primary);
  const path = CAREER_PATHS[primary];

  const lines = [
    '=== QA Career Growth Assessment — Result Summary ===',
    '',
    `Candidate  : ${candidate.name}`,
    `Role       : ${candidate.currentRole}`,
    `Experience : ${candidate.yearsExperience} years`,
    `Domain     : ${candidate.domain}`,
    `Mentor     : ${candidate.mentorName}`,
    `Date       : ${candidate.date}`,
    '',
    `Questions Answered: ${totalAnswered} / ${totalQuestions}`,
    '',
    '--- Score Breakdown ---',
    `A (QA Manager)         : ${scores.A}`,
    `B (BA / UAT Lead)      : ${scores.B}`,
    `C (Compliance)         : ${scores.C}`,
    `D (Scrum / Delivery)   : ${scores.D}`,
    `E (Senior Manual QA)   : ${scores.E}`,
    '',
    `PRIMARY PATH: ${path.title}`,
    secondary ? `SECONDARY PATH: ${CAREER_PATHS[secondary].title}` : '',
    '',
    path.explanation,
    '',
    '--- Focus Areas ---',
    ...path.focusAreas.map(f => `• ${f}`),
    '',
    '--- Positioning ---',
    path.positioning,
  ].filter(l => l !== null && l !== undefined);

  return lines.join('\n');
}
