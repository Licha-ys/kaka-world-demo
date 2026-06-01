import DailyLogItem from "../components/DailyLogItem.jsx";
import ExpandablePanel from "../components/ExpandablePanel.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { getCharacterAdvice, getHealthScoreVisual } from "../services/healthRules.js";

export default function Log({ store }) {
  const { character, dailyRecord } = store;
  const scoreVisual = getHealthScoreVisual(dailyRecord.totalHealthScore);

  return (
    <>
      <PageHeader title="今日记录" subtitle="看看今天的饮食节奏" />
      <section
        className={`log-overview card ${scoreVisual.optionalBgClass}`}
        style={{ "--score-color": scoreVisual.scoreColor }}
      >
        <div>
          <span>今日健康评分</span>
          <strong>{dailyRecord.totalHealthScore}</strong>
        </div>
        <p>{dailyRecord.items.length} 份记录 · {dailyRecord.calorieTrend}</p>
        <small>能量 {dailyRecord.totalEnergy}/{dailyRecord.energyTarget}</small>
        <em>{scoreVisual.labelText}</em>
      </section>
      <section className="card log-summary">
        <strong>MIKA 的今日小结</strong>
        <p>{dailyRecord.summary}</p>
        <small>{getCharacterAdvice(character)}</small>
      </section>
      <section className="meal-timeline">
        {dailyRecord.mealSlots.map((mealName) => {
          const mealItems = dailyRecord.items.filter((item) => item.mealName === mealName);
          return (
            <div className="meal-section" key={mealName}>
              <div className="meal-section__dot" />
              <ExpandablePanel title={mealName} meta={mealItems.length ? `${mealItems.length} 条` : "待记录"} defaultOpen>
              <div className="daily-list">
                {mealItems.length ? (
                  mealItems.map((item) => <DailyLogItem key={item.id} item={item} />)
                ) : (
                  <div className="meal-empty">这一餐还在等 MIKA 发现</div>
                )}
              </div>
              </ExpandablePanel>
            </div>
          );
        })}
      </section>
    </>
  );
}
