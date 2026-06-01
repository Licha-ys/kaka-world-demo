import CalorieTag from "./CalorieTag.jsx";
import ExpandablePanel from "./ExpandablePanel.jsx";
import HealthBadge from "./HealthBadge.jsx";
import PixelIcon from "./PixelIcon.jsx";
import ResultEffectList from "./ResultEffectList.jsx";

export default function FoodCard({ food, showOriginal = true, defaultDetailsOpen = false }) {
  return (
    <article className="food-card card">
      {showOriginal && <span className="food-card__alchemy">现实食物 → 像素健康卡</span>}
      {showOriginal && food.originalImage && (
        <div className="food-card__photo-wrap">
          <img className="food-card__photo" src={food.originalImage} alt="上传的食物照片" />
        </div>
      )}
      <div className="food-card__main">
        <PixelIcon src={food.pixelImage} alt={food.displayName} />
        <div>
          <h2>{food.displayName}</h2>
          <p>{food.category} · {food.rarity}</p>
          <span className="food-card__energy">{food.energyValue || 0} 能量</span>
          <div className="food-card__tags">
            <CalorieTag level={food.calorieLevel} />
            <HealthBadge grade={food.healthGrade} score={food.healthScore} />
          </div>
        </div>
      </div>
      <ExpandablePanel
        title="查看详情"
        meta={food.energyValue ? `${food.energyValue} 能量` : food.calorieLevel}
        defaultOpen={defaultDetailsOpen}
        className="food-card__details"
      >
        <ResultEffectList effects={food.effects} />
        <p className="food-card__feedback">{food.feedback}</p>
      </ExpandablePanel>
    </article>
  );
}
