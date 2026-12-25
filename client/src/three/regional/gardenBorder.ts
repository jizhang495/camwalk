import { terrain } from '../kit'
import { foliage, leafyShrub } from '../plants'
import type { Scenery } from './scenery'

// The larger of the two outlines that were traced from aerial pictures of the Fellows'
// Garden of Sidney Sussex College in 2025. It lies against the wall on Jesus Lane, west of
// the garden gate. The height survey of December 2019 has shrubs of 2 to 3 m here and no
// roof, and the view of 2009 shows the same border: dark and golden evergreens, low
// growth in front and a young tree. So it is planted, not built. The kinds, the number and
// the places of the shrubs are estimates.
// https://www.geograph.org.uk/photo/1193806 (6 March 2009, border left of the gate)
// https://www.openstreetmap.org/changeset/168197412 (outlines)
const dark = foliage('#3b5a22'),
  green = foliage('#54802f'),
  gold = foliage('#6d8939'),
  pale = foliage('#69903f')
/** X and Z in map metres, width and height, and the leaf. */
const shrubs: [number, number, number, number, typeof dark][] = [
  [260.5, -505, 2.7, 2.5, dark],
  [263, -505.4, 2.4, 2.2, green],
  [265.5, -505.7, 2.8, 2.7, dark],
  [259.9, -502.4, 2.2, 1.7, gold],
  [262.3, -502.7, 2.5, 2, green],
  [264.8, -503, 2.2, 1.8, dark],
  [267, -503.2, 2.4, 2.2, pale],
  [260.4, -499.9, 2, 1.3, green],
  [262.7, -500.1, 1.9, 1.2, pale],
  [265, -500.4, 2.1, 1.4, gold],
  [267.3, -500.7, 2, 1.3, dark],
  [261, -497.5, 1.7, 0.9, pale],
  [263.1, -497.7, 1.8, 1, gold],
  [265.3, -497.9, 1.6, 0.85, green],
  [267.4, -498.1, 1.7, 0.95, dark],
  [262, -495.4, 1.5, 0.7, green],
  [264.4, -495.6, 1.6, 0.75, pale],
  [266.8, -496, 1.5, 0.7, gold],
]

export const gateBorder: Scenery = {
  id: 'w1410122091',
  paint(k) {
    // Dug soil under the shrubs. The rounds overlap into one bed with a wavy edge.
    terrain(k, () =>
      shrubs.forEach(([x, z, w], i) => {
        const y = -0.02 + i * 0.0006,
          rim = (j: number): [number, number, number] => {
            const t = (j * Math.PI) / 6,
              r = w * 0.66 + 0.12 * Math.sin(3 * t + i)
            return [x + r * Math.cos(t), y, z + r * Math.sin(t)]
          }
        for (let j = 0; j < 12; j++) k.tri([x, y, z], rim(j + 1), rim(j), 'aggregate:#6d5a48')
      })
    )
    shrubs.forEach(([x, z, w, h, leaf], i) => leafyShrub(k, [x, -0.05, z], w * 1.25, h, leaf, { seed: i }))
  },
}
