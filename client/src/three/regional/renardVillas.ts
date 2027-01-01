import type { Feature } from '../../geo'
import { panel, sheet } from '../blocks/botolphMasonry'
import { edge } from '../blocks/kestrelRiseFlats'
import { flatRoof } from '../blocks/sidneyCourts'
import type { Kit } from '../kit'
import { coat, type Coat } from './homeFinish'
import type { Villa } from './places/plans/renardRiverside'
import { elevation, iron, opening, oriel, pale, pipe, rail } from './renardLights'
import { stair } from './renardStairs'

const walls = [
  'brick:#bc7859:#d5ad94:0.46',
  'brick:#b87350:#dcaf91:0.57',
  'gault:#d2a275:#d7b699:0.53',
  'gault:#d5a878:#e2c198:0.43',
  'gault:#d7af83:#dfc393:0.48',
].map(coat)
const garden = 9.118
const steel = 'metal:#b4b5a9'

function bay(x: number, w: number, floor: number) {
  const y = 0.155 + floor * 2.856
  return opening(x, w, y + (floor === 0 && w < 1.3 ? 0.857 : 0.048), y + 2.224)
}

// The gap between the columns and the upper lights is only half a
// brick. The dark slots form the ventilated ground floor screen.
function vents(k: Kit, x: number, w: number) {
  for (let row = 0; row < 11; row++) {
    const n = row % 2 ? 4 : 5
    for (let j = 0; j < n; j++)
      panel(k, x + (j - (n - 1) / 2) * w * 0.21, 0.609 + row * 0.148, 0.015, w * 0.09, 0.094, '#43382c')
  }
}

function front(k: Kit, w: number, high: number, brick: Coat, seed: number) {
  const end = w * 0.602
  const glass = w * 0.209
  const head = 8.397
  const tower = opening(end - glass / 2, glass, 0.062, head, 'recess')
  const left = [tower]
  const right: typeof left = []
  for (let i = 0; i < 4; i++) {
    const x = w * (0.061 + 0.0825 * i)
    const u = w * (0.064 + 0.0862 * i)
    for (let floor = 0; floor < 4; floor++) {
      left.push(bay(x, 0.914, floor))
      if (floor > 0) right.push(bay(u, 0.939, floor))
    }
    panel(k, x, 11.432, 0.013, 1.413, 0.022, '#694f3c')
    for (const s of [-1, 1]) panel(k, x + s * 0.703, 10.165, 0.013, 0.019, 2.53, '#74523f')
  }
  elevation(k, end, high, -0.469, brick, left, seed)
  k.at(tower.x, 0, 0, 0, () => stair(k, glass, head))
  k.at(end, 0, 0.316, 0, () => {
    const span = w - end
    elevation(k, span, high, -0.452, brick, right, seed + 9)
    for (let i = 0; i < 4; i++) vents(k, w * (0.064 + 0.0862 * i), 1.089)
    oriel(k, w * (0.064 + 0.0862 * 3), 8.761, 1.46)
    k.box(span / 2, high - 0.034, -0.179, span, 0.068, 0.35, '#6d6760')
    for (const x of [0, span]) {
      sheet(
        k,
        [x, -0.452, -0.317],
        [x, -0.452, 0],
        [x, high, 0],
        [x, high, -0.317],
        brick.tint,
        brick.gain * 0.723
      )
    }
    k.box(0.802, 1.171, 0.024, 0.521, 0.792, 0.081, iron)
    panel(k, 0.801, 1.218, 0.067, 0.38, 0.351, '#959591')
    panel(k, 0.801, 1.218, 0.078, 0.281, 0.262, '#8a332c')
  })
}

function flank(k: Kit, w: number, v: Villa, right: boolean, brick: Coat, seed: number) {
  const at = (x: number) => (right ? x : w - x)
  const seat = at(v.side + (right ? 0.486 : 0))
  const holes = []
  for (let i = 0; i < 4; i++) {
    holes.push(bay(at(1.465), 0.89, i), bay(at(3.458), 0.431, i), bay(at(5.242), 0.468, i), bay(seat, 2.288, i))
  }
  elevation(k, w, v.high, -0.484, brick, holes, seed)
  pipe(k, at(0.531), v.high - 1.381)
  pipe(k, at(5.842), v.high - 1.464)
  for (const s of [-1, 1]) k.box(seat + s * 1.236, 11.227, 0.331, 0.071, 0.086, 0.834, iron)
  for (let j = 0; j < 6; j++) k.box(seat, 11.284, 0.086 + j * 0.125, 2.571, 0.045, 0.058, iron)
}

function returnWing(k: Kit, w: number, brick: Coat, seed: number, back: boolean) {
  const holes = []
  const bays = back
    ? [
        [1.082, 0.685],
        [3.082, 2.185],
        [5.377, 0.81],
        [w - 5.377, 0.81],
        [w - 3.082, 2.185],
        [w - 1.082, 0.685],
      ]
    : [
        [w * 0.143, 0.932],
        [w * 0.322, 0.464],
        [w * 0.495, 0.927],
        [w * 0.681, 0.443],
        [w * 0.855, 0.903],
      ]
  for (let i = 0; i < 3; i++) for (const [x, wide] of bays) holes.push(bay(x, wide, i))
  elevation(k, w, garden, -0.853, brick, holes, seed)
  pipe(k, 0.515, garden - 0.42)
}

function balcony(k: Kit, v: Villa, seed: number) {
  for (const [j, { centre, angle, levels }] of v.balconies.entries()) {
    k.at(centre[0], 0, centre[1], angle, () => {
      const top = 0.164 + levels * 2.856
      const toe = -0.714
      for (const x of [-1.816, 1.816]) {
        k.box(x, (top + toe) / 2, 1.906, 0.218, top - toe, 0.218, steel)
        k.box(x, (top + toe) / 2, 0.148, 0.181, top - toe, 0.188, steel)
      }
      for (let level = 1; level <= levels; level++) {
        const floor = 0.164 + level * 2.856
        k.box(0, floor - 0.208, 0.999, 3.841, 0.416, 2.014, steel)
        k.box(0, floor - 0.051, 1.016, 3.858, 0.051, 2.003, 'metal:#858579')
        k.at(0, floor, 1.966, 0, () => rail(k, 3.761, 0))
        for (const s of [-1, 1]) k.at(s * 1.871, floor, 1.004, (s * Math.PI) / 2, () => rail(k, 1.938, 0))
        if ((level + seed + j) % 4 === 0) {
          const x = (seed + j) % 2 ? 1.405 : -1.421
          k.cyl(x, floor + 0.193, 1.334, 0.219, 0.138, 0.401, '#87533c', 7)
          k.ball(x, floor + 0.528, 1.342, 0.311, 0.268, 0.302, '#697b41')
        }
      }
    })
  }
}

// Keep the T-shaped footprint. A low garden wing carries a bounded
// terrace. The top apartments face into it from the taller block.
export function apartments(k: Kit, { points: p }: Feature, v: Villa, i: number) {
  const brick = walls[i]
  const seed = i * 13
  flatRoof(k, p.slice(0, 6), v.high - 0.044, '#67625b')
  flatRoof(k, [p[0], p[5], p[6], p[7]], garden - 0.027, '#74695f')
  edge(k, p[2], p[3], (w) => front(k, w, v.high, brick, seed))
  for (const j of [1, 3]) edge(k, p[j], p[j + 1], (w) => flank(k, w, v, j === 3, brick, seed + j))
  for (const j of [0, 4]) edge(k, p[j], p[j + 1], (w) => elevation(k, w, v.high, -0.496, brick, [], seed))
  for (const j of [5, 6, 7]) edge(k, p[j], p[(j + 1) % 8], (w) => returnWing(k, w, brick, seed + j, j === 6))
  edge(k, p[5], p[0], (w) => {
    const openings = [w * 0.225, w * 0.775].map((x) => opening(x, 2.413, garden + 0.036, 11.419))
    elevation(k, w, v.high, garden - 0.082, brick, openings, seed)
    k.at(w / 2, garden, 6.291, 0, () => rail(k, w - 0.391, 0))
    for (const x of [0.241, w / 2, w - 0.241]) k.at(x, garden, 3.153, Math.PI / 2, () => rail(k, 6.245, 0))
  })
  balcony(k, v, seed)
}
