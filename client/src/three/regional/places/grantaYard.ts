import { terrainHeight } from '@camwalk/shared'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { brickwork, iron } from '../grantaParts'
import {
  bankEast,
  bankWest,
  jamb,
  lamp,
  leaves,
  northWest,
  onRoad,
  onVerandah,
  piers,
  planter,
  pierSize,
  rearCorner,
  rearJamb,
  rearNorth,
  sheds,
  southEast,
  southWest,
  terraceRing,
  terraceTop,
  verandah,
  wallThick,
  yardFence,
  yardTables,
  yardWall,
} from '../grantaPlan'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, sheet, type P3 } from '../placeParts'

// Yard, terraces and punt stage of The Granta. Views on Geograph under CC BY-SA 2.0:
// gate and wall 6438338 (John Sutton, 10 April 2020) and 5426559 (JThomas, 10 June 2017),
// stage, steps and pond wall 2700959 (Roger Kidd, 17 November 2011), 6474041 (15 May 2020)
// and 6740718 (28 January 2021, sheds and pontoon), all John Sutton, blue shades 7498554
// (Mark Percy, 23 May 2023). Estimated: paving, the lines of the fence and the terrace
// behind the pub, the number of tables and punts.
const flags = 'pavement:#a39c90',
  tarmac = 'asphalt:#a19c94',
  boards = '#94866f',
  grey = 'paintedStock:#b4b5b0',
  plinth = 'enamel:#22292a',
  timber = '#8a7355',
  dark = '#39434a',
  brick = 'stock:#dccfae',
  cap = 'stock:#b8ab8d',
  pond = coat('gault:#a39679'),
  concrete = '#9c9583'

/** Steel and timber table with two benches, and a square shade over it. */
function table(k: Kit, x: number, y: number, z: number, yaw: number, shade?: string) {
  k.at(x, y, z, yaw, () => {
    k.box(0, 0.73, 0, 1.6, 0.05, 0.72, timber)
    for (const s of [-1, 1]) {
      k.box(0, 0.44, s * 0.6, 1.6, 0.045, 0.26, timber)
      k.box(s * 0.6, 0.36, 0, 0.07, 0.74, 0.08, '#6f5c45')
      k.box(s * 0.6, 0.38, 0, 0.06, 0.07, 1.4, '#6f5c45')
      for (const t of [-1, 1]) k.box(s * 0.6, 0.2, t * 0.6, 0.07, 0.44, 0.07, '#6f5c45')
    }
    if (!shade) return
    const [top, low, r] = [2.65, 2.18, 1.3]
    k.cyl(0, 1.35, 0, 0.022, 0.022, 2.7, '#d8d5cb', 6)
    for (let i = 0; i < 8; i++) {
      const at = (j: number, h: number): P3 => {
        const a = ((j % 8) * Math.PI) / 4
        return [r * Math.cos(a), h, r * Math.sin(a)]
      }
      k.tri(at(i + 1, low), at(i, low), [0, top, 0], shade)
      k.tri(at(i, low), at(i + 1, low), at(i + 1, low - 0.16), shade)
      k.tri(at(i, low), at(i + 1, low - 0.16), at(i, low - 0.16), shade)
    }
  })
}

/** Punt lying along local X, with its till at the far end. */
function punt(k: Kit, x: number, z: number, yaw: number, hull: string, y = 0.06) {
  k.at(x, y, z, yaw, () => {
    const inside = '#a06c40'
    k.box(0, 0.1, 0, 5.4, 0.12, 0.82, hull)
    for (const s of [-1, 1]) {
      k.box(0, 0.25, s * 0.42, 5.5, 0.32, 0.05, hull)
      k.box(0, 0.42, s * 0.43, 5.6, 0.035, 0.09, inside)
      k.box(s * 3.13, 0.27, 0, 1, 0.07, 0.84, hull, 0, 0, s * 0.27)
      k.box(s * 3.1, 0.36, 0, 1.05, 0.05, 0.86, inside, 0, 0, s * 0.18)
    }
    k.box(0.1, 0.2, 0, 5.1, 0.03, 0.74, '#a9845a')
    for (const u of [-1.7, -0.5, 0.9]) {
      k.box(u, 0.31, 0, 0.5, 0.09, 0.72, '#7f3f33')
      k.box(u - 0.3, 0.47, 0, 0.07, 0.42, 0.74, inside, 0, 0, 0.22)
    }
  })
}

// December 2024, Geograph 7940899 by John Sutton. Two narrow feather
// signs clipped to the outside of the handrail, clear of both landings.
function feather(k: Kit, x: number, foot: number, word: string, cloth: string, lettering: string) {
  k.at(x, foot, 1.56, -0.46, () => {
    k.rod(0, 0, 0, 0, 3.6, 0, 0.021, iron, 6)
    sheet(
      k,
      [
        [0, 0.61, 0],
        [0.61, 0.85, 0],
        [0.61, 3.55, 0],
        [0.16, 3.68, 0],
        [0, 3.6, 0],
      ],
      cloth
    )
    k.sign(0.31, 2.14, 0.007, 2.1, 0.51, word, 'transparent', lettering, 0, {
      font: 'Arial,sans-serif',
      height: 0.88,
      vertical: true,
      weight: 800,
    })
  })
}

// Granta Moorings hires 15-foot open canoes. Keep the red hull alongside
// the existing row of punts, tied to the outside of the lower rail.
function canoe(k: Kit) {
  k.at(6, 0, 4.35, Math.PI / 2 - 0.14, () => {
    const red = '#ae3d37',
      rail = '#26272a'
    const rib = (t: number, side: number): [P3, P3] => {
      const x = 2.3 * t
      const z = side * (0.455 - 0.445 * t * t)
      return [
        [x, 0.04 + 0.09 * t ** 4, z * 0.69],
        [x, 0.27 + 0.18 * t ** 4, z],
      ]
    }
    for (const side of [-1, 1]) {
      for (let j = -5; j < 5; j++) {
        const [a, b] = rib(j / 5, side),
          [c, d] = rib((j + 1) / 5, side)
        sheet(k, [a, c, d, b], red)
        k.rod(...b, ...d, 0.017, rail, 4)
        sheet(k, [a, [a[0], -0.06, 0], [c[0], -0.06, 0], c], '#792f30')
      }
      const [a, b] = rib(side, -1),
        [c, d] = rib(side, 1)
      sheet(k, [a, b, d, c], red)
      k.box(side * 1.06, 0.208, 0, 0.26, 0.022, 0.55, rail)
      for (const offset of [-0.145, 0.145])
        k.box(side * 1.06 + offset, 0.208, 0, 0.038, 0.034, offset * side > 0 ? 0.61 : 0.71, timber)
    }
    k.box(0, 0.244, 0, 0.063, 0.038, 0.91, timber)
  })
  k.rod(6.32, 0.445, 2.07, 4.98, 0.53, 1.52, 0.012, '#d4cab2', 4)
}

function ground(k: Kit) {
  // Pavement up to the walls, the open way and the yard behind.
  const back: Vec2 = [-266.75, 468.2]
  pave(k, [[-268.35, 468.75], back, [-263.1, 474.25], [-264.65, 475.05]], 0.03, flags)
  pave(k, [[-264.65, 475.05], jamb, northWest, southWest, piers[0], piers[1], yardWall[1], onRoad(16.6, 4.75), onRoad(9, 4.7), onRoad(1, 4.65)], 0.03, flags) // prettier-ignore
  pave(k, [jamb, rearJamb, rearCorner, [-253.2, 462.4], [-242.6, 467.4], rearNorth, northWest], 0.03, tarmac)
}
function* yard(k: Kit) {
  const { half } = verandah
  pave(k, [southWest, southEast, onVerandah(-half, 0), [-247.7, 486.9], [-251.8, 487.6], [-252.6, 495], yardFence[1], yardFence[0], yardWall[1], yardWall[0], piers[1], piers[0]], 0.025, 'aggregate:#b3a994') // prettier-ignore
  // Timber boards from the yard out over the bank.
  const rows = 46
  terrain(k, () => {
    for (let i = 0; i < rows; i++) {
      const t = (i + 0.5) / rows,
        z = 487.3 + t * 7.7,
        right = z < 492 ? -247.75 + (z - 487) * 0.35 : -246,
        left = -251.8 - t * 0.8
      k.box(
        (left + right) / 2,
        0.02,
        z,
        right - left,
        0.05,
        0.155,
        ['#857862', '#7b6e59', '#8c7f69'][(i * 5) % 3]
      )
    }
  })
  absolute(k, () => {
    const edge: Vec2[] = [
      [-247.2, 486.2],
      [-245.1, 492.1],
      [-245.3, 495.2],
    ]
    const inner: Vec2[] = [
      [-247.9, 486.7],
      [-245.95, 492.3],
      [-246.1, 495.2],
    ]
    const y = 1.03
    for (let i = 1; i < 3; i++) {
      const [a, b, c, d] = [inner[i - 1], inner[i], edge[i], edge[i - 1]]
      sheet(k, ([a, d, c, b] as Vec2[]).map(([x, z]): P3 => [x, y, z]), boards) // prettier-ignore
      const l = length(d, c)
      k.at((d[0] + c[0]) / 2, 0, (d[1] + c[1]) / 2, yawOf(c, d), () => {
        k.box(0, y - 0.08, 0, l, 0.18, 0.06, '#6f6350')
        for (const u of [-0.45, 0, 0.45]) {
          k.box(u * l, y / 2 - 0.2, 0, 0.1, y + 0.4, 0.1, '#5c5243')
          k.box(u * l, y + 0.45, 0, 0.08, 0.9, 0.08, timber)
        }
        for (const h of [0.45, 0.86]) k.box(0, y + h, 0, l, 0.09, 0.04, timber)
      })
    }
  })
  yield
  const shade = '#2f4257'
  yardTables.forEach(([x, z, yaw, cover]) =>
    rigid(k, k.ground(x, z), () => table(k, x, 0, z, yaw, cover ? shade : undefined))
  )
  for (const { at, w, d, yaw } of sheds)
    rigid(k, k.ground(...at), () =>
      k.at(at[0], 0, at[1], yaw, () => {
        k.box(0, 1, 0, w, 2.2, d, dark)
        for (let i = 1; i < 14; i++) k.box((i / 14 - 0.5) * w, 1.05, 0, 0.014, 2.1, d + 0.02, '#2a3238')
        // Low felt roof with its ridge along the front.
        for (const s of [-1, 1]) k.box(0, 2.3, s * d * 0.26, w + 0.24, 0.06, d * 0.58, '#2e3337', s * 0.4)
        for (const s of [-1, 1])
          k.tri([(s * w) / 2, 2.08, -d / 2], [(s * w) / 2, 2.08, d / 2], [(s * w) / 2, 2.52, 0], dark)
        k.box(-0.1, 1, d / 2 + 0.02, 0.9, 1.9, 0.04, '#46525a')
      })
    )
}

function boundary(k: Kit) {
  const yaw = yawOf(yardWall[0], yardWall[1])
  for (const [x, z] of piers)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw, () => {
        k.box(0, 0.98, 0, pierSize, 2.2, pierSize, grey)
        k.box(0, 0.15, 0, pierSize + 0.03, 0.62, pierSize + 0.03, plinth)
        k.box(0, 2.1, 0, pierSize + 0.14, 0.1, pierSize + 0.14, grey)
        k.box(0, 2.19, 0, pierSize - 0.06, 0.08, pierSize - 0.06, grey)
        k.cyl(0, 2.27, 0, 0.1, 0.15, 0.1, grey, 10)
        k.ball(0, 2.47, 0, 0.19, 0.19, 0.19, grey)
      })
    )
  // Menu case on the first pier, and both leaves of the gate folded back into the yard.
  const [px, pz] = piers[0]
  rigid(k, k.ground(px, pz), () =>
    k.at(px, 0, pz, yaw + Math.PI, () => {
      k.box(0, 1.45, pierSize / 2 + 0.02, 0.32, 0.46, 0.05, '#3a3f41')
      k.box(0, 1.45, pierSize / 2 + 0.047, 0.25, 0.38, 0.006, '#e9e7de')
    })
  )
  leaves.forEach(([x, z]) =>
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yaw + Math.PI / 2, () => {
        // Local X runs from the pier into the yard.
        for (const y of [0.16, 0.95, 1.62]) k.box(0, y, 0, 0.96, 0.045, 0.03, iron)
        for (let j = 0; j <= 8; j++) k.box(j * 0.12 - 0.48, 0.92, 0, 0.02, j % 8 ? 1.62 : 1.76, 0.02, iron)
        k.box(0, 0.56, 0, 0.94, 0.03, 0.026, iron)
      })
    )
  )
  along(k, yardWall, 2.2, (size, _, last) => {
    k.box(0, 0.42, 0, size + 0.01, 1.24, wallThick, brick)
    k.box(0, 1.07, 0, size + 0.012, 0.08, wallThick + 0.06, cap)
    for (const y of [1.2, 1.66]) k.box(0, y, 0, size, 0.035, 0.03, iron)
    const n = Math.round(size / 0.13)
    for (let i = 0; i <= (last ? n : n - 1); i++)
      k.box((i / n - 0.5) * size, 1.44, 0, i ? 0.018 : 0.035, i ? 0.72 : 0.76, 0.018, iron)
  })
  along(k, yardFence, 1.7, (size, _, last) => {
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) k.box(x, 0.75, 0, 0.1, 1.7, 0.1, '#7d6a52')
    for (const y of [0.35, 0.85, 1.32]) k.box(0, y, 0.03, size, 0.13, 0.035, '#8f7c62')
  })
  lampColumn(k, ...lamp, yaw + Math.PI, 7.4, 'metal:#a9b0b1')
  const [bx, bz] = planter
  rigid(k, k.ground(bx, bz), () =>
    k.at(bx, 0, bz, yaw, () => {
      k.box(0, 0.24, 0, 0.62, 0.52, 0.62, '#4d5356')
      k.box(0, 0.5, 0, 0.7, 0.07, 0.7, '#5b6265')
    })
  )
  rigid(k, k.ground(bx, bz) + 0.45, () =>
    leafyShrub(k, [bx, 0, bz], 0.95, 0.85, foliage('#56783f'), { seed: 3 })
  )
}

function* terraces(k: Kit) {
  absolute(k, () => {
    // Pond wall below the raised terrace behind the pub, with an iron rail on it.
    const ring = terraceRing
    for (let i = 0; i < 6; i++) {
      const [a, b] = [ring[i], ring[i + 1]],
        w = length(a, b),
        water = i < 4,
        low = water ? -0.5 : Math.min(terrainHeight(...a), terrainHeight(...b)) - 0.2
      // The ring runs against the outlines of the map, so its outside lies to the left.
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
        brickwork(k, w, { low, top: terraceTop - 0.05, bands: [[99, pond]] })
        k.box(0, terraceTop + 0.02, -0.12, w + 0.1, 0.14, 0.34, concrete)
        const from = i ? -w / 2 : -w / 2 + 1.25
        for (const y of [0.55, 1.02])
          k.rod(from, terraceTop + y, -0.12, w / 2, terraceTop + y, -0.12, 0.022, iron, 6)
        const n = Math.max(1, Math.round((w / 2 - from) / 1.5))
        for (let j = 0; j <= n; j++) {
          const x = from + ((w / 2 - from) * j) / n
          k.rod(x, terraceTop, -0.12, x, terraceTop + 1.04, -0.12, 0.022, iron, 6)
        }
      })
    }
    // Paving in three pieces, as its solids.
    for (const set of [
      [0, 1, 5, 7],
      [1, 2, 3, 4],
      [1, 4, 5, 6],
      [5, 6, 7],
    ])
      sheet(k, set.map((i): P3 => [ring[i][0], terraceTop + 0.01 + (set.length === 3 ? 0.004 : 0), ring[i][1]]), flags) // prettier-ignore
  })
  yield
  absolute(k, () => {
    for (const [x, z, yaw] of [
      [-236.6, 475.6, 0.55],
      [-233.6, 473.2, 0.6],
      [-239.3, 477.9, 0.6],
    ])
      table(k, x, terraceTop + 0.02, z, yaw, '#6fb0cc')
    // Flat dark cover on posts along the back of the terrace.
    const yaw = yawOf([-242, 467.5], [-232.65, 467.9])
    k.at(-237.7, terraceTop, 469.6, yaw, () => {
      k.box(0, 2.42, 0, 7.4, 0.14, 3.2, '#444c50')
      k.box(0, 2.31, 0, 7.2, 0.1, 3, '#5a6266')
      for (const s of [-1, 1])
        for (const t of [-1, 0, 1]) k.box(t * 3.5, 1.15, s * 1.45, 0.1, 2.3, 0.1, '#444c50')
    })
    for (const [x, z] of [
      [-239.6, 469.5],
      [-235.9, 469.7],
    ])
      table(k, x, terraceTop + 0.02, z, yaw)
  })
  yield
  // Stage under the verandah, with steps at both ends, the pontoon and the punts.
  absolute(k, () => {
    const mid: Vec2 = [(bankWest[0] + bankEast[0]) / 2, (bankWest[1] + bankEast[1]) / 2],
      { half, face } = verandah
    k.at(mid[0], 0, mid[1], yawOf(bankWest, bankEast), () => {
      const top = 0.36,
        l = -half - 0.55,
        r = half + 1.1
      k.box((l + r) / 2, top - 0.09, face + 0.62, r - l, 0.16, 1.2, concrete)
      for (let i = 0; i < 6; i++)
        k.box(l + 0.3 + (i * (r - l - 0.6)) / 5, -0.05, face + 1, 0.14, 0.6, 0.14, '#6f6350')
      const flight = (from: number, dir: number, n: number, high: number, tread: number) => {
        for (let i = 0; i < n; i++) {
          const y = top + ((i + 1) * (high - top)) / n
          k.box(
            from + dir * (i + 0.5) * tread,
            y / 2 - 0.25,
            face + 0.55,
            tread,
            y + 0.5,
            1,
            i % 2 ? concrete : '#8f8877'
          )
        }
        const end = from + dir * n * tread
        for (const z of [face + 1.02]) {
          k.rod(from, top + 1, z, end, high + 0.95, z, 0.022, iron, 6)
          for (const [x, y] of [
            [from, top],
            [end, high],
          ])
            k.rod(x, y, z, x, y + 1, z, 0.022, iron, 6)
        }
      }
      flight(half + 0.25, 1, 9, terraceTop, 0.26)
      flight(-half - 0.1, -1, 3, 1.05, 0.28)
      feather(k, -half - 0.94, 1.05, 'RIVER', '#502d3e', '#f6f3ea')
      feather(k, half + 0.25, top, 'BOAT', '#f4eee7', '#502d3e')
      canoe(k)
      // Pallets against the wall.
      for (const [x, h] of [
        [-0.4, 0.9],
        [2.7, 0.8],
        [3.9, 1.1],
      ])
        for (let i = 0; i < 6; i++)
          k.box(x, top + 0.08 + (i * h) / 6, face + 0.2 - i * 0.015, 1, 0.09, 0.03, '#8b7a62', -0.1)
    })
    const pontoon: Vec2[] = [onVerandah(-half + 0.6, 2.4), [-243.5, 492.6], [-244.1, 499.4]]
    for (let i = 1; i < 3; i++) {
      const [a, b] = [pontoon[i - 1], pontoon[i]],
        w = length(a, b)
      k.at((a[0] + b[0]) / 2, 0, (a[1] + b[1]) / 2, yawOf(a, b), () => {
        k.box(0, 0.14, 0, w + 0.5, 0.36, 1.3, '#bfb697')
        for (let j = 1; j < w / 0.5; j++) k.box(-w / 2 + j * 0.5, 0.323, 0, 0.02, 0.01, 1.28, '#8d846c')
      })
    }
    const hulls = ['#3b4b42', '#6b3b2c', '#2f4257', '#7a4a2e', '#3b4b42']
    hulls.forEach((hull, i) => punt(k, -239.4 - i * 0.12, 491.6 + i * 1.35, 0.1 + 0.02 * ((i * 3) % 4), hull))
    const [sx, sz] = onVerandah(1.6, 2.45)
    punt(k, sx, sz, yawOf(bankWest, bankEast), '#2f4257')
  })
}

function* paint(k: Kit) {
  ground(k)
  yield
  yield* yard(k)
  yield
  boundary(k)
  yield
  yield* terraces(k)
}
export default { paint } satisfies Place
