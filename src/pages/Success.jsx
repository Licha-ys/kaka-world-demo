import { Camera, ClipboardList } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CharacterPanel from "../components/CharacterPanel.jsx";
import ExpandablePanel from "../components/ExpandablePanel.jsx";
import FoodCard from "../components/FoodCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import ResultEffectList from "../components/ResultEffectList.jsx";
import SecondaryButton from "../components/SecondaryButton.jsx";

export default function Success({ store }) {
  const navigate = useNavigate();
  const { character, latestFood, latestChanges } = store;

  return (
    <>
      <PageHeader title="记录成功！" subtitle="今日记录已更新" />
      <section className="success-hero">
        <div className="success-message card">
          <span>MIKA 已收到</span>
          <strong>状态变化啦！</strong>
          <p>{latestFood?.feedbackText || latestFood?.feedback || "今天吃点清爽的东西真不错！"}</p>
        </div>
        <CharacterPanel
          status={character}
          feedback="记录成功！继续轻松保持吧。"
          featured
          proactive={false}
          skinId={store.skinState.activeSkinId}
          bodyForm={store.bodyProfile.form}
          bodyFormLabel={store.bodyProfile.label}
        />
      </section>
      {latestFood && <FoodCard food={latestFood} showOriginal={false} />}
      {latestChanges && (
        <section className="card success-effects">
          <ExpandablePanel title="刚刚的数值变化" meta="点击查看">
            <ResultEffectList effects={latestChanges} />
          </ExpandablePanel>
        </section>
      )}
      <PrimaryButton icon={ClipboardList} onClick={() => navigate("/log")}>
        查看今日记录
      </PrimaryButton>
      <SecondaryButton icon={Camera} onClick={() => navigate("/scan")}>
        继续拍照
      </SecondaryButton>
    </>
  );
}
