import { useEffect, useState } from "react";
import { getMikaStateConfig, resolveMikaStateFromStatus } from "../data/mikaStates.js";
import FeedbackBubble from "./FeedbackBubble.jsx";

const mikaAssetPath = `${import.meta.env.BASE_URL}assets/generated/mika-core.png`;

const proactiveActions = {
  default_idle: ["blink", "mini-wave", "soft-tilt"],
  fresh_light: ["micro-jump", "soft-tilt", "blink"],
  hydrated: ["soft-tilt", "mini-wave", "blink"],
  heavy_load: ["slow-droop", "blink"],
  good_mood: ["micro-jump", "mini-wave", "blink"],
  low_energy: ["slow-droop", "blink"],
};

function pickRandom(items) {
  if (!items?.length) return "";
  return items[Math.floor(Math.random() * items.length)];
}

function getStateTone(status) {
  const state = resolveMikaStateFromStatus(status);
  if (state === "heavy_load") return "burden";
  if (state === "low_energy") return "tired";
  if (state === "good_mood") return "glow";
  if (state === "hydrated") return "hydrated";
  if (state === "fresh_light") return "fresh";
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
  const [activePrompt, setActivePrompt] = useState("");
  const [activeAction, setActiveAction] = useState("");
  const stateTone = getStateTone(status);
  const stateId = resolveMikaStateFromStatus(status);
  const stateConfig = getMikaStateConfig(stateId);
  const animationClass = status.animationClass || stateConfig.animationClass;
  const visualOverlay = status.visualOverlay || stateConfig.visualOverlay;
  const bubbleText = activePrompt || feedback;

  useEffect(() => {
    if (!featured) {
      setActivePrompt("");
      setActiveAction("");
      return undefined;
    }

    let timerId;
    let clearId;
    let disposed = false;
    const prompts = stateConfig.activePrompts?.length ? stateConfig.activePrompts : [stateConfig.feedbackText];
    const actions = proactiveActions[stateId] || proactiveActions.default_idle;

    function clearActiveCue() {
      setActivePrompt("");
      setActiveAction("");
    }

    function scheduleCue() {
      const delay = 10000 + Math.random() * 5000;
      timerId = window.setTimeout(() => {
        if (disposed) return;
        if (document.hidden) {
          scheduleCue();
          return;
        }

        setActivePrompt(pickRandom(prompts));
        setActiveAction(pickRandom(actions));

        clearId = window.setTimeout(() => {
          if (disposed) return;
          clearActiveCue();
          scheduleCue();
        }, 3200);
      }, delay);
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        window.clearTimeout(clearId);
        clearActiveCue();
      }
    }

    scheduleCue();
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      disposed = true;
      window.clearTimeout(timerId);
      window.clearTimeout(clearId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [featured, stateConfig, stateId]);

  return (
    <section
      className={`character-panel card character-skin--${skinId} character-form--${bodyForm} character-state--${stateTone} ${animationClass} ${visualOverlay} ${activeAction ? `is-proactive proactive-${activeAction}` : ""} ${
        featured ? "character-panel--featured" : ""
      }`}
    >
      <FeedbackBubble>{bubbleText}</FeedbackBubble>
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
