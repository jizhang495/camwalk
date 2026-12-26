import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { nameplate as cast } from '../castleEndGround'
import { kerbside } from '../kerbside'
import { column, plate, stand, wirePole } from '../parkerFurniture'
import { streetParking } from '../parking'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { kerbMarks, kerbOf } from '../sturtonKerb'
import { paintYard } from '../yardParts'
import {
  bays,
  bed,
  boards,
  bollards,
  closed,
  closure,
  kerbs,
  lamps,
  leaves,
  mouths,
  nameplate,
  north,
  on,
  plates,
  poles,
  south,
  yard,
  yellow,
} from './plans/cityRoad'

// Road, kerbs and furniture of City Road. The sources are in plans/cityRoad.ts.
type Sides = Record<-1 | 1, ReturnType<typeof kerbOf>>
const sides = Object.fromEntries(
  [south, north].map((id): [string, Sides] => [id, { [-1]: kerbOf(kerbs[id][-1], mouths[id][-1], []), 1: kerbOf(kerbs[id][1], mouths[id][1], []) }])
)
const black = 'enamel:#1d1f20',
  tarmac = 'asphalt:#c6c1b7',
  walk = 'asphalt:#aeaaa2'

/** Close black boards between posts. */
function blackBoards(k: Kit, line: Vec2[], high: number) {
  along(k, line, 1.6, (size, _, last) => {
    k.box(0, high / 2, 0, size, high - 0.1, 0.03, black)
    const n = Math.round(size / 0.15)
    for (let i = 0; i < n; i++) for (const s of [-1, 1]) k.box(((i + 0.5) / n - 0.5) * size, high / 2, s * 0.021, 0.13, high - 0.12, 0.012, black)
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, high / 2, 0, 0.11, high + 0.12, 0.11, black)
  })
}
/** A point on a front, for the end of a wire. */
const eaves = (way: string, s: number, r: number, y: number): [number, number, number] => {
  const [x, z] = on[way](s, r).at
  return [x, y, z]
}

export default {
  ribbon(k, f, index, section) {
    if (f.id === closed) return
    kerbside(k, f, index, section, -1, sides[f.id][-1])
    kerbside(k, f, index, section, 1, sides[f.id][1])
    streetParking(k, f.id, index)
  },
  *paint(k) {
    for (const id of [south, north]) {
      kerbMarks(k, id, kerbs[id], yellow[id], bays[id], sides[id])
      yield
    }
    // The closed piece: bricks between rows of setts, and the pavements on both sides.
    for (const ring of closure.tarmac) pave(k, ring, -0.009, tarmac)
    pave(k, closure.brick, -0.007, 'herringbone:#b98d78')
    for (const ring of closure.setts) pave(k, ring, -0.002, 'setts:#a9a297')
    for (const ring of closure.pavement) pave(k, ring, 0.004, walk)
    for (const line of closure.kerbs) along(k, line, 2.2, (size) => k.box(0, -0.03, 0, size + 0.01, 0.09, 0.14, 'stone:#b2ada3'))
    yield
    for (const p of bollards)
      stand(k, p, 0, () => {
        k.cyl(0, 0.44, 0, 0.062, 0.07, 1, black, 10)
        k.cyl(0, 0.95, 0, 0.03, 0.062, 0.06, black, 10)
        k.cyl(0, 0.78, 0, 0.066, 0.066, 0.05, '#d9d7ce', 10)
      })
    yield
    pave(k, bed, 0.03, 'soil:#5f4f40')
    along(k, [bed[0], bed[3], bed[2], bed[1]], 1.2, (size) => k.box(0, 0.03, 0, size + 0.04, 0.16, 0.11, 'brick:#a77762'))
    for (const b of boards) blackBoards(k, b, 2)
    for (const b of leaves) blackBoards(k, b, 1.95)
    cast(k, ...nameplate.at, nameplate.yaw, nameplate.text, nameplate.wide)
    yield
    yield* paintYard(k, yard)
    for (const { at, yaw } of lamps) column(k, at, yaw, 6.4)
    for (const { at, yaw } of plates) plate(k, at, yaw, true)
    yield
    wirePole(k, poles[0], [
      eaves(closed, 4, 3.6, 5.6),
      eaves(closed, 9, 3.45, 5.6),
      eaves(north, 5, -5.98, 5.8),
      eaves(north, 5.2, 3.5, 5.6),
      eaves(closed, 3, -5.7, 5.9),
      [poles[1][0], 8.1, poles[1][1]],
    ])
    yield
    wirePole(k, poles[1], [eaves(north, 41, -4.2, 5.9), eaves(north, 51, -4.3, 5.9), eaves(north, 61, -4.1, 5.9), eaves(north, 33, 5.5, 6.2)])
    yield
    wirePole(k, poles[2], [
      eaves(south, 14, -4.6, 6),
      eaves(south, 20, -4.76, 6),
      eaves(south, 26, -4.93, 6),
      eaves(south, 32, -5.1, 6),
      eaves(south, 13, 3.72, 5),
      eaves(south, 29, 3.54, 5),
    ])
    terrain(k, () => {
      // Notice on the boards beside the gate. Its words cannot be read in the photograph.
      const [a, b] = boards[1]
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, Math.atan2(-(b[1] - a[1]), b[0] - a[0]), () => k.box(0, 1.55, -0.035, 0.42, 0.3, 0.012, '#e6e5de'))
    })
  },
} satisfies Place
