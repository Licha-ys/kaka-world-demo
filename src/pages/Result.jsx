import { RotateCcw, Utensils } from "lucide-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FoodCard from "../components/FoodCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import PrimaryButton from "../components/PrimaryButton.jsx";
import SecondaryButton from "../components/SecondaryButton.jsx";

export default function Result({ store }) {
  const navigate = useNavigate();
  const { latestFood } = store;

  useEffect(() => {
    if (!latestFood) navigate("/scan", { replace: true });
  }, [latestFood, navigate]);

  if (!latestFood) return null;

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
      <PrimaryButton icon={Utensils} onClick={handleRecord}>
        记录并喂给 MIKA
      </PrimaryButton>
      <SecondaryButton icon={RotateCcw} onClick={() => navigate("/scan")}>
        重新识别
      </SecondaryButton>
    </>
  );
}
