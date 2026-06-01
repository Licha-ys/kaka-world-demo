import ExpandablePanel from "./ExpandablePanel.jsx";

export default function BodyDataPanel({ bodyData, bodyProfile, onChange }) {
  function handleNumberChange(field, value) {
    onChange({ [field]: Number(value) });
  }

  return (
    <section className="body-data card">
      <ExpandablePanel title="身体数据" meta={`BMI ${bodyProfile.bmi} · ${bodyProfile.label}`}>
        <div className="body-data__summary">
          <span>
            <strong>{bodyData.heightCm}</strong>
            <small>cm</small>
          </span>
          <span>
            <strong>{bodyData.weightKg}</strong>
            <small>kg</small>
          </span>
          <span>
            <strong>{bodyProfile.label}</strong>
            <small>宠物形态</small>
          </span>
        </div>
        <div className="body-data__form">
          <label>
            身高
            <input
              type="number"
              min="120"
              max="230"
              value={bodyData.heightCm}
              onChange={(event) => handleNumberChange("heightCm", event.target.value)}
            />
          </label>
          <label>
            体重
            <input
              type="number"
              min="30"
              max="200"
              step="0.1"
              value={bodyData.weightKg}
              onChange={(event) => handleNumberChange("weightKg", event.target.value)}
            />
          </label>
        </div>
      </ExpandablePanel>
    </section>
  );
}
