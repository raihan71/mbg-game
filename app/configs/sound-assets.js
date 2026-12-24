export const soundFiles = {
  chop: "mixkit-chopping-food-on-the-table-134.wav",
  pots: "mixkit-pots-clank-hard-1815.wav",
  cook: "mixkit-frying-fish-on-a-hot-pan-123.wav",
  engine: "car-driving.mp3",
  cheer: "fnaf-hooray.mp3",
  horn: "mixkit-classic-car-horn-1565.wav",
  pack: "mixkit-cutlery-placement-1855.wav",
  success: "mixkit-completion-of-a-level-2063.wav",
  select: "mixkit-video-game-treasure-2066.wav",
  start: "mixkit-bubbly-achievement-tone-3193.wav",
  bump: "mixkit-car-horn-718.wav",
};
export const soundUrl = (id) => `/sounds/${soundFiles[id]}`;
