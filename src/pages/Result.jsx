import { RotateCcw, Utensils } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FoodCard from "../components/FoodCard.jsx";
import MikaSequencePlayer from "../components/MikaSequencePlayer.jsx";
import PageHeader from "../components/PageHeader.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import SecondaryButton from "../components/SecondaryButton.jsx";
import { getMikaStateConfig } from "../data/mikaStates.js";

export default function Result({ store }) {
  const navigate = useNavigate();
  const { latestFood } = store;

  useEffect(() => {
    if (!latestFood) navigate("/scan", { replace: true });
  }, [latestFood, navigate]);

  if (!latestFood) return null;
  const nextState = getMikaStateConfig(latestFood.mikaState);

  function handleRecord() {
    store.recordFood(latestFood);
    navigate("/success");
  }

  return (
    <>
      <PageHeader title="识别完成！" subtitle="这张食物卡已经准备好啦" back />
      <section className="result-spotlight">
        <FoodCard food={latestFood} defaultDetailsOpen />
      </section>
      <section className="next-mika-state card">
        <span style={{ "--state-color": nextState.color }}>
          <MikaSequencePlayer stateId={latestFood.mikaState} className="next-mika-state__preview" />
        </span>
        <div>
          <strong>喂给 MIKA 后：{nextState.statusText}</strong>
          <p>{latestFood.feedbackText || nextState.feedbackText}</p>
        </div>
      </section>
      <PrimaryButton icon={Utensils} onClick={handleRecord}>
        记录并喂给 MIKA
      </PrimaryButton>
      <SecondaryButton icon={RotateCcw} onClick={() => navigate("/scan")}>
        重新识别
      </SecondaryButton>
    </>
  );
}
