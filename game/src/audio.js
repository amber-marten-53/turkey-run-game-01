let context = null;

const CUES = {
  dash: [440, 660, 880],
  corn: [523, 659, 784],
  feather: [784, 988, 1175],
  pie: [392, 494, 659],
  bump: [185, 146],
  knife: [330, 247],
  caught: [294, 220, 147],
  escape: [523, 659, 784, 1047],
};

export function wakeAudio() {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!context && AudioEngine) context = new AudioEngine();
  if (context?.state === 'suspended') context.resume();
}

export function playCue(kind) {
  if (!context || context.state !== 'running') return;
  const notes = CUES[kind];
  if (!notes) return;
  const start = context.currentTime;
  for (let i = 0; i < notes.length; i++) {
    const oscillator = context.createOscillator();
    const volume = context.createGain();
    const at = start + i * 0.085;
    oscillator.type = kind === 'bump' || kind === 'knife' || kind === 'caught' ? 'triangle' : 'sine';
    oscillator.frequency.setValueAtTime(notes[i], at);
    volume.gain.setValueAtTime(0.0001, at);
    volume.gain.exponentialRampToValueAtTime(0.07, at + 0.012);
    volume.gain.exponentialRampToValueAtTime(0.0001, at + 0.16);
    oscillator.connect(volume);
    volume.connect(context.destination);
    oscillator.start(at);
    oscillator.stop(at + 0.17);
  }
}

export function cueForMessage(message, mode) {
  if (mode === 'finished') return message.includes('OPEN') || message.includes('FREEDOM') ? 'escape' : 'caught';
  if (message.includes('WING-POWER')) return 'dash';
  if (message.includes('CORN')) return 'corn';
  if (message.includes('FEATHER')) return 'feather';
  if (message.includes('PIE')) return 'pie';
  if (message.includes('KNIFE')) return 'knife';
  if (message.includes('BONK')) return 'bump';
  return '';
}
