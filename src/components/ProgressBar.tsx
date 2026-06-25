interface Props {
  answered: number;
  total: number;
}

export default function ProgressBar({ answered, total }: Props) {
  const pct = total === 0 ? 0 : Math.round((answered / total) * 100);
  return (
    <div className="progress-wrap">
      <div className="progress-labels">
        <span>{answered} answered</span>
        <span>{total - answered} remaining</span>
      </div>
      <div className="progress-bar-bg">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="progress-pct">{pct}% complete</div>
    </div>
  );
}
