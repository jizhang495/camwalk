import type { Feature } from '../../geo'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import type { Hole } from './homeFronts'
import { ospreyHouse } from './ospreyHouses'
import { commonHall, lower, tiers } from './ospreySouth'
import { ospreyCorner } from './places/plans/shepherdGreen'
import { elevation, stack, stair } from './ploughmanFlats'
import { wall } from './railwayLights'
import { opening, pipe } from './renardLights'

const pale = coat('gault:#d7b98c:#e1c99f:0.501')
const sand = coat('gault:#d2ac7c:#ddc39f:0.578')
const stone = 'castConcrete:#e4d0a5'
const high = 11.884

export function shepherdHouse(k: Kit, f: Feature, n: number, face: number, left: boolean) {
  ospreyHouse(k, f, n, left, face)
  // At either end of the pair the same doorway and tall glass
  // belong to a detached house. Close its second exposed flank.
  if (n !== 240 && n !== 246) return
  const i = (face + (left ? 1 : 3)) % 4
  edge(k, f.points[i], f.points[(i + 1) % 4], (w) => {
    const lights =
      n === 246 ? [1, 2].map((j) => opening(w * 0.716, 0.662, 2.724 * j + 1.106, 2.724 * j + 2.246)) : []
    wall(k, w, 8.741, sand, lights, n)
    for (const y of [2.561, 8.026]) k.box(w / 2, y, -0.039, w + 0.026, 0.096, 0.153, stone)
    pipe(k, w * (left ? 0.93 : 0.07), 8.741)
  })
}

function service(k: Kit, w: number, floors: number, seed: number) {
  const n = Math.floor(w / 3.115)
  const holes: Hole[] = []
  for (let i = 0; i < n; i++)
    for (let j = 0; j < floors; j++) {
      const y = j * 2.906
      holes.push(opening((w * (i + 0.5)) / n, i % 2 ? 0.708 : 1.34, y + 0.982, y + 2.21))
    }
  wall(k, w, floors === 4 ? high : 9.116, pale, holes, seed)
  if (w > 8) pipe(k, 0.223, floors === 4 ? high : 9.116)
}

export function greenWing(k: Kit, { points: p, id }: Feature) {
  const door = id === 'w1255736754'
  flatRoof(k, p, 9.071, 'metal:#83796d')
  for (const [i, a] of p.entries())
    edge(k, a, p[(i + 1) % 4], (w) => {
      if (i === 2) {
        if (door) {
          lower(k, 2.546, tiers(1.371, 1.188), 11)
          k.at(2.546, 0, 0, 0, () => {
            commonHall(k, 2.804)
            k.box(1.402, 8.799, -0.114, 2.805, 0.603, 0.178, 'metal:#766d68')
            k.box(1.402, 9.121, -0.064, 2.841, 0.077, 0.163, 'metal:#303539')
          })
          k.at(5.35, 0, 0, 0, () => lower(k, w - 5.35, tiers(1.183, 0.759), 6))
        } else
          lower(k, w, [...tiers(2.054, 2.637, true), ...tiers(5.86, 1.417), ...tiers(9.972, 2.838, true)], 12)
      } else if (i === 0) service(k, door ? 4.598 : w, 3, 2)
      else if (!door && i === 3) service(k, w, 3, 9)
    })
}

function apartmentFront(k: Kit, w: number) {
  const a = 8.95,
    b = 11.572
  const door = opening(1.819, 1.972, 0.087, 2.271, 'door')
  const open = stack(1.819, 2.554, true).slice(1)
  elevation(k, a, [...open, door, ...stack(4.921, 1.455), ...stack(7.599, 0.783)], 10)
  k.at(a, 0, 0, 0, () => stair(k, b - a, 13))
  k.at(b, 0, 0, 0, () => elevation(k, w - b, [...stack(1.442, 0.786), ...stack(4.827, 1.54)], 16))
}

// The green end projects past the long street wall. At the back,
// only the top floor is visible over the adjoining lower block.
export function cornerFlats(k: Kit) {
  const [avenue, end] = ospreyCorner
  for (const p of ospreyCorner) flatRoof(k, p, high - 0.045, 'metal:#867d71')
  edge(k, avenue[0], avenue[1], (w) => apartmentFront(k, w))
  edge(k, end[3], avenue[2], (w) => wall(k, w, high, pale, [], 8, 8.851))
  edge(k, avenue[2], avenue[3], (w) => service(k, w, 4, 7))
  edge(k, avenue[3], avenue[0], (w) => elevation(k, w, stack(w * 0.64, 0.653), 2))
  edge(k, end[0], end[1], (w) =>
    elevation(
      k,
      w,
      [0.783, 2.799, 4.893, 6.887].flatMap((x) => stack(x, 0.824)),
      1
    )
  )
  edge(k, end[1], end[2], (w) =>
    elevation(
      k,
      w,
      [1.29, 3.54, 5.788].flatMap((x) => stack(x, 2.019, true)),
      15
    )
  )
  edge(k, end[2], end[3], (w) => wall(k, w, high, pale, [], 8, 8.851))
  edge(k, avenue[1], end[0], (w) => wall(k, w, high, pale, [], 8))
}
