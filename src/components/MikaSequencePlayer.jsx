import { useEffect, useMemo, useState } from "react";
import { getMikaFrameConfig } from "../data/mikaFrameManifest.js";

const fallbackMikaAsset = `${import.meta.env.BASE_URL}assets/generated/mika-core.png`;

function useReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!mediaQuery) return undefined;

    function handleChange() {
      setReducedMotion(mediaQuery.matches);
    }

    handleChange();
    mediaQuery.addEventListener?.("change", handleChange);
    return () => mediaQuery.removeEventListener?.("change", handleChange);
  }, []);

  return reducedMotion;
}

export default function MikaSequencePlayer({
  stateId = "default_idle",
  className = "",
  alt = "",
  paused = false,
  fps,
}) {
  const reducedMotion = useReducedMotion();
  const config = getMikaFrameConfig(stateId);
  const frames = useMemo(() => config.frames.filter(Boolean), [config.frames]);
  const [frameIndex, setFrameIndex] = useState(0);
  const [assetFailed, setAssetFailed] = useState(false);
  const shouldPause = paused || reducedMotion || assetFailed || frames.length <= 1;
  const frameRate = fps || config.fps || 5;

  useEffect(() => {
    setFrameIndex(0);
    setAssetFailed(false);
  }, [stateId]);

  useEffect(() => {
    if (shouldPause) return undefined;
    const intervalId = window.setInterval(() => {
      setFrameIndex((current) => {
        const next = current + 1;
        if (next < frames.length) return next;
        return config.loop ? 0 : current;
      });
    }, 1000 / frameRate);

    return () => window.clearInterval(intervalId);
  }, [config.loop, frameRate, frames.length, shouldPause]);

  const activeFrame = assetFailed ? fallbackMikaAsset : frames[frameIndex] || fallbackMikaAsset;

  return (
    <img
      className={`mika-sequence-player ${className}`}
      src={activeFrame}
      alt={alt}
      draggable="false"
      data-mika-state={stateId}
      data-frame-index={assetFailed ? "fallback" : frameIndex + 1}
      onError={() => setAssetFailed(true)}
    />
  );
}
