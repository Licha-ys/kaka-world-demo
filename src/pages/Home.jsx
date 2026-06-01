import { Camera, ChevronRight, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CharacterPanel from "../components/CharacterPanel.jsx";
import PageHeader from "../components/PageHeader.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import StatCard from "../components/StatCard.jsx";
import UserAvatar from "../components/UserAvatar.jsx";
import { getHealthScoreVisual } from "../services/healthRules.js";

export default function Home({ store }) {
  const navigate = useNavigate();
  const { character, dailyRecord } = store;
  const primaryStats = ["health", "energy", "mood"];
  const supportStats = ["hunger", "burden"];
  const scoreVisual = getHealthScoreVisual(dailyRecord.totalHealthScore);

  return (
    <>
      <PageHeader title="咔咔 World" subtitle="拍下饮食，和 MIKA 一起成长！" action={<UserAvatar />} />

      <section className="home-hero">
        <div
          className={`home-hero__score ${scoreVisual.optionalBgClass}`}
          style={{ "--score-color": scoreVisual.scoreColor }}
        >
          <span>今日健康评分</span>
          <strong>{dailyRecord.totalHealthScore}</strong>
          <p>{dailyRecord.totalEnergy}/{dailyRecord.energyTarget} 能量 · {dailyRecord.items.length} 条记录</p>
          <em>{scoreVisual.labelText}</em>
        </div>
        <button className="mika-card-link" type="button" onClick={() => navigate("/character")}>
          <CharacterPanel
            status={character}
            feedback={dailyRecord.summary}
            featured
            skinId={store.skinState.activeSkinId}
            bodyForm={store.bodyProfile.form}
            bodyFormLabel={store.bodyProfile.label}
          />
          <span className="mika-card-link__hint">
            <Sparkles size={16} />
            查看 MIKA
            <ChevronRight size={16} />
          </span>
        </button>
      </section>

      <PrimaryButton icon={Camera} onClick={() => navigate("/scan")}>
        拍照记录饮食
      </PrimaryButton>

      <section className="stat-strip section">
        {primaryStats.map((name) => (
          <StatCard key={name} name={name} value={character[name]} />
        ))}
      </section>

      <section className="today-note card">
        <div>
          <span>今日状态</span>
          <strong>{dailyRecord.calorieTrend}</strong>
        </div>
        <p>{dailyRecord.summary}</p>
      </section>

      <section className="compact-grid section">
        {supportStats.map((name) => (
          <StatCard key={name} name={name} value={character[name]} />
        ))}
      </section>
    </>
  );
}
