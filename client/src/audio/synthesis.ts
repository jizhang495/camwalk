// Original mono effects, built once on demand. Web Audio resamples on playback.
// The only repeating signal is unmodulated noise, with independent read heads
// for each sound. Gusts, footsteps, splashes and voices are scheduled separately.
export const sampleRate = 22050
const tau = Math.PI * 2
const white = () => 2 * Math.random() - 1

export const durations = {
  noise: 3.7,
  stone: 0.21,
  wood: 0.24,
  grit: 0.27,
  bell: 4.8,
  ring: 0.66,
  bird: 0.26,
  duck: 0.24,
  lap: 0.56,
  voices: 2.65,
}
export type Effect = keyof typeof durations
export function synthesise(kind: Effect) {
  const data = new Float32Array(Math.ceil(sampleRate * durations[kind]))
  if (kind === 'noise') {
    for (let i = 0; i < data.length; i++) data[i] = white()
  } else if (kind === 'voices') {
    // Unintelligible crowd murmur. Independent short phrases with different
    // pitches and vowel resonances, fading to silence between syllables.
    for (let voice = 0; voice < 17; voice++) {
      const base = 108 + Math.random() * 117
      let start = Math.floor(Math.random() * sampleRate * 0.65)
      for (let s = 0; s < 8; s++) {
        const length = Math.floor((0.09 + Math.random() * 0.18) * sampleRate)
        if (start + length >= data.length) break
        const hz = base * (1 + white() * 0.13)
        const vowel = Math.round((400 + 460 * Math.random()) / hz)
        let phase = 0,
          breath = 0
        for (let i = 0; i < length; i++) {
          const t = i / length
          phase += (tau * hz * (1.08 - 0.14 * t)) / sampleRate
          breath += 0.22 * (white() - breath)
          data[start + i] +=
            0.049 *
            Math.sin(tau * 0.5 * t) *
            (0.52 * Math.sin(phase) +
              0.45 * Math.sin(phase * vowel) +
              0.19 * Math.sin(phase * (vowel + 4)) +
              0.85 * breath)
        }
        start += length + Math.floor(Math.random() * 0.075 * sampleRate)
      }
    }
  } else if (kind === 'bell' || kind === 'ring') {
    // A hum, prime, minor third, fifth and slightly sharp nominal. Upper
    // partials decay first, leaving the hum audible across the colleges.
    const tower = kind === 'bell'
    const overtones = tower
      ? [
          [0.5, 0.15],
          [1, 0.32],
          [1.19, 0.14],
          [1.505, 0.08],
          [2.008, 0.19],
          [2.69, 0.07],
        ]
      : [
          [1, 0.44],
          [1.014, 0.29],
          [1.95, 0.21],
        ]
    for (const [partial, level] of overtones) {
      const increment = (tau * (tower ? 330 : 1610) * partial) / sampleRate
      const fall = Math.exp(-(4 + 2.5 * partial) / data.length)
      let a = level
      for (let i = 0; i < data.length; i++, a *= fall) data[i] += a * Math.sin(i * increment)
    }
  } else {
    let phase = 0,
      low = 0,
      mid = 0
    for (let i = 0; i < data.length; i++) {
      const u = i / data.length,
        t = i / sampleRate
      const hiss = white()
      low += 0.075 * (hiss - low)
      mid += 0.39 * (hiss - mid)
      if (kind === 'bird') {
        phase += (tau * (2370 + 960 * Math.sin(4.1 * u) + 67 * Math.sin(u * 31))) / sampleRate
        data[i] = Math.sin(phase) * Math.sin(u * Math.PI) ** 2 * 0.61
      } else if (kind === 'duck') {
        phase += (tau * (357 - 182 * u + 65 * mid)) / sampleRate
        data[i] =
          Math.sin(u * Math.PI) *
          (0.22 * Math.sin(phase * 2) + 0.31 * Math.sin(phase * 4) + 0.22 * Math.sin(phase * 5) + 0.22 * mid)
      } else if (kind === 'lap') {
        data[i] = Math.sin(Math.PI * u ** 0.62) * (low + 0.35 * mid) * (0.6 + 0.35 * Math.sin(t * 24))
      } else {
        const heel = Math.exp(-t * 41),
          toe = Math.exp(-Math.abs(t - 0.074) * 33)
        const texture = kind === 'grit' ? 0.52 * hiss + 0.52 * mid : 0.45 * mid
        const thump = Math.sin(tau * t * (kind === 'wood' ? 166 : 98)) * (kind === 'wood' ? 0.45 : 0.17)
        data[i] = (heel + 0.52 * toe) * (texture + 0.68 * low) + heel * thump
      }
    }
  }
  // Suppress clicks at either end of one-shots.
  if (kind !== 'noise')
    for (let i = 0; i < 88; i++) {
      data[i] *= i / 88
      data[data.length - i - 1] *= i / 88
    }
  return data
}
