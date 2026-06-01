import { useState } from "react";
import FeedbackBubble from "./FeedbackBubble.jsx";

const mikaAssetPath = `${import.meta.env.BASE_URL}assets/generated/mika-core.png`;

function getStateTone(status) {
  if (status.burden >= 58) return "burden";
  if (status.energy <= 32) return "tired";
  if (status.mood >= 84) return "glow";
  if (status.health >= 78 && status.burden <= 24) return "fresh";
  return "balanced";
}

export default function CharacterPanel({
  status,
  feedback,
  featured = false,
  skinId = "classic",
  bodyForm = "normal",
  bodyFormLabel = status.bodyTrend,
}) {
  const [assetFailed, setAssetFailed] = useState(false);
  const stateTone = getStateTone(status);

  return (
    <section
      className={`character-panel card character-skin--${skinId} character-form--${bodyForm} character-state--${stateTone} ${
        featured ? "character-panel--featured" : ""
      }`}
    >
      <FeedbackBubble>{feedback}</FeedbackBubble>
      <div className="character-stage" aria-label="MIKA 宠物">
        {/* Core mascot asset generated from the MIKA reference; CSS character remains as a fallback. */}
        {!assetFailed && (
          <img
            className="kaka-character-image"
            src={mikaAssetPath}
            alt=""
            draggable="false"
            onError={() => setAssetFailed(true)}
          />
        )}
        {assetFailed && (
          <div className="kaka-character">
            <span className="kaka-ear kaka-ear--left" />
            <span className="kaka-ear kaka-ear--right" />
            <span className="kaka-highlight kaka-highlight--head" />
            <span className="kaka-face">
              <i className="kaka-eye kaka-eye--left" />
              <i className="kaka-eye kaka-eye--right" />
              <i className="kaka-mouth" />
            </span>
            <span className="kaka-body" />
            <span className="kaka-tail" />
            <span className="kaka-paw kaka-paw--left" />
            <span className="kaka-paw kaka-paw--right" />
            <span className="kaka-camera">
              <i className="kaka-camera__top" />
              <i className="kaka-camera__lens" />
              <i className="kaka-camera__shine" />
            </span>
            <span className="kaka-spark kaka-spark--one" />
            <span className="kaka-spark kaka-spark--two" />
          </div>
        )}
        <div className="character-plate" />
      </div>
      <div className="character-summary">
        <span>Lv.{status.level}</span>
        <strong>{bodyFormLabel}</strong>
      </div>
    </section>
  );
}
