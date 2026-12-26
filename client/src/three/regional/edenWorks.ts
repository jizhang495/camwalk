import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { ridgeTiles } from './earlStreetParts'
import { both, brick, door, downpipe, gable, onFront, wall } from './parkerParts'
import { opening } from '../blocks/botolphMasonry'
import { coat, face, gault, lead, lid, plinth, slates, type Light } from './prospectParts'
import { houseSash, roundHead } from './jesusLaneHouses'
import { slope } from './wesleyCourt'

// The old glass works at 74 Eden Street and two plain buildings in the yards behind it.
// https://www.geograph.org.uk/photo/1257484 (17 February 2009), the gable from the north
// https://www.geograph.org.uk/photo/710707 (22 February 2008), the same gable from farther off
// The range behind the gable, the low roofs round it and both buildings in the yards are not
// seen in a photograph. They follow the mapped outlines and the 2022 height survey.
const teal = 'enamel:#2b4f60',
  deep = 'enamel:#1f3a48'

/** 74 Eden Street: a white gable with a blue door and a great workshop window. */
export function glassWorks(k: Kit, site: Feature) {
  onFront(k, site, 11, (_, base, grade) => {
    const w = 7.47,
      y = grade(3.7, 0.4),
      foot = grade(1.55, 0.3) + 0.1
    const top: [number, number][] = [
        [0, y + 3.95],
        [3.05, y + 5.9],
        [w, y + 3.15],
      ],
      eaves = y + 3.12
    // Wall with its openings up to the lower eaves, then the gable.
    const light = { x: 4.75, w: 2.25, sill: y + 0.95, head: y + 3.0 }
    brick(
      k,
      [0, 0],
      [w, 0],
      base,
      eaves,
      coat,
      [opening(1.55, 1.08, foot, foot + 2.62, 0.14), opening(light.x, light.w, light.sill, light.head, 0.14)],
      (o) => {
        if (o.x < 0) {
          door(k, o, teal, { light: 0.42, bars: 2, frame: teal })
          return
        }
        roundHead(k, o.x, o.head - 0.26, o.w / 2, 0.26, o.depth, coat, teal)
        houseSash(k, o, { columns: 2, rows: 2, trim: teal, sill: teal, glass: 'glass:#54636a' })
        k.box(o.x, o.sill + 0.42, 0.02 - o.depth, o.w - 0.1, 0.07, 0.07, teal)
      },
      coat
    )
    wall(k, [0, 0], [w, 0], () => {
      const x = 1.5 - w / 2,
        hole = opening(x, 0.92, y + 3.5, y + 4.75, 0.12)
      // The upper sash is glazed from the face of the gable.
      k.box(x, hole.sill + 0.62, 0.012, 1.08, 1.4, 0.04, '#e6e5df')
      k.at(0, 0, 0.17, 0, () => houseSash(k, hole, { columns: 1, rows: 1, trim: '#e6e5df', sill: '#dcdad2' }))
      k.box(x + 1.15, y + 3.35, 0.09, 0.2, 0.26, 0.18, '#dfe3e6')
    })
    gable(k, [0, 0], [w, 0], eaves - 0.01, top, coat)
    plinth(k, [0, 0], [w, 0], base, y + 0.62, deep)
    downpipe(k, 0.14, 0, grade(0.2, 0.3) + 0.04, y + 3.8, deep)

    // The range behind it, with its ridge along the plot.
    const far = 16.5,
      l = -0.02
    face(k, [w - 0.03, 0], [7.36, -10.82], base, y + 3.1, gault)
    face(k, [0.16, -8.23], [0, 0], base, y + 3.9, gault)
    const tail: Vec2[] = [
      [7.39, -10.82],
      [8.23, -18.63],
      [4.85, -19.89],
      [4.88, -22.39],
      [-1.85, -23.13],
      [-2.16, -19.01],
      [-3.89, -16.73],
      [-4.83, -13.17],
      [-3.17, -10.88],
      [-3.1, -8.2],
      [0.16, -8.23],
    ]
    const low = y + 2.85
    tail.slice(1).forEach((b, i) => {
      const a = tail[i],
        long = Math.hypot(b[0] - a[0], b[1] - a[1]),
        lights: Light[] = long > 3.5 ? [{ x: long / 2, w: 1.1, sill: y + 1, head: y + 2.25, cols: 2, rows: 1 }] : []
      face(k, a, b, base, low + 0.12, gault, lights)
    })
    lid(k, tail, low, lead)
    const mid = 3.05,
      ridge = y + 5.86,
      over = 0.1
    slope(k, slates, [w + 0.12, y + 3.05, over], [w + 0.12, y + 3.05, -far], [mid, ridge, -far], [mid, ridge, over])
    slope(k, slates, [l - 0.12, y + 3.85, -far], [l - 0.12, y + 3.85, over], [mid, ridge, over], [mid, ridge, -far])
    face(k, [w, -10.7], [w, -far], low - 0.2, y + 3.1, gault)
    face(k, [0, -far], [0, -8.1], low - 0.2, y + 3.9, gault)
    gable(k, [w, -far], [0, -far], low - 0.2, [[0, y + 3.1], [w - mid, ridge - 0.05], [w, y + 3.9]], gault)
    k.at(0, 0, 0, 0, () => {
      k.box(mid, ridge + 0.03, (over - far) / 2, 0.22, 0.09, far + over, 'slate:#77767a')
      // Two long roof lights over the workshop.
      for (const z of [-5.2, -9.4]) {
        const at = (u: number, d: number, up = 0.03): [number, number, number] => {
          const f = (u - mid) / (w - mid)
          return [u, ridge + (y + 3.05 - ridge) * f + up, d]
        }
        slope(k, 'glass:#5d6a70', at(6.1, z + 0.75), at(6.1, z - 0.75), at(4.4, z - 0.75), at(4.4, z + 0.75))
      }
    })
    // Dark boards edge the gable.
    for (const [a, b] of [
      [top[0], top[1]],
      [top[2], top[1]],
    ])
      k.rod(a[0], a[1] + 0.02, 0.07, b[0], b[1] + 0.02, 0.07, 0.05, '#26313a', 4)
  })
  return true
}

/** A plain brick range behind City Road: the pitched part and the low rooms at its north end. */
export function yardRange(k: Kit, site: Feature) {
  onFront(k, site, 2, (_, base, grade) => {
    const y = grade(3.8, 0.4),
      w = 7.6,
      eaves = y + 3.2,
      ridge = y + 5.8,
      back = 9.6
    const sash = (x: number, wide = 1): Light => ({ x, w: wide, sill: y + 1, head: y + 2.35, cols: 2, rows: 2 })
    face(k, [0, 0], [w, 0], base, eaves, gault, [sash(1.4), sash(6.2)], [
      { x: 3.8, w: 0.95, floor: grade(3.8, 0.3) + 0.1, head: y + 2.45, tint: 'enamel:#4a5a4d', light: 0.28 },
    ])
    gable(k, [w, 0], [w, -back], base, [[0, eaves - 0.04], [back / 2, ridge - 0.05], [back, eaves - 0.04]], gault)
    gable(k, [0, -back], [0, 0], base, [[0, eaves - 0.04], [back / 2, ridge - 0.05], [back, eaves - 0.04]], gault)
    face(k, [w, -back], [0, -back], base, eaves, gault)
    const o = 0.14
    slope(k, slates, [-o, eaves - 0.05, o], [w + o, eaves - 0.05, o], [w + o, ridge, -back / 2], [-o, ridge, -back / 2])
    slope(k, slates, [w + o, eaves - 0.05, -back - o], [-o, eaves - 0.05, -back - o], [-o, ridge, -back / 2], [w + o, ridge, -back / 2])
    ridgeTiles(k, -o, w + o, back / 2, ridge)
    // Lean-to towards City Road and the strip along the north side.
    const lean = (line: Vec2[], high: number, lights: Light[]) => {
      line.slice(1).forEach((b, i) => face(k, line[i], b, base, y + high, gault, i === 0 ? lights : []))
      lid(k, line, y + high - 0.06, lead)
    }
    lean([[7.64, -5.3], [13.91, -5.39], [14.03, -9.61], [7.65, -9.32], [7.64, -5.3]], 3, [sash(1.7), sash(4.5)])
    lean([[7.65, -9.5], [7.65, -10.9], [0.75, -10.5], [0.8, -9.5], [7.65, -9.5]], 2.7, [])
    lean([[0.1, -7.98], [-0.65, -7.95], [0, 0], [0.1, 0]], 2.9, [])
  })
  return true
}

/** The brick building at the back of the plot, pitched towards the yard and flat behind. */
export function yardBlock(k: Kit, site: Feature) {
  onFront(k, site, 4, (_, base, grade) => {
    const y = grade(8, 0.4),
      w = 15.95,
      low = y + 3,
      high = y + 6,
      d = 3.3
    const lights: Light[] = [2, 5, 11, 14].map((x) => ({ x, w: 1.1, sill: y + 0.95, head: y + 2.3, cols: 2, rows: 2 }))
    face(k, [0, 0], [w, 0], base, low, gault, lights, [
      { x: 8, w: 1, floor: grade(8, 0.3) + 0.1, head: y + 2.45, tint: 'enamel:#40504a', light: 0.28 },
    ])
    slope(k, slates, [-0.1, low - 0.1, 0.12], [w + 0.1, low - 0.1, 0.12], [w + 0.1, high, -d], [-0.1, high, -d])
    ridgeTiles(k, -0.1, w + 0.1, d, high)
    gable(k, [w, 0], [w, -8.04], base, [[0, low - 0.05], [d, high - 0.05], [8.04, high - 0.05]], gault)
    gable(k, [-0.11, -6.99], [0, 0], base, [[0, high - 0.05], [6.99 - d, high - 0.05], [6.99, low - 0.05]], gault)
    const rear: Vec2[] = [
      [15.96, -8.04],
      [14.81, -7.61],
      [-0.11, -6.99],
    ]
    rear.slice(1).forEach((b, i) => face(k, rear[i], b, base, high, gault))
    lid(k, [[-0.05, -d], [w, -d], ...rear], high - 0.06, lead)
    for (const s of both) k.box(w / 2 + s * 4.5, high + 0.12, -5.4, 1.2, 0.3, 0.9, 'glass:#66757c')
  })
  return true
}
