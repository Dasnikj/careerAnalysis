import { useState, useMemo } from 'react';
import type { AnswerOption, Question, Skill } from '../types';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';
import SelfRating from './SelfRating';

interface Props {
  questions: Question[];
  skills: Skill[];
  answers: Record<string, AnswerOption>;
  selfRatings: Record<string, number>;
  onAnswer: (qId: string, opt: AnswerOption) => void;
  onRating: (skillId: string, rating: number) => void;
  onCalculate: () => void;
}

export default function Questionnaire({
  questions, skills, answers, selfRatings, onAnswer, onRating, onCalculate,
}: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showValidationError, setShowValidationError] = useState(false);
  const [showSelfRating, setShowSelfRating] = useState(false);

  const sections = useMemo(() => {
    const map: Record<string, number> = {};
    questions.forEach((q, i) => {
      if (!(q.section in map)) map[q.section] = i;
    });
    return map;
  }, [questions]);

  const answeredCount = Object.keys(answers).length;
  const unanswered = questions.filter(q => !answers[q.question_id]);

  const current = questions[currentIndex];

  const handleCalculate = () => {
    if (unanswered.length > 0) {
      setShowValidationError(true);
      return;
    }
    setShowValidationError(false);
    onCalculate();
  };

  return (
    <div className="questionnaire-layout">
      <aside className="section-nav">
        <h4>Jump to Section</h4>
        {Object.entries(sections).map(([section, idx]) => (
          <button
            key={section}
            className={`section-nav-btn ${currentIndex >= idx ? 'visited' : ''}`}
            onClick={() => { setCurrentIndex(idx); setShowSelfRating(false); }}
          >
            {section}
          </button>
        ))}
        <button
          className={`section-nav-btn ${showSelfRating ? 'visited' : ''}`}
          onClick={() => setShowSelfRating(true)}
        >
          Self-Rating (Optional)
        </button>
      </aside>

      <main className="questionnaire-main">
        <ProgressBar answered={answeredCount} total={questions.length} />

        {showSelfRating ? (
          <SelfRating skills={skills} ratings={selfRatings} onChange={onRating} />
        ) : (
          <QuestionCard
            question={current}
            index={currentIndex}
            total={questions.length}
            selected={answers[current.question_id]}
            onSelect={opt => onAnswer(current.question_id, opt)}
          />
        )}

        {showValidationError && (
          <div className="validation-error">
            <strong>Please answer all questions before calculating the result.</strong>
            <p>{unanswered.length} question(s) still unanswered:</p>
            <ul>
              {unanswered.slice(0, 10).map(q => (
                <li key={q.question_id}>
                  <button
                    className="link-btn"
                    onClick={() => {
                      const idx = questions.indexOf(q);
                      setCurrentIndex(idx);
                      setShowSelfRating(false);
                      setShowValidationError(false);
                    }}
                  >
                    {q.question_id}: {q.question.slice(0, 60)}…
                  </button>
                </li>
              ))}
              {unanswered.length > 10 && <li>…and {unanswered.length - 10} more.</li>}
            </ul>
          </div>
        )}

        <div className="nav-buttons">
          {!showSelfRating && (
            <>
              <button
                className="btn-secondary"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex(i => i - 1)}
              >
                ← Previous
              </button>
              {currentIndex < questions.length - 1 ? (
                <button
                  className="btn-primary"
                  onClick={() => setCurrentIndex(i => i + 1)}
                >
                  Next →
                </button>
              ) : (
                <button
                  className="btn-secondary"
                  onClick={() => setShowSelfRating(true)}
                >
                  Go to Self-Rating →
                </button>
              )}
            </>
          )}

          {showSelfRating && (
            <button
              className="btn-secondary"
              onClick={() => setShowSelfRating(false)}
            >
              ← Back to Questions
            </button>
          )}

          <button className="btn-calculate" onClick={handleCalculate}>
            Calculate My Result
          </button>
        </div>
      </main>
    </div>
  );
}
