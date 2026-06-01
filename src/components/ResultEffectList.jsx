const effectLabels = {
  hunger: "饥饿",
  health: "健康",
  energy: "精力",
  mood: "心情",
  burden: "负担",
};

export default function ResultEffectList({ effects }) {
  return (
    <div className="effect-list">
      {Object.entries(effects).map(([key, value]) => (
        <span key={key} className={value >= 0 ? "effect-plus" : "effect-minus"}>
          {effectLabels[key]} {value > 0 ? `+${value}` : value}
        </span>
      ))}
    </div>
  );
}
