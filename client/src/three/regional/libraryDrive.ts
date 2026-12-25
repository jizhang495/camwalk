import type { Feature, Vec2 } from '../../geo'
import { sashWindow, type SashLights } from '../blocks/sashWindow'
import { foundationLevel, wallProfile } from '../foundations'
import { rigid, type Kit } from '../kit'
import { walkHeight } from '../walkHeight'
import { lights, pierced, quad, reveal, soldiers, type Hole } from './hostelParts'
import { houseDoor, pitched, sheet, stack } from './placeParts'
import type { Scenery } from './scenery'
import { lightBicycle } from './stEdmundsCycles'

// Seven small buildings beside the drive of the University Library, between
// West Road and the library itself. No photograph shows them, so walls,
// windows and doors are estimates. Volumes, eaves and ridges come from the
// Environment Agency 1 m survey, fitted inside the mapped outlines.
// They have no pins on the map: the houses are private.
// https://capturingcambridge.org/newnham/west-road/the-lodge-university-library/
// https://capturingcambridge.org/newnham/west-road/20-west-road/
// https://capturingcambridge.org/newnham/west-road/22-west-road-cambridge/

type Side = 'N' | 'E' | 'S' | 'W'
/** Middle and width along the wall from the left, seen from outside, then sill and head. */
type Light = [at: number, wide: number, sill: number, head: number, lights?: SashLights]
type Volume = {
  /** East and south of the first corner of the building, along its own walls. */
  u: Vec2
  v: Vec2
  h: number
  /** Ridge height, its direction and the length of each hip. No ridge gives a flat roof. */
  ridge?: number
  along?: 'u' | 'v'
  hips?: Vec2
  /** A roof falling from one wall to the opposite one, as heights from north to south or west to east. */
  lean?: { along: 'u' | 'v'; from: number; to: number }
  open?: Partial<Record<Side, Light[]>>
  doors?: Partial<Record<Side, number[]>>
  /** Length of the south wall, where the wall of another volume carries on in line. */
  south?: number
}
type Look = {
  wall: string
  roof: string
  flat: string
  paint: string
  sill: string
  /** Dark flat windows instead of white sashes. */
  modern?: boolean
}

const trim = '#e8e5da'

function volume(k: Kit, base: number, ground: (side: Side, x: number) => number, look: Look, b: Volume) {
  const [u0, u1] = b.u,
    [v0, v1] = b.v,
    w = u1 - u0,
    d = v1 - v0
  const at = {
    S: [u0, v1, 0, w],
    N: [u1, v0, Math.PI, w],
    E: [u1, v1, Math.PI / 2, d],
    W: [u0, v0, -Math.PI / 2, d],
  } as const
  const lean = b.lean
  for (const side of ['N', 'E', 'S', 'W'] as const) {
    const [x, z, yaw, wide] = at[side]
    const end = side === 'S' ? (b.south ?? wide) : wide
    const holes = (b.open?.[side] ?? []).map(([c, s, y0, y1]): Hole => [c - s / 2, c + s / 2, y0, y1])
    // Heights at the left and right end of the wall.
    const across = side === 'N' || side === 'S' ? 'u' : 'v',
      rising = side === 'S' || side === 'W'
    const ends = !lean
      ? [b.h, b.h]
      : lean.along === across
        ? rising
          ? [lean.from, lean.to]
          : [lean.to, lean.from]
        : Array(2).fill(side === 'N' || side === 'W' ? lean.from : lean.to)
    const low = Math.min(...ends)
    k.at(x, 0, z, yaw, () => {
      pierced(k, [0, end, base, low], holes, look.wall)
      if (ends[0] !== ends[1])
        k.tri([0, low, 0], [wide, low, 0], [ends[0] > ends[1] ? 0 : wide, Math.max(...ends), 0], look.wall)
      for (const [c, s, y0, y1, n = 2] of b.open?.[side] ?? []) {
        const hole: Hole = [c - s / 2, c + s / 2, y0, y1]
        reveal(k, hole, 0.1, look.wall)
        if (look.modern) k.at(0, 0, -0.1, 0, () => lights(k, hole, n, { bar: 0.06, frame: '#4a5054' }))
        else {
          sashWindow(k, c, (y0 + y1) / 2, -0.1, s, y1 - y0, n, trim)
          soldiers(k, c, y1 + 0.11, s + 0.24, look.wall)
        }
        k.box(c, y0 - 0.04, 0.02, s + 0.16, 0.08, 0.2, look.sill)
      }
      for (const c of b.doors?.[side] ?? []) houseDoor(k, c, ground(side, c) + 0.06, look.paint, trim)
    })
  }
  if (b.ridge) {
    const turned = b.along === 'v'
    const [half, deep, over] = [(turned ? d : w) / 2, (turned ? w : d) / 2, 0.35]
    k.at((u0 + u1) / 2, 0, (v0 + v1) / 2, turned ? -Math.PI / 2 : 0, () => {
      pitched(k, {
        w: half,
        d: deep,
        eaves: b.h,
        ridge: b.ridge!,
        finish: look.roof,
        wall: look.wall,
        hips: b.hips ?? [0, 0],
        over,
        trim,
      })
      // The gutters of the long sides carry on round each hipped end.
      const y = b.h - ((b.ridge! - b.h) / deep) * over + 0.01
      b.hips?.forEach((hip, i) => {
        if (hip) k.box((i ? 1 : -1) * (half + over + 0.08), y, 0, 0.1, 0.09, 2 * (deep + over), 'metal:#3b3b3a')
      })
    })
  } else if (lean) {
    const e = 0.14
    const y = (u: number, v: number) => {
      const t = lean.along === 'u' ? (u - u0) / w : (v - v0) / d
      return lean.from + (lean.to - lean.from) * t + 0.03
    }
    const p = [
      [u0 - e, v1 + e],
      [u1 + e, v1 + e],
      [u1 + e, v0 - e],
      [u0 - e, v0 - e],
    ].map(([u, v]): [number, number, number] => [u, y(u, v), v])
    sheet(k, lean.along === 'v' ? p : [p[1], p[2], p[3], p[0]], look.roof)
    for (let i = 0; i < 4; i++) {
      const [a, c] = [p[i], p[(i + 1) % 4]]
      quad(k, [a[0], a[1] - 0.14, a[2]], [c[0], c[1] - 0.14, c[2]], c, a, trim)
    }
  } else {
    k.at(u0, 0, v0, 0, () => {
      k.box(w / 2, b.h - 0.03, d / 2, w - 0.1, 0.06, d - 0.1, look.flat)
      for (const s of [0, 1]) {
        k.box(w / 2, b.h + 0.05, s * d + (s ? -0.08 : 0.08), w + 0.06, 0.12, 0.24, look.sill)
        k.box(s * w + (s ? -0.08 : 0.08), b.h + 0.05, d / 2, 0.24, 0.12, d - 0.2, look.sill)
      }
    })
  }
}

/** Paint a building in the frame of its own walls, from one mapped corner. */
function building(
  id: string,
  corner: Vec2,
  yaw: number,
  look: Look,
  volumes: Volume[],
  extra?: (k: Kit, base: number) => void
): Scenery {
  return {
    id,
    paint(k: Kit, site: Feature) {
      const level = foundationLevel(site)
      const base =
        k.scope === 'building'
          ? -0.12
          : Math.min(
              ...site.points.map(
                (a, i) => wallProfile(a, site.points[(i + 1) % site.points.length], level, -0.12).base
              )
            )
      const c = Math.cos(yaw),
        s = Math.sin(yaw)
      const map = (u: number, v: number): Vec2 => [corner[0] + u * c + v * s, corner[1] - u * s + v * c]
      k.at(corner[0], 0, corner[1], yaw, () => {
        for (const b of volumes)
          volume(
            k,
            base,
            (side, x) => {
              if (k.scope === 'building') return 0
              const out = 0.3
              const [u, v] =
                side === 'S'
                  ? [b.u[0] + x, b.v[1] + out]
                  : side === 'N'
                    ? [b.u[1] - x, b.v[0] - out]
                    : side === 'E'
                      ? [b.u[1] + out, b.v[1] - x]
                      : [b.u[0] - out, b.v[0] + x]
              return walkHeight(...map(u, v)) - level
            },
            look,
            b
          )
        extra?.(k, base)
      })
    },
  }
}

const tiles = 'slate:#c98f74'
const windows = (at: number[], wide: number, floors: Vec2[], n: SashLights = 2): Light[] =>
  at.flatMap((x) => floors.map(([y0, y1]): Light => [x, wide, y0, y1, n]))
const two: Vec2[] = [
  [0.85, 2.35],
  [3.45, 4.75],
]

// University Library Custodian's Lodge. The library's porter and maintenance
// engineer lived here in 1939. Its date is not known. Brick and tiles follow the
// library, which is a guess.
const lodge = building(
  'w133762413',
  [-617.4, -1.6],
  -0.0186,
  { wall: 'stock:#cba897', roof: tiles, flat: 'metal:#8b8f8e', paint: '#2f4a44', sill: 'stone:#d3c5a9' },
  [
    {
      u: [0, 9.14],
      v: [0.78, 8.68],
      h: 5.15,
      ridge: 7.45,
      hips: [3.6, 3.6],
      open: {
        N: windows([1.7, 3.6], 1.15, two),
        E: windows([2, 5.9], 1.25, two),
        S: windows([5.7, 7.7], 1.15, two),
      },
    },
    {
      u: [0, 4.15],
      v: [-0.72, 11.08],
      h: 5.15,
      ridge: 6.75,
      along: 'v',
      hips: [2.1, 2.1],
      open: {
        N: [
          [2.07, 1.15, 3.45, 4.75],
          [3.3, 0.6, 1.2, 2.35, 1],
        ],
        S: windows([2.07], 1.7, two, 3),
        W: windows([2.6, 8.4], 1.1, [two[1]]),
      },
      doors: { N: [1.5] },
    },
    {
      u: [-6.05, 0.05],
      v: [0.4, 10.95],
      h: 3.5,
      open: { S: windows([1.6, 4.3], 1.3, [[0.9, 2.3]]), W: windows([2.4, 6, 8.8], 1.2, [[0.9, 2.3]]) },
    },
    {
      u: [-10.15, -4.72],
      v: [-6.95, 0.72],
      h: 2.8,
      open: { N: [[2.7, 1.2, 1.1, 2.2]], W: windows([2, 5.4], 1, [[1.1, 2.2]]) },
      doors: { E: [5.2] },
    },
  ],
  (k) => stack(k, 4.6, 4.7, 6.6, 8.5, 'stock:#cba897', 3)
)

// 20 West Road, lived in by 1891 and called Kingsfield in 1901. The writer
// F. L. Lucas was here from 1925 to 1939 and from 1945 to 1967.
const redBrick: Look = {
  wall: 'stock:#e0b8a4',
  roof: tiles,
  flat: 'metal:#8b8f8e',
  paint: '#24382f',
  sill: 'stone:#d6cab2',
}
const twenty = building(
  'w133762405',
  [-668.3, 5.4],
  -0.0529,
  redBrick,
  [
    {
      u: [0, 7.7],
      v: [5.4, 16.3],
      h: 5.1,
      ridge: 8.5,
      along: 'v',
      hips: [3.4, 3.2],
      open: {
        N: [
          [5.4, 1.1, 3.5, 4.75],
          [2.3, 1.1, 4, 4.75, 1],
        ],
        W: windows([2.2, 5.5, 8.8], 1.2, two),
        S: windows([2, 5.6], 1.2, [two[1]]),
      },
    },
    {
      u: [3.85, 16.4],
      v: [5.42, 11.48],
      h: 5.2,
      ridge: 8.6,
      hips: [3, 0],
      open: {
        N: windows([1.9, 4.9, 7.6], 1.15, two),
        E: windows([3.03], 2.1, two, 3),
        S: windows([8, 10.8], 1.2, two),
      },
    },
    {
      u: [7.7, 10.25],
      v: [11.45, 15.45],
      h: 3,
      lean: { along: 'u', from: 5.1, to: 2.9 },
      open: { S: [[1.1, 0.7, 1, 2.3, 1]] },
      doors: { E: [2.6] },
    },
    {
      u: [0, 6.75],
      v: [0.1, 5.45],
      h: 2.6,
      lean: { along: 'v', from: 2.5, to: 3.8 },
      open: { N: windows([1.6, 5], 1.1, [[1, 2.1]]), W: windows([2.6], 1.1, [[1, 2.2]]) },
      doors: { E: [2.6] },
    },
    {
      u: [0, 6.1],
      v: [16.28, 18.62],
      h: 2.4,
      lean: { along: 'v', from: 3.25, to: 2.5 },
      open: { S: windows([1.2, 3.05, 4.9], 1.5, [[0.5, 2.2]], 3), W: windows([1.2], 1.3, [[0.5, 2.2]]) },
    },
  ],
  (k) => {
    stack(k, 4.25, 12.4, 7.2, 10.1, redBrick.wall, 4)
    stack(k, 11.6, 8.3, 8.1, 10, redBrick.wall, 2)
  }
)

// 22 West Road, called Lysmore in 1901. Professor James Gray is recorded here in 1939 and 1962.
const buff: Look = {
  wall: 'stock:#e9c6ad',
  roof: 'slate:#bb8a74',
  flat: 'metal:#8b8f8e',
  paint: '#3a2f45',
  sill: 'stone:#d6cab2',
}
const high: Vec2[] = [
  [0.85, 2.55],
  [3.75, 5.15],
]
const twentyTwo = building(
  'w133762414',
  [-654.4, 36.6],
  -0.0313,
  buff,
  [
    {
      u: [1.75, 12.3],
      v: [6.25, 21.35],
      h: 5.6,
      ridge: 9.35,
      along: 'v',
      hips: [4.2, 4.2],
      open: {
        E: windows([4.9, 7.7, 11.9], 1.25, high),
        N: [
          [1.6, 1.1, 3.75, 5.15],
          [6.3, 1.1, 3.75, 5.15],
          [1.6, 1.1, 0.95, 2.55],
        ],
        S: windows([0.95, 3.75, 6.3, 9], 1.35, high),
      },
      doors: { E: [9.8] },
    },
    {
      u: [-4.9, 7],
      v: [12.9, 21.3],
      h: 5.6,
      ridge: 9.05,
      hips: [3.6, 0],
      south: 6.65,
      open: { S: windows([2, 4.8], 1.35, high), W: windows([2.4, 5.9], 1.2, high) },
    },
    {
      u: [0.25, 5],
      v: [6.05, 11.1],
      h: 5.2,
      ridge: 7.1,
      hips: [2.2, 0],
      open: { N: [[3.6, 1, 3.6, 4.8]], W: windows([2.5], 1.1, high) },
    },
    {
      u: [-4.95, 2],
      v: [9.62, 13],
      h: 5.7,
      open: { W: windows([1.7], 1.1, high), N: windows([4.6], 1.1, high) },
    },
    {
      u: [12.28, 14.86],
      v: [17.5, 21.5],
      h: 2.6,
      open: { E: windows([2], 2.2, [[0.7, 2.1]], 3), S: windows([1.3], 1.3, [[0.7, 2.1]]) },
    },
    {
      u: [1.95, 6.5],
      v: [-1.95, 6.3],
      h: 3.05,
      open: { N: windows([2.3], 1.8, [[1, 2.2]], 3), E: windows([4.6], 1.2, [[1, 2.2]]) },
    },
    { u: [0, 2], v: [0.02, 6.3], h: 2.85, open: { W: windows([1.8, 4.4], 0.9, [[1.1, 2.1]]) } },
    { u: [6.4, 7.82], v: [4.85, 6.3], h: 2.85, doors: { N: [0.72] } },
  ],
  (k) => {
    stack(k, 0.9, 17, 8.4, 10.7, buff.wall, 3)
    stack(k, 7, 15.4, 8.8, 10.9, buff.wall, 4)
  }
)

// A flat-roofed block added to the map in April 2024. Its use, name and date are not known.
const block = building(
  'w1270874293',
  [-624.6, 32.9],
  0.0295,
  {
    wall: 'stock:#efe0c4',
    roof: 'metal:#7d8384',
    flat: 'metal:#8d9291',
    paint: '#4a5054',
    sill: 'metal:#8d9496',
    modern: true,
  },
  [
    {
      u: [0, 15],
      v: [0, 10.42],
      h: 6.65,
      open: {
        N: windows([2, 5.4, 9.6, 13], 1.7, [
          [0.9, 2.5],
          [3.95, 5.6],
        ]),
        W: windows([2.2, 5.2, 8.2], 1.7, [
          [0.9, 2.5],
          [3.95, 5.6],
        ]),
        E: windows([2.4, 5.2, 8], 1.5, [[3.95, 5.6]]),
        S: windows(
          [0.8],
          0.9,
          [
            [0.9, 2.5],
            [3.95, 5.6],
          ],
          1
        ),
      },
    },
    {
      u: [1.62, 17.2],
      v: [10.4, 13.28],
      h: 5.5,
      open: {
        S: windows([1.9, 4.8, 10.8, 13.7], 1.9, [
          [0.4, 2.5],
          [3.4, 4.9],
        ]),
        E: windows([1.45], 1.3, [
          [0.9, 2.5],
          [3.4, 4.9],
        ]),
      },
      doors: { S: [7.8] },
    },
    { u: [14.98, 17.2], v: [0.02, 10.42], h: 3.05, open: { E: windows([1.7, 4.4, 7.1], 1.6, [[0.9, 2.4]]) } },
  ],
  (k) => {
    // Raised strip along the roof, perhaps a line of rooflights.
    k.at(7.6, 0, 1.6, 0, () => {
      k.box(0.7, 7.02, 3.9, 1.4, 0.75, 7.8, 'metal:#7d8384')
      for (let i = 0; i < 5; i++) k.box(0.7, 7.42, 0.8 + i * 1.55, 1.1, 0.06, 1.3, 'glass:#59666c')
    })
  }
)

const outbuilding = building('w133762450', [-653.9, 24.5], 0.0199, { ...redBrick, wall: 'stock:#d8b7a3' }, [
  {
    u: [-0.05, 7.45],
    v: [0, 5],
    h: 2.45,
    ridge: 3.85,
    open: { S: windows([1.4], 1.1, [[1.05, 2.05]]), W: windows([2.5], 0.9, [[1.05, 2.05]]) },
    doors: { S: [5.9] },
  },
])

const substation = building(
  'w133762445',
  [-625.6, -13.6],
  -0.0247,
  { ...redBrick, wall: 'stock:#cba897' },
  [{ u: [0, 5.04], v: [0.05, 3.12], h: 2.75 }],
  (k) => {
    // Pair of louvred steel doors towards the drive.
    k.at(5.04, 0, 3.12, Math.PI / 2, () => {
      for (const s of [-1, 1]) {
        k.box(1.55 + s * 0.52, 1.1, 0.03, 1, 2.1, 0.05, 'enamel:#3c4d43')
        for (let i = 0; i < 6; i++)
          k.box(1.55 + s * 0.52, 1.35 + i * 0.12, 0.062, 0.7, 0.03, 0.02, 'enamel:#2f3d35')
      }
    })
  }
)

// Cycle shed of the library: two low roofs that both fall towards an open aisle.
const shed: Scenery = {
  id: 'w133762465',
  paint(k, site) {
    const level = foundationLevel(site),
      yaw = -0.0316
    const steel = 'metal:#7c8486'
    k.at(-653.9, 0, -14.8, yaw, () => {
      for (const [from, to, v0, high0, v1, low1, face] of [
        [0.1, 28.3, 0.35, 2.75, 2.75, 2.2, 1],
        [0.15, 24.5, 6.45, 2.8, 4.05, 2.2, -1],
      ]) {
        const n = Math.round((to - from) / 3.1)
        quad(k, [from, high0, v0], [to, high0, v0], [to, low1, v1], [from, low1, v1], 'metal:#a3aaa9')
        for (const [v, y] of [
          [v0, high0],
          [v1, low1],
        ])
          k.box((from + to) / 2, y - 0.05, v, to - from, 0.11, 0.06, steel)
        for (const u of [from, to])
          quad(k, [u, high0, v0], [u, low1, v1], [u, low1 - 0.12, v1], [u, high0 - 0.12, v0], steel)
        for (let i = 0; i <= n; i++) {
          const u = from + 0.12 + (i / n) * (to - from - 0.24)
          k.box(u, (high0 - 0.4) / 2, v0 + face * 0.08, 0.08, high0 + 0.2, 0.08, steel)
          k.box(u, (low1 - 0.4) / 2, v1 - face * 0.25, 0.07, low1 + 0.2, 0.07, steel)
          k.rod(u, high0 - 0.12, v0, u, low1 - 0.12, v1, 0.035, steel, 6)
        }
        // Hoops, about half of them in use.
        const stands = Math.round((to - from) / 0.95)
        for (let i = 0; i < stands; i++) {
          const u = from + 0.6 + (i * (to - from - 1.2)) / (stands - 1),
            v = (v0 + v1) / 2
          const y = k.scope === 'building' ? 0 : k.ground(u, v) - level
          for (const s of [-1, 1]) k.box(u, y + 0.36, v + s * 0.36, 0.045, 0.8, 0.045, steel)
          k.box(u, y + 0.76, v, 0.045, 0.045, 0.76, steel)
          if (k.scope !== 'building' && (i * 7 + (face > 0 ? 2 : 5)) % 11 < 4)
            rigid(k, k.ground(u, v), () =>
              k.at(u + 0.16, 0.02, v, (face * Math.PI) / 2, () => lightBicycle(k, i * 5 + 3))
            )
        }
      }
    })
  },
}

export const libraryDrive = [lodge, twenty, twentyTwo, block, outbuilding, substation, shed]
