import { useState } from "react";
import CalorieTag from "./CalorieTag.jsx";
import PixelIcon from "./PixelIcon.jsx";
import HealthBadge from "./HealthBadge.jsx";
import ResultEffectList from "./ResultEffectList.jsx";

export default function DailyLogItem({ item }) {
  const [open, setOpen] = useState(false);
  const time = item.createdAt
    ? new Date(item.createdAt).toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" })
    : "--:--";

  return (
    <article className={`daily-log-item ${open ? "is-open" : ""}`}>
      <button className="daily-log-item__summary" type="button" onClick={() => setOpen((value) => !value)}>
        <PixelIcon src={item.pixelImage} alt={item.displayName} />
        <div>
          <strong>{item.displayName}</strong>
          <p>{item.category} · {time}</p>
        </div>
        <HealthBadge grade={item.healthGrade} score={item.healthScore} />
      </button>
      <div className="daily-log-item__body">
        <div className="daily-log-item__inner">
          <div className="food-card__tags">
            <CalorieTag level={item.calorieLevel} />
            <span className="calorie-tag">{item.energyValue || 0} 能量</span>
          </div>
          <ResultEffectList effects={item.effects} />
          <p className="food-card__feedback">{item.feedback}</p>
        </div>
      </div>
    </article>
  );
}
