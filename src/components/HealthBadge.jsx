import { getHealthScoreVisual } from "../services/healthRules.js";

export default function HealthBadge({ grade, score }) {
  const visual = getHealthScoreVisual(score);

  return (
    <span
      className={`health-badge health-badge--${grade} health-badge--${visual.scoreLevel}`}
      style={{ "--score-color": visual.scoreColor }}
    >
      {grade} · {score} · {visual.labelText}
    </span>
  );
}
