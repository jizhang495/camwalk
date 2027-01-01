import type { Feature } from '../../geo'
import { stroke } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { casework, chair, readingLights, table } from './girtonReading'
import { burnt, clay, ranges, red } from './girtonWaterhouse'
import { hole, level, pierced, quad, type Hole } from './wychfieldParts'

// Stanley Library, ground floor. The College's 13.5 × 6.5 m event plan
// faces the canted bay. Use the small classroom set-up photographed on
// 9 November 2021, with the piano at the end nearest Old Hall.
// https://www.girton.cam.ac.uk/sites/default/files/2020-09/StanleyLibrary.pdf
// https://www.girton.cam.ac.uk/conferencing/conferences/rooms/stanley-library
const wood = 'matte:#674231'
const chairOak = 'matte:#c39a65'
const paper = 'matte:#705746'
const ceiling = 'matte:#f2e8cd'

// Keep the original upper range's rhythm, heights, hoods and projecting
// buttresses. Above the meeting room the small lead cames can be flat.
function upperWall(k: Kit, w: number, schedule: number | string) {
  const n = typeof schedule === 'number' ? schedule : schedule.length
  const pitch = w / n
  const openings: Hole[] = []
  for (let j = 0; j < n; j++) {
    if (typeof schedule === 'string' && schedule[j] === '.') continue
    const x = (j + 0.5 - n / 2) * pitch
    const span = Math.min(pitch * 0.65, 3.5)
    const p = hole(x, span, 7.07, 3.51, 0.16)
    openings.push(p)
    quad(k, p.l, p.r, p.y, p.Y, -0.16, 'glass:#434853')
    const lights = Math.max(2, Math.floor(span / 0.63))
    for (let i = 0; i <= lights; i++) {
      const u = p.l + 0.043 + (i * (span - 0.086)) / lights
      quad(k, u - 0.043, u + 0.043, p.y, p.Y, -0.041, clay)
    }
    for (let i = 1; i < 6; i++) {
      const v = p.y + ((p.Y - p.y) * i) / 6
      quad(k, p.l, p.r, v - 0.02, v + 0.02, -0.12, '#363d3c')
    }
    quad(k, p.l, p.r, 9.45, 9.54, -0.035, clay)
    k.box(x, p.y - 0.062, 0.008, span + 0.22, 0.13, 0.39, clay)
    for (const s of [-1, 1]) {
      const u = x + s * span * 0.29
      stroke(k, x + s * (span / 2 + 0.1), 10.62, u, 10.95, 0.04, 0.115, clay)
      stroke(k, u, 10.95, x, 11.1, 0.04, 0.115, clay)
    }
    if (j > 0) {
      k.box(x - pitch / 2, 7.99, 0.15, 0.53, 4.48, 0.41, red)
      k.box(x - pitch / 2, 10.23, 0.16, 0.6, 0.18, 0.5, clay, 0.23)
    }
  }
  pierced(k, [-w / 2, w / 2], [5.75, 11.5], openings, red)
  k.box(0, 11.38, 0.034, w, 0.2, 0.18, clay)
  quad(k, -w / 2, w / 2, 6.11, 6.3, 0.016, burnt)
}

function furnishings(k: Kit) {
  for (let j = -2; j <= 2; j++) k.box(j * 1.32, 4.09, -8.69, 0.103, 0.15, 13.5, ceiling)
  for (let j = 0; j <= 9; j++) k.box(0, 4.095, -1.96 - j * 1.5, 6.64, 0.14, 0.104, ceiling)
  for (const s of [-1, 1]) {
    k.at(s * 2.57, 0.12, -2.42, Math.PI, () => casework(k, 1.14, s + 5, wood))
    k.at(s * 2.79, 0.12, -7.62, (-s * Math.PI) / 2, () => casework(k, 2.69, s + 3, wood))
    k.at(s * 2.73, 0.12, -14.05, (-s * Math.PI) / 2, () => casework(k, 1.56, s + 7, wood))
    k.box(s * 0.71, 1.58, -15.34, 1.38, 2.91, 0.1, wood)
    k.box(s * 0.12, 1.12, -15.25, 0.045, 0.32, 0.08, 'metal:#c39962')
    k.box(s * 1.38, 0.54, -2.18, 0.064, 0.85, 0.064, 'metal:#ab8d63')
    k.cyl(s * 1.38, 1.09, -2.18, 0.11, 0.22, 0.25, 'enamel:#f8e8c7', 8)
  }
  k.box(0, 2.13, -15.52, 6.96, 4, 0.2, paper)
  k.box(2.23, 0.68, -14.39, 1.46, 1.12, 1.28, 'enamel:#271e1c')
  k.box(2.23, 0.86, -13.68, 1.39, 0.046, 0.186, 'matte:#ebe3cc')
  for (const z of [-4.92, -11.61]) {
    k.box(0, 0.133, z, 4.13, 0.024, 5.18, 'matte:#384151')
    k.box(0, 0.147, z, 3.99, 0.01, 5.04, 'matte:#bfaa88')
    k.box(0, 0.156, z, 3.66, 0.01, 4.68, 'matte:#74423c')
    k.box(0, 0.162, z, 1.51, 0.01, 1.51, 'matte:#434754', 0, Math.PI / 4)
  }
  for (const z of [-3.65, -6.3, -8.95]) {
    const n = z === -6.3 ? 3 : 2
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5 - n / 2) * (n === 3 ? 2.03 : 2.45)
      k.at(x, 0.139, z, 0, () => {
        table(k, 1.42, 0.67, 'matte:#d8bb8a', 'metal:#807f77')
        k.at(0, 0, -0.53, 0, () => chair(k, chairOak, chairOak))
      })
    }
  }
}

export function stanley(k: Kit, site: Feature) {
  level(k, site.points, 0.12, 'matte:#976d4c')
  level(k, site.points, 4.16, ceiling, true)
  const upper: Record<number, number | string> = { 0: 1, 1: 1, 2: 1, 4: 'www.', 6: 4 }
  ranges(k, site, {
    eaves: 11.5,
    ridge: 15.2,
    bays: {},
    roofs: [
      [6, 9.15, 0, 0],
      [1, 4, 0, 0, 0, 1.22],
    ],
    side(k, f, base, i) {
      if (!upper[i]) return false
      const { w } = f
      upperWall(k, w, upper[i])
      const side = i === 4 || i === 6
      // The short light is just clear of the party wall with Tower Wing.
      const panes =
        i === 4
          ? [hole(-4.45, 1.91, 0.49, 3.36, 0.5), hole(1.36, 1.07, 0.49, 3.36, 0.5)]
          : i === 6
            ? [hole(-3.02, 1.91, 0.49, 3.36, 0.5), hole(4.38, 1.91, 0.49, 3.36, 0.5)]
            : [hole(0, i === 1 ? 2.74 : 1.09, 0.49, 3.36, 0.26)]
      pierced(k, [-w / 2, w / 2], [base, 5.75], panes, red)
      k.box(0, 4.13, 0, w, 0.16, 0.15, burnt)
      const depth = side ? 1.28 : 0.44
      k.at(0, 0, -depth, Math.PI, () =>
        pierced(
          k,
          [-w / 2, w / 2],
          [0.12, 4.16],
          panes.map(({ l, r, y, Y, deep }) => ({ l: -r, r: -l, y, Y, deep: depth - deep! })),
          paper
        )
      )
      for (const pane of panes) {
        const x = (pane.l + pane.r) / 2,
          span = pane.r - pane.l
        readingLights(k, pane, i === 1 ? 3 : span > 1.2 ? 2 : 1, wood, true)
        k.box(x, 0.43, -depth / 2, span + 0.22, 0.116, depth + 0.32, clay)
        k.box(x, 3.93, 0, span + 0.22, 0.17, 0.22, clay)
        if (side)
          for (const s of [-1, 1])
            k.box(x + (s * span) / 2, 2.05, -depth - 0.13, 0.236, 3.76, 0.13, 'matte:#b98e5d')
      }
      if (i === 1) furnishings(k)
      return true
    },
  })
}
