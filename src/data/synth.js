export const chords = [
  { name: 'Dm7', role: 'tônica', notes: [50, 57, 60, 65] },
  { name: 'Bbmaj7', role: 'sexto grau', notes: [46, 53, 57, 62] },
  { name: 'Fmaj7', role: 'terceiro grau', notes: [53, 57, 60, 64] },
  { name: 'Cmaj9', role: 'sétimo grau', notes: [48, 55, 59, 62] },
  { name: 'Gm7', role: 'quarto grau', notes: [55, 58, 62, 65] },
  { name: 'Am7', role: 'quinto grau', notes: [45, 55, 60, 64] },
  { name: 'A7', role: 'dominante', notes: [45, 52, 55, 61] },
  { name: 'Dm9', role: 'tônica aberta', notes: [50, 57, 60, 64, 65] }
];

export const whiteKeys = [60, 62, 64, 65, 67, 69, 71, 72];

export const blackKeys = [
  { note: 61, slot: 1 },
  { note: 63, slot: 2 },
  { note: 66, slot: 4 },
  { note: 68, slot: 5 },
  { note: 70, slot: 6 }
];

export const keyLetters = {
  60: 'a', 61: 'w', 62: 's', 63: 'e', 64: 'd', 65: 'f', 66: 't',
  67: 'g', 68: 'y', 69: 'h', 70: 'u', 71: 'j', 72: 'k'
};

export const midiToFreq = (midi) => 440 * Math.pow(2, (midi - 69) / 12);
