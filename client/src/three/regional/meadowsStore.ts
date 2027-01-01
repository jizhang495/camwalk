import type { Kit } from '../kit'

// Unlike the smaller cycle stores, the photographed shed has two
// broad ledged doors on the long side, opening onto the paved strip.
// https://www.onthemarket.com/details/15996437/#/photos/22
// https://images.portalimages.com/35351/30220856/brochure/s1/637417606865442237/d425a45d78eb59d9159e8b37af49c1530f2c0f25.pdf#page=4
export function meadowsStore(k: Kit, w: number, d: number) {
  const z = d / 2
  const timber = 'matte:#9b7158',
    dark = 'matte:#76523e',
    iron = 'metal:#2e3132'
  k.box(0, 0.906, 0, w, 2.056, d, timber)
  for (let i = 1; i < 15; i++) k.box(0, i * 0.129, 0, w + 0.009, 0.012, d + 0.009, dark)
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) k.box((s * w) / 2, 0.96, z * t, 0.06, 1.94, 0.06, dark)
    for (let j = 0; j < 6; j++)
      k.box(s * (j + 0.5) * 0.135, 0.935, z + 0.022, 0.133, 1.733, 0.048, 'matte:#b38a6e')
    for (const y of [0.39, 1.504]) {
      k.box(s * 0.808, y, z + 0.053, 0.028, 0.108, 0.037, iron)
      k.box(s * 0.686, y, z + 0.06, 0.265, 0.038, 0.022, iron)
    }
  }
  k.box(0, 0.878, z + 0.062, 0.205, 0.046, 0.038, iron)
  k.box(0.03, 0.837, z + 0.101, 0.055, 0.099, 0.051, iron)
  k.box(0, 1.942, 0, w + 0.175, 0.124, d + 0.176, dark)
  k.box(0, 2.019, 0, w + 0.195, 0.036, d + 0.195, 'metal:#636264')
}
