export const mikaStateIds = [
  "default_idle",
  "fresh_light",
  "hydrated",
  "heavy_load",
  "good_mood",
  "low_energy",
];

function stateFrames(stateId) {
  return [1, 2, 3, 4].map((frame) => {
    const frameId = String(frame).padStart(2, "0");
    return `${import.meta.env.BASE_URL}assets/mika-seq/${stateId}/frame_${frameId}.png`;
  });
}

export const mikaFrameManifest = {
  default_idle: {
    stateName: "Default idle",
    frames: stateFrames("default_idle"),
    fps: 5,
    loop: true,
    playbackMode: "loop",
  },
  fresh_light: {
    stateName: "Fresh light",
    frames: stateFrames("fresh_light"),
    fps: 7,
    loop: true,
    playbackMode: "loop",
  },
  hydrated: {
    stateName: "Hydrated",
    frames: stateFrames("hydrated"),
    fps: 6,
    loop: true,
    playbackMode: "loop",
  },
  heavy_load: {
    stateName: "Heavy load",
    frames: stateFrames("heavy_load"),
    fps: 4,
    loop: true,
    playbackMode: "loop",
  },
  good_mood: {
    stateName: "Good mood",
    frames: stateFrames("good_mood"),
    fps: 8,
    loop: true,
    playbackMode: "loop",
  },
  low_energy: {
    stateName: "Low energy",
    frames: stateFrames("low_energy"),
    fps: 3,
    loop: true,
    playbackMode: "loop",
  },
};

export function getMikaFrameConfig(stateId) {
  return mikaFrameManifest[stateId] || mikaFrameManifest.default_idle;
}
