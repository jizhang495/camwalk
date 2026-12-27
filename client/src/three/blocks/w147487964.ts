import type { Kit } from '../kit'
import { pipe } from '../regional/kingStreetSouth'
import { pitch } from '../regional/magdaleneRiver'
import { at, elevation, masonry, opening, panel, type Opening } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The 2025 college map places the WCs in the corner between B and C stairs.
// The 2015 park photograph shows only a long, high wall towards Milton's Walk.
// https://www.geograph.org.uk/photo/4350359
const brick = 'stock:#ded8ba'
const coping = 'stone:#b7ad97'
const frame = 'enamel:#26473c'
const eaves = 2.91

// AccessAble records an 85 cm clear door with a sloping threshold.
function wc(k: Kit, o: Opening, foot: number) {
  const { x, w, sill, head } = o
  const y = (foot + head) / 2
  panel(k, x, (sill + head) / 2, -o.depth, w, head - sill, '#25332e')
  k.box(x, y, -0.147, 0.85, head - foot, 0.06, frame)
  for (const s of [-1, 1]) k.box(x + s * 0.465, y, -0.073, 0.08, head - foot, 0.183, '#d6cdb7')
  k.box(x, head - 0.04, -0.056, w, 0.08, 0.157, '#e2d8c5')
  for (let j = -3; j <= 3; j++) panel(k, x + j * 0.106, y, -0.11, 0.011, head - foot - 0.1, '#182d26')
  k.box(x + 0.335, foot + 1, -0.102, 0.052, 0.175, 0.064, 'metal:#80786a')
  k.box(x + 0.28, foot + 1.045, -0.052, 0.15, 0.025, 0.046, 'metal:#cac6be')
  k.box(x, foot + 1.49, -0.094, 0.201, 0.161, 0.039, '#ebe6d9')
  k.sign(x, foot + 1.49, -0.066, 0.185, 0.138, 'WC', 'transparent', '#243134', 0, {
    border: false,
    font: 'sans-serif',
    pixelsPerMetre: 640,
  })
  k.box(x, foot - 0.008, 0.05, 0.85, 0.127, 0.38, 'flags:#bcb6a7', 0.21)
}

function highLight(k: Kit, o: Opening) {
  const { x, w, sill, head } = o
  const h = head - sill,
    y = (sill + head) / 2
  panel(k, x, y, -0.12, w, h, 'glass:#95a39c', 0.97, 0.65)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.039), y, -0.054, 0.078, h, 0.131, frame)
    k.box(x, y + s * (h / 2 - 0.032), -0.04, w, 0.064, 0.11, frame)
  }
  k.box(x, y, -0.076, 0.056, h, 0.112, frame)
  k.box(x, sill - 0.043, 0, w + 0.18, 0.086, 0.342, coping)
  k.box(x, head + 0.085, -0.019, w + 0.3, 0.17, 0.132, 'stock:#c7b99a')
}

export default {
  id: 'w147487964',
  name: "Christ's College Second Court service block",
  view: [391.306, -193.821, 399.897, -187.113, 1.57],
  eaves,
  roofRise: 0,
  wall: brick,
  roof: '#595b56',
  mass(k, site) {
    const p = site.points
    pitch(
      k,
      p.map((q) => at(q, eaves)),
      '#595b56'
    )
    for (let i = 0; i < 4; i++)
      elevation(k, site, p[i], p[(i + 1) % 4], (w, base, grade) => {
        // The college side is screened by planting in the aerial. The high lights
        // and exact positions of the openings here and on the ends are estimates.
        const lights = (
          i === 2 ? [-3.24, -1.61, 1.73, 3.32] : i === 3 ? [-0.95, 0.95] : i === 1 ? [0.37] : []
        ).map((x) => opening(x, 1.072, 1.92, 2.46, 0.12))
        const foot = i === 2 ? grade(0) : 0
        const entry = opening(0, 1.01, base, foot + 2.16, 0.18)
        masonry(k, w, base, eaves, brick, i === 2 ? [entry, ...lights] : lights, '#a39379')
        for (const light of lights) highLight(k, light)
        if (i === 2) wc(k, entry, foot)
        if (i === 1 || i === 3)
          pipe(k, i === 1 ? w / 2 - 0.21 : 0.23 - w / 2, base, eaves - 0.18, 'metal:#49463d')
        // Higher boundary parapet to the park side. Leave the gap to the
        // Fellows' Building clear where the green gate appears to stand.
        const top = i === 0 ? 3.47 : 3.07
        k.box(0, (eaves + top) / 2, -0.122, w + 0.018, top - eaves, 0.244, brick)
        k.box(0, top - 0.112, -0.08, w + 0.02, 0.104, 0.319, 'stock:#c3bcab')
        k.box(0, top + 0.035, -0.087, w + 0.11, 0.081, 0.376, coping)
        if (i === 0) {
          k.box(0, 2.93, 0.01, w + 0.06, 0.133, 0.111, 'stock:#e6dcb9')
          k.box(0, 2.832, 0.006, w, 0.053, 0.064, 'stock:#ab9f85')
          for (const s of [-1, 1])
            k.box(
              s * (w / 2 - 0.225),
              (base + top) / 2 - 0.08,
              0.028,
              0.431,
              top - base - 0.16,
              0.149,
              'stock:#d8ccad'
            )
        }
      })
    return true
  },
} satisfies BuildingDetail
