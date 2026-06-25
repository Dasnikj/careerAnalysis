import type { Skill } from '../types';

interface Props {
  skills: Skill[];
  ratings: Record<string, number>;
  onChange: (skillId: string, rating: number) => void;
}

const RATING_LABELS: Record<number, string> = {
  1: 'Beginner',
  2: 'Basic',
  3: 'Comfortable',
  4: 'Strong',
  5: 'Expert',
};

export default function SelfRating({ skills, ratings, onChange }: Props) {
  return (
    <div className="self-rating-section">
      <h2>Self-Rating</h2>
      <p className="section-note">
        This section is optional. Rate yourself honestly — there is no pressure.
        These ratings help your mentor understand where to focus.
      </p>
      <div className="rating-scale-legend">
        {[1, 2, 3, 4, 5].map(n => (
          <span key={n} className="legend-item">
            <strong>{n}</strong> = {RATING_LABELS[n]}
          </span>
        ))}
      </div>
      <div className="skills-grid">
        {skills.map(skill => (
          <div key={skill.skill_id} className="skill-row">
            <span className="skill-name">{skill.skill_name}</span>
            <div className="rating-dots">
              {[1, 2, 3, 4, 5].map(n => (
                <button
                  key={n}
                  title={RATING_LABELS[n]}
                  className={`rating-dot ${(ratings[skill.skill_id] || 0) >= n ? 'active' : ''}`}
                  onClick={() => onChange(skill.skill_id, n)}
                  type="button"
                >
                  {n}
                </button>
              ))}
            </div>
            <span className="rating-label-text">
              {ratings[skill.skill_id] ? RATING_LABELS[ratings[skill.skill_id]] : '—'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
