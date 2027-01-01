import type { Kit } from '../kit'
import { coat, panel, sheet } from '../regional/homeFinish'
import { onFacet } from '../regional/homeFronts'
import { glazed, pitched } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// D06 B784-01, the gable beside the outdoor dining terrace.
// https://www.aandslandscape.co.uk/project/dining-area-shade-at-the-perse-school-cambridge/
const brick = coat('brick:#a87959')
const roof = 'slate:#806e60'
const trim = 'metal:#837f75'
const frame = 'metal:#30383a'
const eaves = 2.78
const ridge = 5.46

function gable(k: Kit, w: number) {
  const x = w / 2
  // Vertical cladding on the upper half towards the field.
  k.tri([x, eaves, 0.018], [w, eaves, 0.018], [x, ridge, 0.018], 'metal:#898582')
  for (let i = 0; i < 37; i++) {
    const h = (ridge - eaves) * (1 - (i + 0.5) / 37)
    k.box(x + (x * (i + 0.5)) / 37, eaves + h / 2, 0.044, 0.033, h, 0.049, 'metal:#b6b4ab')
  }
  k.box(x + 0.61, 1.336, 0.042, 1.175, 2.699, 0.088, frame)
  sheet(k, x + 0.082, x + 1.142, 0.044, 2.008, 0.091, '#994438')
  sheet(k, x + 0.082, x + 1.142, 2.089, 2.616, 0.091, 'glass:#788790')
  glazed(k, x + 2.733, 0.548, 3.135, 2.152, { frame, glass: 'streetWindow:#778c81', lights: 4, transom: 0.69 })
  k.box(x + 1.018, 1.075, 0.138, 0.034, 0.393, 0.056, 'metal:#b4b3aa')
  k.at(x, 0, -10.52, Math.PI / 2, () =>
    pitched(k, {
      w: 10.52,
      d: x,
      eaves,
      ridge,
      finish: roof,
      wall: brick.tint,
      trim,
      over: 0.19,
      verge: 0.206,
    })
  )
}

export default {
  id: 'w172265188',
  name: 'Staff Room',
  partOf: 'w648181527',
  view: [1440.98, 2527.28, 1428.85, 2518.83, 2.16],
  wall: brick.tint,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, b) {
    const p = b.points
    for (const [i, a] of p.entries()) {
      onFacet(k, a, p[(i + 1) % p.length], (w) => {
        const top = i >= 1 && i <= 3 ? 2.62 : eaves
        panel(k, 0, w, -0.416, top, 0, brick)
        if (i === 5) return gable(k, w)
        if (i === 1) {
          // w1513929124 meets the west side of the link.
          k.box(1.19, 1.12, 0.032, 1.37, 2.295, 0.083, frame)
          k.box(1.19, 1.11, 0.088, 1.212, 2.2, 0.044, 'metal:#66695e')
          k.box(0.765, 1.281, 0.128, 0.036, 0.478, 0.062, trim)
        }
        if (i === 3) {
          // The private path w1513929123 meets the opposite side.
          k.box(2.53, 1.171, 0.03, 1.98, 2.412, 0.086, frame)
          for (const d of [-1, 1]) {
            const x = 2.53 + d * 0.467
            k.box(x, 1.15, 0.085, 0.897, 2.302, 0.046, 'metal:#66695e')
            sheet(k, x - 0.334, x + 0.334, 0.853, 2.179, 0.113, 'glass:#5d7177')
            k.box(2.53 + d * 0.11, 1.115, 0.156, 0.032, 0.525, 0.074, trim)
          }
        }
        if (w < 7) return
        const n = Math.floor(w / 3.4)
        for (let j = 0; j < n; j++)
          glazed(k, ((j + 0.5) * w) / n, 0.81, 2.18, 1.62, {
            frame,
            glass: 'streetWindow:#677777',
            lights: 3,
            transom: 0.73,
          })
        k.cyl(0.22, 1.387, 0.076, 0.056, 0.056, 2.859, trim, 6)
      })
    }
    onFacet(k, p[0], p[1], () => {
      // The low link and the flat western extension sit below the eaves.
      k.box(9.74, 2.736, -0.342, 10.54, 0.107, 0.974, trim)
      k.box(16.055, 2.624, 2.684, 2.88, 0.137, 6.715, trim)
      k.box(2.42, 2.769, -3.657, 5.147, 0.136, 7.63, 'matte:#8b8a82')
    })
    return true
  },
} satisfies BuildingDetail
