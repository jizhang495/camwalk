import type { Vec2 } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import {
  central,
  corner,
  endRow,
  piers,
  pierWidth,
  screen,
  solar,
  towerDepth,
  towerWidth,
  towers,
} from './ospreySchoolPlots'
import { ploughWall } from './ploughmanHouses'
import { ploughRoof } from './ploughmanRoofs'
import { light, lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'

const buff = 'gault:#cdad81:#e2d0b6:0.476'
const buffWall = coat(buff)
const warm = coat('gault:#ca9b70:#d7b996:0.46')
const parapet = 12.345
const eaves = 10.028
const ridge = 12.922
const lintel = 'castConcrete:#c5aa81'

// Piers run from the foot of each balcony to the flat coping.
// The middle mullion starts above the service doors. The balcony
// floors step out of the brick face rather than covering its windows.
// https://www.rightmove.co.uk/house-prices/details/73b8fa65-df8b-4582-8dde-ace50f6996a7
function tower(k: Kit, x: number, step: number, seed: number) {
  const outer = 3 * step + 0.063
  k.at(x, 0, 0, 0, () => {
    for (const u of piers) {
      k.box(u, (outer - 0.263) / 2, towerDepth / 2, pierWidth, outer + 0.263, towerDepth, buff)
    }
    k.box(0, (outer + step) / 2, towerDepth - 0.111, 0.204, outer - step, 0.219, buff)
    for (let j = 1; j <= 3; j++) {
      const y = j * step
      k.box(0, y - 0.108, towerDepth / 2, towerWidth - 2 * pierWidth, 0.247, towerDepth - 0.004, lintel)
      if (j === 3) continue
      k.at(0, y + 0.02, towerDepth - 0.243, 0, () => rail(k, towerWidth - 2 * pierWidth, 0, metal))
      if (seed + j === 5) {
        k.box(-0.591, y + 0.915, 0.507, 0.576, 0.146, 0.145, 'matte:#93563d')
        for (let i = 0; i < 3; i++) k.ball(-0.805 + i * 0.216, y + 1.061, 0.489, 0.134, 0.112, 0.105, '#567442')
      }
    }
    k.box(0, outer, 0.368, towerWidth + 0.083, 0.068, 0.868, 'metal:#8a8980')
  })
}

// Four separate screens around the corner, then four along the
// next block. The two short faces have deeper top-floor balconies.
function screened(k: Kit, w: number, index: number) {
  const centres = towers[index][2]
  const middle = centres === central
  const high = centres !== endRow
  const step = high ? 2.934 : 3.051
  const open: Hole[] = []
  const entrance = middle ? opening(6.62, 1.522, 0.091, 2.424, 'door') : undefined
  const service =
    index === 0
      ? opening(3.395, 1.017, 0.105, 2.276, 'door')
      : middle
        ? opening(1.262, 1.57, 0.105, 2.276, 'door')
        : !high
          ? opening(5.079, 1.796, 0.105, 2.307, 'door')
          : undefined
  if (entrance) {
    entrance.deep = 1.972
    open.push(entrance)
  }
  if (service) open.push(service)
  const balconies: Hole[] = []
  const upper: Hole[] = []
  for (const [i, x] of centres.entries()) {
    const first = index === 0 || (!high && !i) ? 1 : 0
    for (let j = first; j < 3; j++) {
      const d = opening(x, 1.884, j * step + 0.112, j * step + 2.513, 'recess')
      d.deep = 0.369
      open.push(d)
      light(k, d, 5 + index * 2 + i + j, true)
    }
    if (!high) continue
    const a = opening(x, 1.764, 3 * step + 0.139, 3 * step + 2.422, 'recess')
    a.deep = middle ? 0.213 : 1.129
    open.push(a)
    if (middle) upper.push(a)
    else balconies.push(a)
  }
  const slender = middle ? [1.293, 6.59, 12.071] : high ? [] : [5.2, 15.222]
  for (const [i, x] of slender.entries()) {
    for (let j = i === 0 || (middle && i === 1) ? 1 : 0; j < 3; j++) {
      open.push(opening(x, 0.883, j * step + 0.253, j * step + 2.516))
    }
    if (high) open.push(opening(x, 0.815, 3 * step + 0.967, 3 * step + 2.352))
  }
  wall(k, w, high ? parapet : eaves, buffWall, open, 41 + index)
  for (const [j, x] of centres.entries()) tower(k, x, step, index + j)
  if (service) store(k, service)
  if (entrance) lobby(k, entrance)
  for (const a of balconies) loggia(k, a, index + 2, false, index === 0)
  for (const a of upper) {
    light(k, a, 21 + index, true)
    k.at(a.x, a.low, 0.071, 0, () => rail(k, a.w + 0.047, 0, metal))
  }
  if (!high) for (const x of [6.067, 14.123]) pipe(k, x, eaves)
}

function returnWall(k: Kit, a: Vec2, b: Vec2, cols: number, depth: number) {
  edge(k, a, b, (w) => {
    const holes: Hole[] = []
    for (let i = 0; i < cols; i++) {
      const x = ((i + 0.5) * w) / cols
      for (let j = 0; j < 4; j++) {
        const y = j * 2.934
        holes.push(opening(x, depth, y + (j ? 0.637 : 0.954), y + 2.46))
      }
    }
    wall(k, w, parapet, buffWall, holes, cols)
  })
}

// Raised parapet and dark coping on the angled block at Nos. 91–103.
// https://www.rightmove.co.uk/house-prices/details/c33174f9-177f-4a0c-915d-b774d7d197dd
export function bend(k: Kit) {
  flatRoof(k, corner, parapet - 0.168, 'metal:#8d8b83')
  for (const i of [0, 1, 2]) edge(k, corner[i + 4], corner[i + 5], (w) => screened(k, w, i))
  const [a, b, c, d, e, , , h] = corner
  returnWall(k, d, e, 2, 0.693)
  returnWall(k, h, a, 2, 0.714)
  returnWall(k, a, b, 0, 0)
  returnWall(k, b, c, 5, 1.172)
  returnWall(k, c, d, 1, 0.892)
  for (const [i, q] of corner.entries()) {
    edge(k, q, corner[(i + 1) % corner.length], (w) => {
      k.box(w / 2, parapet - 0.09, -0.136, w, 0.205, 0.264, 'metal:#69696c')
    })
  }
}

// The block against Dove Drive has recessed loggias at its ends,
// two slender slit windows and six visible casements on the gable.
// https://www.rightmove.co.uk/house-prices/details/d5607e2e-0c8c-45ac-8d9d-36c7646b7f89
function collectors(k: Kit, w: number) {
  const service = opening(2.29, 1.697, 0.137, 2.417, 'door')
  const open = [service]
  const balconies: Hole[] = []
  for (const i of [0, 1, 2]) {
    const y = 3.051 * i
    for (const x of [5.561, 15.416]) open.push(opening(x, 0.699, y + 0.196, y + 2.555))
    for (const x of [8.921, 12.645]) open.push(opening(x, 1.345, y + 0.498, y + 2.546))
    for (const x of i ? [2.29, 19.093] : [19.093]) {
      const o = opening(x, 2.973, y + 0.122, y + 2.524, 'recess')
      o.deep = 1.257
      open.push(o)
      balconies.push(o)
    }
  }
  wall(k, w, eaves, warm, open, 43)
  for (const [j, o] of balconies.entries()) loggia(k, o, j + 15, false, j === 3)
  store(k, service)
  pipe(k, 0.161, eaves)
}

export function pitchedFlats(k: Kit, panels: boolean) {
  const plan = panels ? solar : screen
  const brick = panels ? warm : buffWall
  const [a, b, c, d] = plan
  ploughRoof(k, plan, eaves, ridge, false, panels ? 4 : 0)
  edge(k, a, b, (w) => (panels ? collectors(k, w) : screened(k, w, 3)))
  edge(k, b, c, (w) => {
    const holes: Hole[] = []
    if (panels)
      for (const x of [0.305, 0.693])
        for (let j = 0; j < 3; j++) {
          const y = j * 3.051
          holes.push(opening(w * x, 1.336, y + 0.387, y + 2.516))
        }
    ploughWall(k, w, eaves, brick, holes, 23, ridge)
  })
  edge(k, d, a, (w) => ploughWall(k, w, eaves, brick, [], 2, ridge))
  edge(k, c, d, (w) => {
    const hall = opening(w * 0.49, 1.718, 0.06, 2.463, 'door')
    hall.deep = 1.769
    const holes = [hall]
    for (const t of [0.092, 0.251, 0.382, 0.614, 0.775, 0.906]) {
      for (let j = 0; j < 3; j++) {
        const y = j * 3.051
        holes.push(opening(w * t, 1.129, y + 0.844, y + 2.467))
      }
    }
    wall(k, w, eaves, brick, holes, 13)
    lobby(k, hall)
    pipe(k, 0.164, eaves)
    pipe(k, w - 0.161, eaves)
  })
}
