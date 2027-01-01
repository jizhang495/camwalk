import { rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { plate, reveal, type Pt } from '../bodleyMasonry'
import { boundarySpan } from '../boundarySpan'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { gardenWall, pave } from '../placeParts'
import { northPath, westPath, yaw } from '../trumpingtonChurchPlan'
import plan, { board, boardYaw, gatePiers, lamp, stones } from './plans/trumpingtonChurchyard'

// Grantchester Road, Geograph 7679981 and 8270657. The 2026 parish
// photographs also show the double case by the north porch, lamp and
// leaning stones on the open lawn. No seasonal crib or event posters.
const brick = coat('brick:#836859:#a69b85:0.62').tint
const stone = coat('portland:#aa9f89').tint
const chalk = coat('portland:#d1c6ae').tint
const moss = 'portland:#867c67'
const wood = 'weatheredOak:#72503b'
const iron = 'metal:#3d3d39'

function tablet(k: Kit, h: number, i: number) {
  const finish = [stone, moss, chalk, stone][i % 4]
  const u = 0.31
  const notch = i % 3 === 0 ? 0.114 : 0.036
  const outline: Pt[] = [
    [-u, -0.17],
    [u, -0.17],
    [u, h - 0.167],
    [u - 0.097, h - notch],
    [0.136, h - 0.066],
    [0, h],
    [-0.136, h - 0.066],
    [-u + 0.097, h - notch],
    [-u, h - 0.167],
  ]
  // Very few of the stones in the northern group still stand plumb.
  const skew = ((i % 5) - 2) * 0.073
  const line = outline.map(([x, y]): Pt => [x + y * skew, y])
  plate(k, line, [], 0.082, finish)
  plate(k, line, [], -0.082, finish)
  reveal(k, line, line, 0.082, 0.164, finish)
  if (i % 4 === 0) k.box(0, 0.046, 0, 0.743, 0.21, 0.298, moss)
}

function notices(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(s * 0.54, 0.82, 0, 0.09, 1.86, 0.103, wood)
    k.box(s * 0.342, 1.521, 0.086, 0.593, 0.66, 0.02, 'enamel:#36493b')
    k.box(s * 0.358, 1.51, 0.106, 0.389, 0.53, 0.018, '#e9e6db')
  }
  k.box(0, 1.511, 0, 1.409, 0.784, 0.17, wood)
  k.box(0, 1.926, 0, 1.52, 0.084, 0.281, wood)
  k.box(0, 1.101, 0, 1.46, 0.076, 0.226, wood)
}

export default {
  ribbon(k, f) {
    // Both mapped two-point spurs end at the old footprint. Meet the
    // existing loop farther south for the public door under the organ.
    const finish = 'asphalt:#96938b'
    if (f.id === 'w1228738780') {
      const [, a, , b] = westPath
      pave(k, boundarySpan(a, b, 1.82).points, -0.016, finish)
    } else {
      const [a, b, c] = northPath
      const [l, r] = boundarySpan(a, b, 1.72).points
      const [, , endR, endL] = boundarySpan(b, c, 1.72).points
      pave(k, [l, r, [b[0] + 0.87, b[1] - 0.23], endR, endL, [b[0] - 0.87, b[1] + 0.27]], -0.016, finish)
    }
  },
  *paint(k) {
    for (const [name, line, d, h] of plan.walls) {
      gardenWall(k, line, h - 0.06, name === 'road' ? brick : stone, moss, d - 0.04)
      yield
    }
    for (const [x, z] of gatePiers)
      rigid(k, k.ground(x, z), () => {
        k.box(x, 0.774, z, 0.601, 1.77, 0.593, chalk)
        k.box(x, 1.591, z, 0.676, 0.138, 0.675, stone)
        k.cyl(x, 1.787, z, 0.121, 0.478, 0.279, stone, 4, 0, Math.PI / 4)
      })
    for (const [i, [x, z, h]] of stones.entries()) {
      rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw + Math.PI / 2, () => tablet(k, h, i)))
      if (i % 9 === 8) yield
    }
    rigid(k, k.ground(...board), () => k.at(board[0], 0, board[1], boardYaw, () => notices(k)))
    const [x, z] = lamp
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 1.402, z, 0.041, 0.086, 2.822, iron, 8)
      k.cyl(x, 0.215, z, 0.127, 0.144, 0.61, iron, 8)
      k.cyl(x, 2.84, z, 0.205, 0.109, 0.411, 'light:#fff1c6', 6)
      k.cyl(x, 3.123, z, 0.027, 0.263, 0.161, iron, 6)
      for (const s of [-1, 1]) k.rod(x + s * 0.118, 2.613, z, x + s * 0.207, 3.052, z, 0.015, iron, 5)
    })
    for (const [u, v, h, d, genus] of plan.trees)
      if (genus === 'Taxus') {
        // Taller crowns leave headroom above both churchyard paths.
        const foot = h < 8 ? 0.11 : 2.91
        rigid(k, k.ground(u, v), () => {
          if (h < 8) {
            leafyShrub(k, [u, foot, v], d, h - foot, foliage(h < 4 ? '#7b734d' : '#405e39'), {
              cards: 163,
              seed: u,
            })
          } else {
            for (const side of [-1, 1]) {
              leafyShrub(
                k,
                [u, foot, v + d * side * 0.154],
                d * 0.721,
                (h - foot) * (0.874 + side * 0.063),
                foliage(side < 0 ? '#4d673b' : '#5a713e'),
                { cards: 96, seed: u + side }
              )
            }
          }
        })
        yield
      }
  },
} satisfies Place
