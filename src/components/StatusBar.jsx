const labels = {
  hunger: "饥饿值",
  health: "健康值",
  energy: "精力值",
  mood: "心情值",
  burden: "负担值",
};

export default function StatusBar({ name, value }) {
  return (
    <div className={`status-bar status-bar--${name}`}>
      <div className="status-bar__meta">
        <span>{labels[name] || name}</span>
        <strong>{value}/100</strong>
      </div>
      <div className="status-bar__track">
        <span style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
