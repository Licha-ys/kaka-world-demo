import { Activity, BatteryCharging, Cloud, HeartPulse, SmilePlus, Utensils } from "lucide-react";

const statText = {
  hunger: "饱腹",
  health: "健康",
  energy: "精力",
  mood: "心情",
  burden: "负担",
};

const statIconMap = {
  hunger: Utensils,
  health: HeartPulse,
  energy: BatteryCharging,
  mood: SmilePlus,
  burden: Cloud,
};

export default function StatCard({ name, value }) {
  const Icon = statIconMap[name] || Activity;

  return (
    <div className={`stat-card stat-card--${name}`}>
      <span className="stat-card__icon">
        <Icon size={20} strokeWidth={2.5} />
      </span>
      <div>
        <p>{statText[name]}</p>
        <strong>{value}</strong>
      </div>
    </div>
  );
}
