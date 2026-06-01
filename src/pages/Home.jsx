import { Camera } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CharacterPanel from "../components/CharacterPanel.jsx";
import PageHeader from "../components/PageHeader.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import StatCard from "../components/StatCard.jsx";
import UserAvatar from "../components/UserAvatar.jsx";

export default function Home({ store }) {
  const navigate = useNavigate();
  const { character, dailyRecord } = store;
  const primaryStats = ["health", "energy", "mood"];
  const supportStats = ["hunger", "burden"];

  return (
    <>
      <PageHeader title="咪咔 MIKA" subtitle="拍下饮食，一起成长！" action={<UserAvatar />} />

      <section className="home-hero">
        <div className="home-hero__score">
          <span>今日健康评分</span>
          <strong>{dailyRecord.totalHealthScore}</strong>
          <p>{dailyRecord.items.length} 条记录 · {dailyRecord.calorieTrend}</p>
        </div>
        <CharacterPanel
          status={character}
          feedback="今天给 MIKA 一点清爽能量吧。"
          featured
          skinId={store.skinState.activeSkinId}
          bodyForm={store.bodyProfile.form}
          bodyFormLabel={store.bodyProfile.label}
        />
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
          <span>今日能量</span>
          <strong>{dailyRecord.totalEnergy}/{dailyRecord.energyTarget}</strong>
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
