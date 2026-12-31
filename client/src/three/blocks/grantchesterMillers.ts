import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { pitched } from '../regional/placeParts'
import { entrance, run, stack } from './grantchesterCottages'
import { arch, panel } from './pembrokeCourts'
import type { BuildingDetail } from './types'

// A single half-H plan, split across two footprints. The gable ends,
// bracketed eaves and coupled lights survive in the view down High Street.
// https://www.geograph.org.uk/photo/4716706
// https://historicengland.org.uk/listing/the-list/list-entry/1162877
const brick = 'stock:#e0d0ac'
const slate = 'slate:#4d545e'
const iron = 'metal:#393b35'
const joinery = '#49483d'
const sill = 'stone:#ccc1a4'
const eaves = 4.719

function light(k: Kit, x: number, base: number, round: boolean) {
  const w = 0.737,
    h = 1.084,
    head = base + h,
    rise = round ? w / 2 : 0.133
  arch(k, x, head, 0.008, w + 0.205, rise + 0.119, 'stock:#b39770')
  arch(k, x, head, 0.017, w, rise, iron)
  arch(k, x, head, 0.022, w - 0.077, rise - 0.044, 'glass:#6e7472')
  panel(k, x, base + h / 2, 0.009, w, h, 'glass:#616869')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.023), base + h / 2, 0.041, 0.05, h, 0.077, iron)
    if (round) k.box(x + s * (w / 2 + 0.039), head - 0.016, 0.064, 0.163, 0.107, 0.126, sill)
  }
  panel(k, x, head, 0.043, w, 0.046, iron)
  panel(k, x, base + (h + rise) / 2, 0.048, 0.023, h + rise, iron)
  for (const f of [1 / 3, 2 / 3]) panel(k, x, base + f * h, 0.039, w, 0.021, iron)
  k.box(x, base - 0.043, 0.058, w + 0.144, 0.091, 0.14, sill)
}

function pair(k: Kit, x: number, upperRound: boolean) {
  for (const s of [-1, 1]) {
    light(k, x + s * 0.477, 0.605, true)
    light(k, x + s * 0.477, 2.98, upperRound)
  }
}

function porch(k: Kit, s: number) {
  // The second door opens off the same covered landing, at right
  // angles to the door in the recessed front. Both stay closed.
  entrance(k, 0, 0.081, s > 0 ? '#3c4642' : '#434a51')
  k.at(-s * 0.884, 0, 0.813, (s * Math.PI) / 2, () => entrance(k, 0, 0.081, '#454940'))
  k.box(0, -0.054, 0.741, 1.814, 0.245, 1.49, 'brick:#806851')
  for (const x of [-0.748, 0.748]) {
    k.box(x, 1.242, 1.322, 0.086, 2.401, 0.089, joinery)
    k.box(x, 0.186, 1.322, 0.158, 0.281, 0.154, sill)
    k.rod(x, 1.934, 1.322, x, 2.324, 0.954, 0.039, joinery, 5)
  }
  k.box(0, 2.37, 1.314, 1.878, 0.136, 0.133, joinery)
  k.box(0, 2.577, 0.736, 1.897, 0.114, 1.794, slate, 0.224)
  k.box(0, 2.336, 1.629, 1.916, 0.117, 0.054, joinery)
}

export function millers(north: boolean): BuildingDetail {
  const party = 9.184
  const centre = north ? 2.554 : 15.79
  const d = north ? 9.041 : 9.541
  return {
    id: north ? 'w200837811' : 'w200837896',
    name: north ? 'Millers Cottages, Grantchester' : 'Millers Cottages, south wing',
    partOf: north ? undefined : 'w200837811',
    // Both wings share a stop. Look at the join behind the open landing.
    view: [-1535.35, 2738.126, -1522.3, 2743.3, 2.664],
    wall: brick,
    roof: slate,
    eaves,
    roofRise: 6.113 - eaves,
    mass(k, b) {
      // Use one roof datum for both sides of the party wall.
      const grade = k.scope === 'district' ? k.ground(-1524.956, 2743.58) - foundationLevel(b) : 0
      k.at(0, grade, 0, 0, () => {
        const points = b.points
        for (let i = 0; i < 8; i++) {
          if (i === (north ? 2 : 4)) continue
          run(k, points[i], points[(i + 1) % 8], (span) => {
            const wing = i === 7 || i === 0 || i === 6 || i === (north ? 5 : 1)
            const top = wing ? eaves : 4.481
            k.box(span / 2, (top - 0.589) / 2, -0.112, span + 0.033, top + 0.589, 0.224, brick)
            k.box(span / 2, -0.123, 0.012, span + 0.019, 0.481, 0.039, 'stock:#ad9773')
            if (i === 7) {
              pair(k, span / 2, true)
              for (const s of [-1, 1]) {
                const x = span / 2 + s * (span / 2 - 0.263)
                k.box(x, 4.693, 0.194, 0.094, 0.108, 0.512, joinery)
                k.rod(x, 4.354, 0.031, x, 4.671, 0.373, 0.041, joinery, 5)
              }
            } else if (i === (north ? 1 : 5)) {
              const s = north ? 1 : -1
              const a = north ? 0 : span
              k.at(a + s * 0.891, 0, 0, 0, () => porch(k, s))
              light(k, a + s * 0.889, 2.968, false)
              pair(k, a + s * 2.742, false)
            } else if (i === (north ? 6 : 0)) {
              pair(k, span / 2, true)
              for (const x of [0.172, span - 0.176]) k.cyl(x, 2.31, 0.083, 0.044, 0.044, 4.794, iron, 7)
            } else if (span > 3.5) {
              for (const y of [0.761, 2.927]) light(k, span / 2, y, false)
            }
          })
        }
        // Each gable runs on the exact bearing of its own short
        // front. The long range behind them has a common alignment.
        run(k, points[7], points[0], (w) => {
          k.at(w / 2, 0, -d / 2, Math.PI / 2, () =>
            pitched(k, {
              w: d / 2,
              d: w / 2,
              eaves,
              ridge: 6.113,
              over: 0.317,
              verge: 0.446,
              finish: slate,
              wall: brick,
              trim: joinery,
            })
          )
        })
        k.at(-1525.3, 0, 2734.3, Math.atan2(-18.6, 1.6), () => {
          const end = north ? 2.914 : 15.325
          k.at((end + party) / 2, 0, -6.45, 0, () =>
            pitched(k, {
              w: Math.abs(end - party) / 2,
              d: 4.283,
              eaves: 4.476,
              ridge: 5.927,
              over: 0.237,
              verge: 0,
              finish: slate,
              wall: brick,
              trim: joinery,
            })
          )
          // One stack on each crosswing and a third shared by the two
          // cottages in the middle. Short chimney pots break the skyline.
          stack(k, centre, -2.346, 6.736, 3, 'stock:#b8a47f')
          if (north) stack(k, party, -6.45, 6.886, 4, 'stock:#c6b28d')
        })
      })
      return true
    },
  }
}
