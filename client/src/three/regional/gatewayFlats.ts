import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { commonHall, lower } from './ospreySouth'
import {
  arm,
  back,
  depth,
  front,
  high,
  landing,
  low,
  pier,
  recess,
  sideDepth,
  stair,
  step,
  wide,
  wings,
} from './places/plans/ospreyGateway'
import { elevation, stack } from './ploughmanFlats'
import { loggia, metal, store, wall } from './railwayLights'
import { opening, pipe, rail } from './renardLights'

const buff = coat('gault:#d9bd97:#e7dac2:0.474')
const stone = 'castConcrete:#ecd8af'
const far = wide - pier - stair

function bands(k: Kit, w: number, n = 4) {
  for (let i = 0; i < n; i++) k.box(w / 2, i * 2.906 + 2.547, -0.048, w + 0.024, 0.105, 0.184, stone)
}

// Tall divided casements beside a narrow opening through the
// side of the first balcony. This end is visible from both directions.
// https://www.geograph.org.uk/photo/7689436
// https://www.rightmove.co.uk/properties/96625137
function outside(k: Kit, east: boolean) {
  const x = (s: number) => (east ? pier - s : s)
  const slots = stack(x(1.362), 0.812, true).map((o) => ({ ...o, deep: 0.411 }))
  const holes = [...slots, ...stack(x(3.431), 1.426), ...stack(x(6.775), 1.388), ...stack(x(10.232), 1.446)]
  wall(k, pier, high, buff, holes, east ? 5 : 8)
  for (const o of slots) k.at(o.x, o.low, -0.061, 0, () => rail(k, o.w, 0, metal))
  bands(k, pier)
  pipe(k, x(8.496), high)
  for (let level = 1; level < 4; level++) {
    const h = level * 2.906 + 2.335
    for (const t of [7.339, 8.186, 9.188, 10.832]) panel(k, x(t), h, 0.017, 0.109, 0.067, metal)
  }
}
// The concrete bands wrap around the flank to a black downpipe.
// The door stays set back behind the corner light, with a glimpse
// of the entrance lobby through the glass.
function doorway(k: Kit, x: number) {
  k.at(x, 0, 0, Math.PI / 2, () => {
    wall(k, recess, high, buff, [], 1)
    bands(k, recess)
    pipe(k, recess - 0.16, high - 0.191)
    k.cyl(0.981, 1.852, 0.077, 0.168, 0.168, 0.154, metal, 12, Math.PI / 2)
    k.cyl(0.981, 1.852, 0.158, 0.132, 0.132, 0.031, 'light:#e6dece', 12, Math.PI / 2)
  })
  k.at(x, 0, -recess, 0, () => commonHall(k, stair, true))
  k.box(
    x + stair / 2,
    (high + landing) / 2 - 0.036,
    -sideDepth - 0.071,
    stair,
    high - landing + 0.071,
    0.149,
    stone
  )
  for (const s of [x - 0.071, x + stair + 0.071]) {
    k.box(
      s,
      (high + landing) / 2 - 0.036,
      -(sideDepth + recess) / 2,
      0.146,
      high - landing + 0.071,
      sideDepth - recess,
      stone
    )
  }
  k.at(x + stair, 0, -recess, -Math.PI / 2, () => wall(k, recess, high, buff, [], 1))
}

// Three bays on either side of the downpipe, two dark metal
// cupboard doors under the first and last of the upper balconies.
function balconies(k: Kit, w: number, east: boolean) {
  const x = (s: number) => (east ? w - s : s)
  const pitch = (w - 0.226) / 3
  const slots = [0, 1, 2].flatMap((i) =>
    stack(x(0.144 + (i + 0.5) * pitch), pitch - 0.462, true).slice(i === 0 ? 1 : 0)
  )
  const gate = opening(x(0.144 + 0.5 * pitch), 1.653, 0.103, 2.062, 'door')
  elevation(k, w, [...slots, gate], east ? 17 : 11)
}

// The opening in the first pier stops at the corner. Behind the
// pier the slab continues to a pair of doors set back in the shade.
function side(k: Kit, east: boolean) {
  const x = (s: number) => (east ? s : sideDepth - s)
  const bays = [0, 1, 2].flatMap((i) =>
    stack(x(1.629 + i * 2.777), 2.436, true).map((o) => (i ? o : { ...o, deep: 0.411 }))
  )
  wall(k, sideDepth, high, buff, bays, 7)
  bands(k, sideDepth)
  for (const [i, o] of bays.entries()) {
    if (i >= 4) loggia(k, o, i + 2, true)
    else {
      const sign = east ? 1 : -1
      const deep = 1.837
      const y = (o.top + o.low) / 2
      loggia(k, { ...o, deep }, i + 5, true)
      k.box(o.x + sign * (o.w / 2 + 0.047), y, -deep / 2, 0.094, o.top - o.low, deep, 'stock:#a48d74')
      k.box(o.x - sign * (o.w / 2 + 0.046), y, -0.678, 0.092, o.top - o.low, 0.539, 'stock:#a48d74')
      k.box(o.x, o.top + 0.04, -deep / 2, o.w, 0.093, deep, stone)
    }
  }
}

export function gatewayFront(k: Kit) {
  for (const [quad, h] of wings) flatRoof(k, quad, h - 0.042, 'metal:#887d71')
  edge(k, front[0], front[1], () => {
    outside(k, false)
    doorway(k, pier)
    const span = wide / 2 - pier - stair
    k.at(pier + stair, 0, 0, 0, () => balconies(k, span, false))
    pipe(k, wide / 2, high)
    k.at(wide / 2, 0, 0, 0, () => balconies(k, span, true))
    doorway(k, far)
    k.at(wide - pier, 0, 0, 0, () => outside(k, true))
  })
}

function terrace(k: Kit, east: boolean) {
  const x = (s: number) => (east ? s : back - s)
  const holes = [...stack(x(1.96), 2.336, true).slice(1, 3), ...stack(x(4.703), 2.517, true).slice(1, 3)]
  lower(k, back, [...holes, ...[1.96, 4.703].map((t) => opening(x(t), 1.943, 0.158, 2.189))], east ? 9 : 1)
}

export function gatewayEnds(k: Kit) {
  edge(k, front[0], front[1], () => {
    k.at(wide, 0, 0, Math.PI / 2, () => side(k, true))
    k.at(0, 0, -sideDepth, -Math.PI / 2, () => side(k, false))
    // Three-storey return seen beyond the eastern stack. The
    // small projection gives the end balcony a second outlook.
    k.at(wide, 0, -sideDepth, Math.PI / 2, () => wall(k, depth - sideDepth, low, buff, [], 1))
    k.at(0, 0, -depth, -Math.PI / 2, () => wall(k, depth - sideDepth, low, buff, [], 1))
    k.at(wide, 0, -depth, 0, () => wall(k, step, low, buff, [], 7))
    k.at(wide + step, 0, -depth, Math.PI / 2, () => terrace(k, true))
    k.at(0, 0, -depth - back, -Math.PI / 2, () => terrace(k, false))
    for (const x of [arm, wide])
      k.at(x, 0, -sideDepth, Math.PI, () => wall(k, arm, high, buff, [], 4, low - 0.097))
    k.at(arm, 0, -depth, -Math.PI / 2, () => wall(k, depth - sideDepth, high, buff, [], 4, low - 0.097))
    k.at(wide - arm, 0, -sideDepth, Math.PI / 2, () =>
      wall(k, depth - sideDepth, high, buff, [], 4, low - 0.097)
    )
  })
}

// The rear court is out of view. Continue the shorter wings with
// smaller lights and service doors, and retain the taller centre.
function rear(k: Kit, w: number, seed: number, door = false) {
  const n = Math.max(2, Math.floor(w / 3.631)),
    tall = w > 10
  const holes: Hole[] = []
  for (let i = 0; i < n; i++) {
    const x = ((i + 0.5) * w) / n
    for (let j = 0; j < (tall ? 4 : 3); j++) {
      const a = j * 2.906
      const service = door && i === 0 && j === 0
      holes.push(
        service
          ? opening(x, 1.073, 0.122, 2.173, 'door')
          : opening(x, i % 2 ? 0.817 : 1.155, a + 0.886, a + 2.182)
      )
    }
  }
  const h = tall ? high : low
  wall(k, w, h, buff, holes, seed)
  for (const o of holes) if (o.kind === 'door') store(k, o)
  pipe(k, w - 0.166, h)
}
export function gatewayCourt(k: Kit) {
  const length = depth + back
  edge(k, front[0], front[1], () => {
    k.at(wide + step, 0, -length, Math.PI, () => rear(k, arm + step, 18))
    k.at(wide - arm, 0, -length, -Math.PI / 2, () => rear(k, back, 16, true))
    k.at(wide - arm, 0, -depth, Math.PI, () => rear(k, wide - 2 * arm, 7))
    k.at(arm, 0, -depth, Math.PI / 2, () => rear(k, back, 2, true))
    k.at(arm, 0, -length, Math.PI, () => rear(k, arm, 1))
  })
}
