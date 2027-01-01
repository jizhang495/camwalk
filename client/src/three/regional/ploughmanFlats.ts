import type { Feature } from '../../geo'
import { panel } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { galleryWidth, reach } from './places/plans/ploughmansWay'
import { light, lobby, loggia, metal, store, wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const high = 11.884
const slab = 2.906
const buff = coat('gault:#d7b98c:#e1c99f:0.501')
const warm = coat('brick:#bd926a:#d5bd99:0.431')
const belt = 'castConcrete:#e4d0a5'

export function stack(x: number, w: number, balcony = false, low = 0.123) {
  const holes: Hole[] = []
  for (let j = 0; j < 4; j++) {
    const base = j ? j * slab + 0.081 : low
    const o = opening(x, w, base, base + 2.116)
    holes.push(balcony ? { ...o, kind: 'recess', deep: 1.537 } : o)
  }
  return holes
}

export function elevation(k: Kit, w: number, holes: Hole[], seed: number) {
  wall(k, w, high, buff, holes, seed)
  for (const [i, o] of holes.entries()) {
    if (o.kind === 'recess') {
      if (o.low < 0.2) {
        // The garden opens directly onto the lower patio bays.
        panel(k, o.x, o.low + 1.058, -o.deep, o.w, 2.116, 'stock:#9d805e', 0.829, 0.613)
        light(k, { ...o, w: o.w - 0.233, deep: o.deep - 0.038 }, seed + i, true)
        k.box(o.x, o.low - 0.023, -o.deep / 2, o.w, 0.066, o.deep + 0.043, belt)
      } else loggia(k, o, seed + i)
      if (seed === 3 && i === 6) {
        k.box(o.x + 0.421, o.low + 0.943, 0.024, 0.489, 0.203, 0.162, 'matte:#7e5f41')
        k.box(o.x + 0.411, o.low + 1.079, 0.022, 0.521, 0.128, 0.187, 'matte:#658243')
      }
    }
    if (o.kind === 'door') store(k, o)
  }
  for (let j = 0; j < 4; j++) k.box(w / 2, slab * j + 2.547, -0.053, w + 0.031, 0.104, 0.182, belt)
}

export function stair(k: Kit, w: number, seed: number) {
  const door = { ...opening(w / 2, 1.979, 0.119, 2.297, 'recess'), deep: 1.891 }
  const upper = stack(w / 2, 0.715).slice(1)
  wall(k, w, high, warm, [door, ...upper], seed)
  lobby(k, door)
  pipe(k, w - 0.158, high)
  k.box(w / 2, 2.411, 0.397, 2.304, 0.16, 0.902, metal)
  k.cyl(0.166, 1.826, 0.069, 0.103, 0.084, 0.12, 'light:#f5ead4', 10, Math.PI / 2)
  k.box(w / 2, high - 0.474, -0.053, w + 0.018, 0.113, 0.161, metal)
}

// The first three bays stand forward of the stair wall. A near-level
// roof return distinguishes the shift in plan from a jump in height.
// At the fourth bay the upper balconies shelter a service cupboard.
function square(k: Kit, w: number) {
  const turn = galleryWidth
  const gallery = [1.598, 4.181, 6.764].flatMap((x) => stack(x, 2.341, true))
  k.at(0, 0, reach, 0, () => elevation(k, turn, gallery, 3))
  k.at(0, 0, 0, -Math.PI / 2, () => wall(k, reach, high, buff, [], 2))
  k.at(turn, 0, reach, Math.PI / 2, () => wall(k, reach, high, buff, [], 2))
  k.box(turn / 2, high - 0.121, reach / 2, turn, 0.132, reach, 'metal:#82796d')
  k.at(turn, 0, 0, 0, () => {
    const width = 16.131 - turn
    const holes = stack(1.803, 3.101, true).slice(1)
    const cupboard = opening(1.837, 1.934, 0.068, 2.209, 'door')
    elevation(k, width, [...holes, cupboard, ...stack(5.651, 1.457)], 8)
  })
  k.at(16.131, 0, 0, 0, () => stair(k, 2.611, 1))
  k.at(18.742, 0, 0, 0, () => {
    const width = w - 18.742
    elevation(k, width, [...stack(1.974, 1.427), ...stack(width - 1.862, 2.837, true)], 14)
  })
}

function avenue(k: Kit, w: number) {
  const first = 9.347
  elevation(k, first, [...stack(1.941, 3.013, true), ...stack(6.712, 1.517)], 8)
  k.at(first, 0, 0, 0, () => stair(k, 2.78, 9))
  k.at(first + 2.78, 0, 0, 0, () => {
    const width = w - first - 2.78
    const holes = [...stack(1.641, 1.548), ...stack(4.561, 1.521), ...stack(width - 3.055, 2.534, true)]
    elevation(k, width, holes, 6)
  })
}

// Across the garden, the narrow centre piers alternate with wide
// returns. The long glazed entrance is on the path to the east.
function terrace(k: Kit, w: number) {
  const sections = [0, 7.433, 16.201, w]
  for (let i = 0; i < 3; i++) {
    const a = sections[i],
      width = sections[i + 1] - a
    const pitch = (width - 1.041) / 2
    k.at(a, 0, 0, 0, () => {
      elevation(
        k,
        width,
        [...stack(0.415 + pitch / 2, pitch, true), ...stack(width - 0.415 - pitch / 2, pitch, true)],
        i * 4 + 2
      )
      if (i) k.box(0.016, high / 2, -0.04, 0.213, high, 0.161, warm.tint)
    })
  }
}

function service(k: Kit, w: number, staircase: boolean, seed: number) {
  const holes: Hole[] = []
  const width = staircase ? (w - 2.913) / 2 : w
  const count = Math.max(1, Math.floor(width / 3.211))
  for (let i = 0; i < count; i++)
    for (let j = 0; j < 4; j++) {
      const x = (width * (i + 0.5)) / count
      holes.push(opening(x, i % 3 === 1 ? 0.735 : 1.371, j * slab + 0.892, j * slab + 2.172))
    }
  wall(k, width, high, buff, holes, seed)
  if (!staircase && w > 10) pipe(k, 0.176, high)
  if (staircase) {
    k.at(width, 0, 0, 0, () => stair(k, 2.913, seed))
    k.at(width + 2.913, 0, 0, 0, () => wall(k, width, high, buff, holes, seed + 5))
  }
}

export function ploughmanFlats(k: Kit, { points: p, id }: Feature) {
  const corner = id === 'w694358302'
  flatRoof(k, p, high - 0.045, 'metal:#82796d')
  for (const [j, a] of p.entries())
    edge(k, a, p[(j + 1) % p.length], (w) => {
      if (corner && j === 0) square(k, w)
      else if (corner && j === 5) avenue(k, w)
      else if (!corner && j === 3) terrace(k, w)
      else service(k, w, !corner && j === 1, j + 3)
    })
}
