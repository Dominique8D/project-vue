export const PIANO_SYNTH_CONFIG = {
  reference: {
    midiNote: 69,
    frequencyHz: 440,
    semitonesPerOctave: 12,
  },
  envelope: {
    floorGain: 0.0001,
    peakGain: 0.24,
    attackSeconds: 0.006,
    decaySeconds: 2.4,
    releaseTimeConstantSeconds: 0.04,
    releaseSeconds: 0.2,
    stopPaddingSeconds: 0.05,
  },
  filter: {
    type: 'lowpass',
    initialFrequencyHz: 5000,
    finalFrequencyHz: 1700,
    decaySeconds: 1.6,
    q: 0.7,
  },
  tone: {
    minimum: 0,
    default: 50,
    maximum: 100,
    warmFrequencyMultiplier: 0.5,
    brightFrequencyMultiplier: 2,
    transitionTimeConstantSeconds: 0.03,
  },
  volume: {
    minimum: 0,
    default: 50,
    maximum: 100,
    maximumGainMultiplier: 1.5,
    transitionTimeConstantSeconds: 0.03,
  },
  harmonicAmplitudes: [0, 0.9, 0.52, 0.31, 0.2, 0.13, 0.08, 0.05, 0.03, 0.018],
} as const
