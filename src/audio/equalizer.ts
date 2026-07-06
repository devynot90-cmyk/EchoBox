// 10-band equalizer presets
export const equalizerPresets = {
  flat: {
    name: 'Flat',
    bands: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  },
  rock: {
    name: 'Rock',
    bands: [4, 3, 3, 2, 1, -1, 2, 3, 4, 5],
  },
  pop: {
    name: 'Pop',
    bands: [2, 3, 2, 0, -2, -2, 0, 2, 3, 2],
  },
  classical: {
    name: 'Classical',
    bands: [3, 2, 1, 0, 0, 0, 0, 1, 2, 3],
  },
  jazz: {
    name: 'Jazz',
    bands: [2, 2, 1, 0, 0, 0, 1, 2, 2, 2],
  },
  bassBoost: {
    name: 'Bass Boost',
    bands: [5, 4, 3, 2, 1, 0, -1, -2, -3, -4],
  },
  vocal: {
    name: 'Vocal',
    bands: [-1, 0, 1, 3, 2, 1, 0, 1, 0, -1],
  },
};

export const frequencies = [
  60, 170, 310, 600, 1000, 3000, 6000, 12000, 14000, 16000,
];

export interface EqualizerSettings {
  name: string;
  bands: number[];
}

export const applyEqualizerPreset = (presetName: keyof typeof equalizerPresets): EqualizerSettings => {
  return equalizerPresets[presetName];
};
