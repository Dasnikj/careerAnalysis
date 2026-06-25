import type { AnswerOption, Question } from '../types';

interface Props {
  question: Question;
  index: number;
  total: number;
  selected: AnswerOption | undefined;
  onSelect: (opt: AnswerOption) => void;
}

const OPTIONS: AnswerOption[] = ['A', 'B', 'C', 'D', 'E'];

export default function QuestionCard({ question, index, total, selected, onSelect }: Props) {
  const optionText: Record<AnswerOption, string> = {
    A: question.option_a,
    B: question.option_b,
    C: question.option_c,
    D: question.option_d,
    E: question.option_e,
  };

  return (
    <div className="question-card">
      <div className="question-meta">
        <span className="section-tag">{question.section}</span>
        <span className="question-count">{index + 1} of {total}</span>
      </div>
      <h3 className="question-text">{question.question}</h3>
      <p className="choose-note">Choose what feels most true today.</p>
      <div className="options-list">
        {OPTIONS.map(opt => (
          <label
            key={opt}
            className={`option-label ${selected === opt ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name={question.question_id}
              value={opt}
              checked={selected === opt}
              onChange={() => onSelect(opt)}
            />
            <span className="option-badge">{opt}</span>
            <span className="option-text">{optionText[opt]}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
