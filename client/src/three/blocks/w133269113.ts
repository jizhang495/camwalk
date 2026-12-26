import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, dim, shaded } from '../regional/homeFinish'
import { casement, type Hole } from '../regional/homeFronts'
import { hole, onSite, tiled, verge, wall, type Site } from '../regional/vineryWalls'
import type { BuildingDetail } from './types'

// Three homes at the corner of Vinery Road and Coldham's Lane, seen from across the lane by
// Hugh Venables on 21 August 2024: https://www.geograph.org.uk/photo/7928845
// Pale brick over a dark ground floor that stands back, wide dark windows, panels of projecting
// bricks and one roof with a light for each home. The survey of 2019 still shows the low house
// which stood here before, so the map outline gives the plan and the photograph all heights,
// good to about 0.3 m. Ends and back are estimates.
const pale = coat('gault:#c3b9b1'),
  black = coat('board:#26272a')
const dark = '#2a2c2f',
  cover = 'concrete:#584e4a'
const base = 2.6,
  eaves = 5.6,
  ridge = 9.1
/** The ground floor stands back this far. */
const back = 0.34
const homes = 3

/** Bricks standing out from the wall in every second course. */
function relief(k: Kit, x: number, low: number, high: number, wide: number) {
  const step = 0.15,
    n = Math.floor((high - low) / step),
    across = Math.round(wide / 0.3)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < across; j++)
      k.box(x + ((j + 0.5) / across - 0.5) * wide + (i % 2 ? 0.07 : -0.07), low + (i + 0.5) * step, 0.016, 0.21, 0.066, 0.034, dim('#c3b9b1', [1.02, 0.95, 1.05][(i + j) % 3])) // prettier-ignore
}
function pane(k: Kit, h: Hole, lights: number, seed: number) {
  casement(k, h.x, h.low, h.w, h.top - h.low, -0.09, lights, 'plain', dark, seed)
  k.box(h.x, h.low - 0.015, 0.01, h.w + 0.04, 0.035, 0.12, dark)
}
function front(k: Kit, s: Site) {
  const w = s.w / homes
  const upper = Array.from({ length: homes }, (_, i) => hole('window', i * w + 1.34, 1.79, 2.72, 4.92))
  wall(k, s, [0, 0], [s.w, 0], { top: eaves, from: base, holes: upper, paint: pale }, () => {
    for (const [i, h] of upper.entries()) {
      pane(k, h, 2, i * 5 + 1)
      k.box(h.x - 0.38, 3.52, -0.045, 0.72, 0.05, 0.07, dark)
      relief(k, i * w + 3.52, 2.72, 4.78, 0.9)
    }
  })
  // Below, black boards behind the line of the brick, with a pier beside each door.
  const lower = Array.from({ length: homes }, (_, i) => {
    const floor = s.ground(i * w + 3.5, 0.2)
    return [hole('window', i * w + 1.98, 1.74, 0.92, 1.88), hole('door', i * w + 3.42, 0.9, floor, floor + 2.08)]
  })
  wall(k, s, [0, -back], [s.w, -back], { top: base, holes: lower.flat(), paint: black }, () => {
    for (const [i, [window, door]] of lower.entries()) {
      pane(k, window, 2, i * 3 + 2)
      const y = (door.low + door.top) / 2,
        wood = i === homes - 1 ? '#6b4630' : '#303236'
      k.box(door.x, y, -0.06, door.w - 0.02, door.top - door.low, 0.05, wood)
      for (const v of [-0.3, 0, 0.3]) k.box(door.x + v, y, -0.03, 0.012, door.top - door.low - 0.1, 0.012, dim(wood, 0.6))
      k.box(door.x - 0.33, door.low + 1.02, -0.012, 0.03, 0.3, 0.05, 'metal:#a9adaf')
      k.box(door.x, door.low - 0.05, 0.14, door.w + 0.1, 0.14, 0.4, '#9d9992')
      k.box(door.x + 0.62, 1.55, back - 0.02, 0.12, 0.16, 0.07, '#1c1d1f')
    }
  })
  k.box(s.w / 2, base - 0.02, -back / 2, s.w, 0.04, back, dark)
  for (let i = 0; i < homes; i++) {
    const [a, b] = [(i + 1) * w - 0.38, i === homes - 1 ? s.w : (i + 1) * w + 0.06]
    wall(k, s, [a, 0], [b, 0], { top: base, paint: pale })
    wall(k, s, [a, -back], [a, 0], { top: base, paint: shaded(pale, 0.85) })
    if (i < homes - 1) wall(k, s, [b, 0], [b, -back], { top: base, paint: shaded(pale, 0.85) })
  }
}
const model: BuildingDetail = {
  id: 'w133269113',
  name: 'Corner of Vinery Road and Coldham’s Lane',
  view: [2426.7, 122.3, 2418.2, 127.7, 3.2],
  wall: 'stock:#c3b9b1',
  roof: 'slate:#584e4a',
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    onSite(k, site, 1, (s) => {
      const gable: Vec2[] = [
        [0, eaves],
        [s.d / 2, ridge - 0.05],
        [s.d, eaves],
      ]
      front(k, s)
      // North-west end, then the back and the end on Vinery Road.
      wall(k, s, [s.w, 0], [s.w, -s.d], { top: gable, paint: pale })
      const w = s.w / homes
      const rear = Array.from({ length: homes }, (_, i) => {
        const floor = s.ground(s.w - i * w - 1.5, -s.d - 0.3)
        return [
          hole('window', i * w + 1.3, 1.2, 3.5, 4.7),
          hole('window', i * w + 3.2, 0.9, 3.7, 4.7),
          hole('door', i * w + 1.6, 1.8, floor, floor + 2.1),
          hole('window', i * w + 3.45, 0.8, 1.1, 2.1),
        ]
      })
      wall(k, s, [s.w, -s.d], [0, -s.d], { top: eaves, holes: rear.flat(), paint: pale }, () => {
        for (const [i, [a, b, door, c]] of rear.entries()) {
          pane(k, a, 2, i + 4)
          pane(k, b, 1, i + 7)
          pane(k, c, 1, i + 9)
          casement(k, door.x, door.low, door.w, door.top - door.low, -0.09, 2, 'plain', dark, i)
        }
      })
      const end = [hole('window', 5, 0.7, 3.4, 4.8)]
      wall(k, s, [0, -s.d], [0, 0], { top: gable, holes: end, paint: pale }, () => pane(k, end[0], 1, 3))
      // One roof from end to end.
      const mid = -s.d / 2,
        out = 0.22,
        pitch = (ridge - eaves) / (s.d / 2),
        low = eaves + 0.06 - out * pitch
      const [x0, x1] = [-0.12, s.w + 0.12]
      const slope = (z: number) => ridge + 0.06 - pitch * Math.abs(z - mid)
      tiled(k, [[x0, low, out], [x1, low, out], [x1, ridge + 0.06, mid], [x0, ridge + 0.06, mid]], cover) // prettier-ignore
      tiled(k, [[x1, low, -s.d - out], [x0, low, -s.d - out], [x0, ridge + 0.06, mid], [x1, ridge + 0.06, mid]], cover) // prettier-ignore
      k.box(s.w / 2, ridge + 0.08, mid, x1 - x0, 0.09, 0.24, '#4d4542')
      for (const z of [0, -s.d]) {
        const side = z ? -1 : 1
        k.box(s.w / 2, eaves - 0.09, z + side * 0.03, s.w, 0.2, 0.05, dark)
        k.box(s.w / 2, eaves - 0.02, z + side * (out + 0.02), x1 - x0, 0.1, 0.11, dark)
        k.box(s.w / 2, eaves - 0.17, (z + side * out + z) / 2, s.w, 0.02, out, dark)
      }
      // Dark trims up the gables, and a pipe at the north-west corner.
      k.at(s.w, 0, 0, Math.PI / 2, () => {
        verge(k, [-out, low], [s.d / 2, ridge + 0.05], 0.1, dark, 0.15)
        verge(k, [s.d / 2, ridge + 0.05], [s.d + out, low], 0.1, dark, 0.15)
        k.rod(0.12, 0.05, 0.06, 0.12, eaves - 0.15, 0.06, 0.036, dark, 7)
      })
      k.at(0, 0, -s.d, -Math.PI / 2, () => {
        verge(k, [-out, low], [s.d / 2, ridge + 0.05], 0.1, dark, 0.15)
        verge(k, [s.d / 2, ridge + 0.05], [s.d + out, low], 0.1, dark, 0.15)
      })
      // A roof light for each home, high on the slope to the lane.
      const lean = Math.atan(pitch)
      for (let i = 0; i < homes; i++)
        k.at(i * w + 1.75, slope(-3.25), -3.25, 0, () => {
          k.box(0, 0.04, 0, 0.86, 0.07, 1.06, dark, lean)
          k.box(0, 0.075, 0.02, 0.72, 0.03, 0.9, 'glass:#8fa3ad', lean)
        })
    })
    return true
  },
}
export default model
