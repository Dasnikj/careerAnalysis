import type { CandidateDetails } from '../types';

interface Props {
  details: CandidateDetails;
  onChange: (details: CandidateDetails) => void;
  onStart: () => void;
}

export default function CandidateForm({ details, onChange, onStart }: Props) {
  const update = (field: keyof CandidateDetails, value: string) =>
    onChange({ ...details, [field]: value });

  const canStart = details.name.trim() !== '';

  return (
    <div className="card candidate-form">
      <div className="form-welcome">
        <h2>Welcome to Your QA Career Growth Assessment</h2>
        <p className="welcome-note">
          This is not a test. There are no right or wrong answers.<br />
          The goal is to understand your natural strengths and identify the best
          growth path based on your experience.
        </p>
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label>Your Name <span className="required">*</span></label>
          <input
            type="text"
            value={details.name}
            onChange={e => update('name', e.target.value)}
            placeholder="Enter your full name"
          />
        </div>

        <div className="form-group">
          <label>Current Role / Designation</label>
          <input
            type="text"
            value={details.currentRole}
            onChange={e => update('currentRole', e.target.value)}
            placeholder="e.g. Senior QA Lead"
          />
        </div>

        <div className="form-group">
          <label>Years of Experience</label>
          <input
            type="text"
            value={details.yearsExperience}
            onChange={e => update('yearsExperience', e.target.value)}
            placeholder="e.g. 25"
          />
        </div>

        <div className="form-group">
          <label>Current Domain / Project Type</label>
          <input
            type="text"
            value={details.domain}
            onChange={e => update('domain', e.target.value)}
            placeholder="e.g. Government / Banking / Healthcare"
          />
        </div>

        <div className="form-group">
          <label>Mentor Name</label>
          <input
            type="text"
            value={details.mentorName}
            onChange={e => update('mentorName', e.target.value)}
            placeholder="Name of your mentor or coach"
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            value={details.date}
            onChange={e => update('date', e.target.value)}
          />
        </div>
      </div>

      <div className="form-footer">
        <p className="hint">* Name is required to begin.</p>
        <button
          className="btn-primary"
          onClick={onStart}
          disabled={!canStart}
        >
          Begin Assessment →
        </button>
      </div>
    </div>
  );
}
