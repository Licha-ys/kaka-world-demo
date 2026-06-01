import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LoadingDots from "../components/LoadingDots.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { analyzeFood, generatePixelItem } from "../services/ai.js";

export default function Analyzing({ store }) {
  const navigate = useNavigate();
  const { scanDraft } = store;

  useEffect(() => {
    if (!scanDraft) {
      navigate("/scan", { replace: true });
      return;
    }

    const timer = window.setTimeout(async () => {
      const food = await analyzeFood(scanDraft.file);
      const pixelImage = await generatePixelItem(food);
      store.saveLatestFood({
        ...food,
        originalImage: scanDraft.preview,
        pixelImage,
      });
      navigate("/result", { replace: true });
    }, 1400);

    return () => window.clearTimeout(timer);
  }, [navigate, scanDraft, store]);

  return (
    <>
      <PageHeader title="AI 正在识别中" subtitle="正在把现实食物变成健康卡" back />
      <section className="analyzing-card card">
        <div className="analyzing-orbit">
          {scanDraft?.preview && <img src={scanDraft.preview} alt="待识别食物" />}
          <span className="mini-mika mini-mika--thinking"><i /></span>
        </div>
        <LoadingDots />
        <div className="analyzing-progress"><span /></div>
        <div className="analyzing-steps">
          <p>识别食物类别</p>
          <p>分析热量等级</p>
          <p>生成像素食物卡</p>
        </div>
      </section>
    </>
  );
}
