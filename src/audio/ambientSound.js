// Soft background sound made in the browser with the Web Audio API, so the prototype needs no
// audio files. It is a quiet, low hum that fades in and out (no sudden sounds), and it only ever
// starts after a person turns sound on (calm preset, UR3; WCAG 1.4.2).

// Loudness for each Comfort Profile sound level. Deliberately quiet.
const LEVEL_VOLUME = { off: 0, low: 0.03, normal: 0.06 };
const FADE_SECONDS = 0.8;

let audioContext = null;
let masterGain = null;

function getAudioContext() {
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioContext) {
    audioContext = new AudioContextClass();
    masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioContext.destination);
    buildHum(audioContext, masterGain);
  }
  return audioContext;
}

// Two soft notes (A3 and E4) through a low-pass filter, with a very slow swell.
function buildHum(context, outputNode) {
  const filter = context.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 700;
  filter.connect(outputNode);

  const swellGain = context.createGain();
  swellGain.gain.value = 0.8;
  swellGain.connect(filter);

  [220, 329.63].forEach((frequency) => {
    const oscillator = context.createOscillator();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    oscillator.connect(swellGain);
    oscillator.start();
  });

  const swellOscillator = context.createOscillator();
  swellOscillator.frequency.value = 0.08;
  const swellDepth = context.createGain();
  swellDepth.gain.value = 0.2;
  swellOscillator.connect(swellDepth);
  swellDepth.connect(swellGain.gain);
  swellOscillator.start();
}

// Fades the background hum to the given level ("off", "low", "normal").
export function setAmbientLevel(level) {
  const targetVolume = LEVEL_VOLUME[level] ?? 0;
  if (targetVolume === 0 && !audioContext) return;
  const context = getAudioContext();
  if (!context) return;
  if (context.state === "suspended") context.resume();
  masterGain.gain.cancelScheduledValues(context.currentTime);
  masterGain.gain.setTargetAtTime(targetVolume, context.currentTime, FADE_SECONDS / 3);
}

// A short, soft two-note chime for the reward screen, only when sound is on.
export function playSoftChime(level) {
  const peakVolume = (LEVEL_VOLUME[level] ?? 0) * 2;
  if (peakVolume === 0) return;
  const context = getAudioContext();
  if (!context) return;
  if (context.state === "suspended") context.resume();
  [523.25, 783.99].forEach((frequency, noteIndex) => {
    const startTime = context.currentTime + noteIndex * 0.25;
    const oscillator = context.createOscillator();
    const noteGain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    noteGain.gain.setValueAtTime(0, startTime);
    noteGain.gain.linearRampToValueAtTime(peakVolume, startTime + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.2);
    oscillator.connect(noteGain);
    noteGain.connect(context.destination);
    oscillator.start(startTime);
    oscillator.stop(startTime + 1.3);
  });
}
