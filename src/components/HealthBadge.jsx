export default function HealthBadge({ grade, score }) {
  return (
    <span className={`health-badge health-badge--${grade}`}>
      {grade} · {score}
    </span>
  );
}
