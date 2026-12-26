import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { foliage, leafyShrub } from '../plants'
import { length, yawOf } from '../streetPlan'
import {
  bedRing,
  beds,
  before,
  carOut,
  chargerOut,
  shed,
  shedHigh,
  width,
  type Front,
  type Garden,
  type Parked,
} from './claraFrontsPlan'
import { road } from './kerbside'
import { parkedCar, streetParking } from './parking'
import type { Place } from './placePainters'
import { lampColumn, pave } from './placeParts'
import { localFootway } from './roadSection'
import { strip } from './ruralParts'

// The pavement and the planting before the houses of Clara Rackham Street.
const black = '#23262a',
  iron = 'metal:#4d5357',
  soil = 'aggregate:#6f5d4b',
  leaves = ['#6b7f4e', '#7f8b58', '#5f7a4a', '#8a8a5c', '#72845a', '#7c8a52', '#86705a', '#66804f']

export const tar = 'asphalt:#c4c0b8'

/**
 * Side of the ways along the park and along the shrubs beside 77 to 83B, as the way runs. The ground there comes up
 * to the kerb: https://www.rightmove.co.uk/properties/147389684 (April 2024) and
 * https://www.geograph.org.uk/photo/7122638 (19 March 2022).
 */
const open: Record<string, number | undefined> = { w860620813: -1, w1188674320: 1 }

/** The road, with a pavement level with it on both sides. That before the houses lies on top. */
export const levelStreet: Place['ribbon'] = (k, f, index, section) => {
  const { half } = section
  strip(k, section, -half, half, road, -0.009)
  for (const side of [-1, 1]) {
    if (open[f.id] !== side)
      strip(k, section, side * half, side * (half + localFootway), 'pavement:#cbc5b9', -0.019)
    strip(k, section, side * half, side * (half + 0.2), 'pavement:#a49b8e', -0.014)
  }
  streetParking(k, f.id, index)
}

/** Tarmac between two distances to the right of a street, behind a pale kerb level with the road. */
export function* pavement(k: Kit, line: Vec2[], side: 1 | -1, back: (i: number) => number) {
  const kerb = 2.93,
    wide = 0.14
  const normal = (i: number): Vec2 => {
    const [a, b] = [line[i], line[i + 1]],
      d = length(a, b)
    return [((a[1] - b[1]) / d) * side, ((b[0] - a[0]) / d) * side]
  }
  // Mitred at each corner.
  const off = (i: number, r: number): Vec2 => {
    const [p, q] = [normal(Math.max(0, i - 1)), normal(Math.min(line.length - 2, i))],
      fit = r / (1 + p[0] * q[0] + p[1] * q[1])
    return [line[i][0] + (p[0] + q[0]) * fit, line[i][1] + (p[1] + q[1]) * fit]
  }
  for (let i = 0; i < line.length - 1; i++) {
    const n = Math.ceil(length(line[i], line[i + 1]) / 7)
    const quad = (from: number, to: number, j: number): Vec2[] => {
      const mix = (r: number, t: number): Vec2 => {
        const [a, b] = [off(i, r), off(i + 1, r)]
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
      }
      return [mix(from, j / n), mix(from, (j + 1) / n), mix(to, (j + 1) / n), mix(to, j / n)]
    }
    for (let j = 0; j < n; j++) {
      pave(k, quad(kerb, kerb + wide, j), -0.004, 'concrete:#85827a')
      pave(k, quad(kerb + wide, back(i), j), -0.007, tar)
    }
    yield
  }
}

const nearest = (street: Vec2[], x: number, z: number) => {
  let best = Infinity,
    foot: Vec2 = [x, z]
  for (let i = 1; i < street.length; i++) {
    const [a, b] = [street[i - 1], street[i]],
      d = length(a, b)
    const t = Math.max(0, Math.min(1, ((x - a[0]) * (b[0] - a[0]) + (z - a[1]) * (b[1] - a[1])) / d ** 2))
    const p: Vec2 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]
    if (length(p, [x, z]) < best) [best, foot] = [length(p, [x, z]), p]
  }
  return { best, foot }
}
export const blocks = 'setts:#ddd2bd'
/**
 * Block paving from the fronts to the pavement, and into the gaps between them as far as
 * their gates. `ends` widens it beside a house at a corner: metres to the left, to the right
 * and back along the side wall.
 */
export function* forecourts(
  k: Kit,
  fronts: Front[],
  street: Vec2[],
  ends: Record<string, [left: number, right: number, back: number]>
) {
  const half = (a?: Front, b?: Front) => {
    const gap = a && b ? Math.hypot(b[1] - a[3], b[2] - a[4]) : 9
    return gap < 4 ? gap / 2 + 0.03 : 0.5
  }
  for (const [i, front] of fronts.entries()) {
    const w = width(front)
    const [left, right, back] = ends[front[0]] ?? [half(fronts[i - 1], front), half(front, fronts[i + 1]), 0.86]
    const reach = (u: number) => {
      let out = 0
      while (out < 7.4 && nearest(street, ...before(front, u, out)).best > 4.92) out += 0.04
      return out
    }
    const us = [-left, w / 2, w + right],
      outs = us.map(reach)
    for (const n of [0, 1])
      pave(
        k,
        [
          before(front, us[n], 0),
          before(front, us[n + 1], 0),
          before(front, us[n + 1], outs[n + 1]),
          before(front, us[n], outs[n]),
        ],
        -0.005,
        blocks
      )
    for (const [a, b] of [
      [-left, 0],
      [w, w + right],
    ])
      if (b - a > 0.1)
        pave(
          k,
          [before(front, a, -back), before(front, b, -back), before(front, b, 0), before(front, a, 0)],
          -0.005,
          blocks
        )
    yield
  }
}

/** Bark and loose shrubs at the foot of a front. */
export function planting(k: Kit, front: Front) {
  const seed = Number(front[0])
  for (const [n, [a, b, out = 0]] of beds(front).entries()) {
    pave(k, bedRing(front, a, b, out), 0.006, soil)
    const count = Math.max(2, Math.round((b - a) / 0.62))
    for (let i = 0; i < count; i++) {
      const t = (seed * 5 + n * 3 + i * 7) % 11,
        size = 0.46 + (t % 5) * 0.11
      const [x, z] = before(front, a + ((i + 0.5) * (b - a)) / count, out + 0.32 + (t % 3) * 0.12)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.02, z], 1.35 * size, size, foliage(leaves[(t + seed) % leaves.length]), {
          seed: t,
          sides: 5,
          cards: 16,
        })
      )
    }
  }
}

/** Two pale boxes for the meters on the end wall, behind the corner beside the door. */
export function meters(k: Kit, front: Front) {
  const right = front[5] === 'R',
    w = width(front)
  const [a, b] = [before(front, right ? w : 0, 0), before(front, right ? w : 0, -1)]
  terrain(k, () => {
    for (const s of [0.55, 1.12]) {
      const t = s
      k.at(a[0] + (b[0] - a[0]) * t, 0, a[1] + (b[1] - a[1]) * t, right ? yawOf(a, b) : yawOf(b, a), () => {
        k.box(0, 0.95, 0.06, 0.46, 0.72, 0.13, '#dddbd3')
        k.box(0, 0.95, 0.128, 0.38, 0.62, 0.01, '#cfcdc4')
      })
    }
  })
}

/** Post for charging two cars, with a round head for the cable. */
export function charger(k: Kit, front: Front) {
  const [x, z] = before(front, width(front), chargerOut)
  terrain(k, () =>
    k.at(x, 0, z, yawOf([front[1], front[2]], [front[3], front[4]]), () => {
      k.box(0, 0.48, 0, 0.11, 0.98, 0.11, black)
      k.cyl(0, 1.1, 0, 0.15, 0.15, 0.14, black, 12, Math.PI / 2)
      k.box(0, 1.1, 0.076, 0.16, 0.16, 0.012, '#8c9396')
    })
  )
}

/** Dark post where two panes meet at the corner of a house, in front of the bricks between them. */
export function mullion(k: Kit, front: Front) {
  const right = front[5] === 'R'
  const [x, z] = before(front, right ? width(front) - 0.055 : 0.055, -0.055)
  terrain(k, () =>
    k.at(x, 4.04, z, yawOf([front[1], front[2]], [front[3], front[4]]), () =>
      k.box(0, 0, 0, 0.14, 1.98, 0.14, '#2f3439')
    )
  )
}

export function columns(k: Kit, lamps: Vec2[], street: Vec2[]) {
  for (const [x, z] of lamps) {
    // The arm reaches over the nearest part of the street.
    const { foot } = nearest(street, x, z)
    const yaw = Math.atan2(foot[0] - x, foot[1] - z)
    lampColumn(k, x, z, yaw, 6.5, iron)
  }
}

export function cars(k: Kit, parked: Parked[]) {
  for (const [front, u, paint] of parked) {
    const [centre, wall] = [before(front, u, carOut), before(front, u, 0)]
    const yaw = Math.atan2(wall[0] - centre[0], wall[1] - centre[1])
    parkedCar(k, { centre, yaw, paint, scale: 1, height: 1 })
  }
}

/** Boarded shed under a felt roof that falls towards the fence. */
export function sheds(k: Kit, gardens: Garden[]) {
  for (const garden of gardens) {
    const { u, out, wide, deep } = shed(garden),
      front = garden[0]
    const [x, z] = before(front, u, out)
    const grey = ['#8b8d88', '#7f827f', '#94938b'][Number(front[0]) % 3]
    terrain(k, () =>
      k.at(x, 0, z, yawOf([front[1], front[2]], [front[3], front[4]]) + Math.PI, () => {
        k.box(0, shedHigh / 2 - 0.05, 0, wide, shedHigh - 0.1, deep, grey)
        // Door and boards on the side towards the house.
        for (let i = 1; i < 9; i++)
          k.box(
            -wide / 2 + (i * wide) / 9,
            shedHigh / 2 - 0.05,
            deep / 2,
            0.018,
            shedHigh - 0.2,
            0.012,
            '#5d605e'
          )
        k.box(0, shedHigh - 0.03, 0.03, wide + 0.14, 0.07, deep + 0.2, '#4b4f53', -0.05)
      })
    )
  }
}
