import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat } from './homeFinish'
import { along } from './placeParts'
import { gatePier, shelterSize, type dormer } from './coleridgeRoadPlan'
import { offset } from './yardPlan'
import { stand, stripe } from './yardParts'

// Street furniture of Coleridge Road between Mill Road and Fanshawe Road. The photographs and
// the places are in coleridgeRoadPlan.ts. Each part stands in its own frame, seen from local +Z.
const steel = 'metal:#8d9292',
  dark = '#191b1c',
  iron = 'enamel:#23282b',
  white = '#e9e8e2'
const both = [-1, 1]

// A static phase. The green filters are arrows inside unlit lenses.
type Aspect = 'stop' | 'go' | 'ahead' | 'left'
function head(k: Kit, x: number, aspect: Aspect) {
  k.box(x, 3.05, 0.1, 0.5, 1.16, 0.02, white)
  k.box(x, 3.05, 0.115, 0.44, 1.1, 0.02, dark)
  k.box(x, 3.05, 0.19, 0.29, 0.94, 0.14, dark)
  const green = '!#46c98a'
  const lenses = [aspect === 'stop' ? '!#d8452f' : '#4a1c17', '#4a3512', aspect === 'go' ? green : '#16322b']
  for (const [j, tint] of lenses.entries()) {
    const y = 3.35 - j * 0.3
    k.cyl(x, y, 0.265, 0.1, 0.1, 0.012, tint, 14, Math.PI / 2)
    k.box(x, y + 0.115, 0.33, 0.24, 0.02, 0.15, dark)
  }
  if (aspect === 'stop' || aspect === 'go') return
  if (aspect === 'ahead') {
    k.box(x, 2.75, 0.275, 0.031, 0.141, 0.006, green)
    for (const s of both) k.box(x + s * 0.027, 2.791, 0.275, 0.03, 0.083, 0.006, green, 0, 0, (s * Math.PI) / 4)
  } else {
    k.box(x, 2.75, 0.275, 0.141, 0.031, 0.006, green)
    for (const s of both)
      k.box(x - 0.041, 2.75 + s * 0.027, 0.275, 0.083, 0.03, 0.006, green, 0, 0, (s * Math.PI) / 4)
  }
}

/** One or two signal heads on a pole, seen along local +Z. */
export function signalPost(k: Kit, at: Vec2, faces: number[], main: Aspect, second?: Aspect) {
  stand(k, at, 0, () => {
    k.cyl(0, 1.9, 0, 0.055, 0.058, 4, steel, 10)
    k.cyl(0, 3.92, 0, 0.06, 0.03, 0.06, steel, 10)
    for (const yaw of faces)
      k.at(0, 0, 0, yaw, () => {
        if (second) {
          k.box(0, 3.05, 0.065, 0.65, 0.072, 0.052, steel)
          head(k, -0.261, main)
          head(k, 0.261, second)
        } else head(k, 0, main)
      })
  })
}

export function signal(k: Kit, at: Vec2, faces: number[], go: boolean) {
  signalPost(k, at, faces, go ? 'go' : 'stop')
  stand(k, at, (faces[0] ?? 0) + Math.PI / 2, () => {
    k.box(0, 1.06, 0.09, 0.15, 0.32, 0.1, 'enamel:#e0a81c')
    k.box(0, 1.13, 0.146, 0.1, 0.1, 0.012, dark)
  })
}

/** Garden wall of 115: brick piers, and between them a top that dips in a shallow curve. */
export function scallopedWall(k: Kit, line: Vec2[], high: number) {
  const brick = coat('brick:#7b5a4b').tint,
    edge = coat('brick:#6b5347').tint,
    half = 0.11,
    low = high - 0.3
  along(k, line, 2.35, (size, _, last) => {
    const n = 8,
      at = (i: number): [number, number] => {
        const t = (2 * i) / n - 1
        return [(t * (size - 0.3)) / 2, low + (high - low) * t * t]
      }
    for (let i = 0; i < n; i++) {
      const [[a, h], [b, g]] = [at(i), at(i + 1)]
      for (const s of both) {
        const [l, r, m, o] = s > 0 ? [a, b, h, g] : [b, a, g, h]
        k.tri([l, -0.3, s * half], [r, -0.3, s * half], [r, o, s * half], brick)
        k.tri([l, -0.3, s * half], [r, o, s * half], [l, m, s * half], brick)
      }
      const tilt = Math.atan2(g - h, b - a)
      k.box((a + b) / 2, (h + g) / 2 + 0.02, 0, Math.hypot(b - a, g - h) + 0.02, 0.07, 0.26, edge, 0, 0, tilt)
    }
    for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
      k.box(x, high / 2 - 0.1, 0, 0.34, high + 0.32, 0.34, brick)
      k.box(x, high + 0.09, 0, 0.4, 0.07, 0.4, edge)
    }
  })
}

/** Flat dormer in a hipped slope. Its lower part lies inside the roof. */
export function tiledDormer(k: Kit, { at, yaw, foot, top, wide, deep }: typeof dormer) {
  const tile = coat('tile:#934d38').tint,
    white = '#efeee8',
    mid = (foot + 0.42 + top) / 2,
    high = top - foot - 0.62
  stand(k, at, yaw, () => {
    k.box(0, (foot + top) / 2, -deep / 2, wide, top - foot, deep, tile)
    k.box(0, top + 0.05, 0.08 - deep / 2, wide + 0.24, 0.1, deep + 0.2, '#4b4744')
    k.box(0, mid, 0.02, wide - 0.6, high, 0.05, white)
    for (const s of both)
      k.box((s * (wide - 0.66)) / 4, mid, 0.05, (wide - 0.86) / 2, high - 0.14, 0.02, 'glass:#8d9aa0')
  })
}

/** Glazed shelter with its back to the railings and a lit poster in the far end, open to the road. */
export function shelter(k: Kit, at: Vec2, yaw: number) {
  const { wide, deep, high } = shelterSize,
    frame = 'metal:#565d5b',
    glass = 'plateGlass:#c1d6d0',
    [l, r, b, f] = [-wide / 2, wide / 2, -deep / 2, deep / 2]
  stand(k, at, yaw, () => {
    for (const x of [l, -wide / 6, wide / 6, r]) k.box(x, high / 2, b, 0.06, high, 0.06, frame)
    for (const x of [l, r]) k.box(x, high / 2, f - 0.35, 0.06, high, 0.06, frame)
    // Three panes behind and one at the near end, a hand above the ground.
    for (let i = 0; i < 3; i++) k.box(l + (wide / 3) * (i + 0.5), 1.2, b, wide / 3 - 0.08, 1.9, 0.012, glass)
    k.box(l, 1.2, (b + f - 0.35) / 2, 0.012, 1.9, deep - 0.45, glass)
    for (const y of [0.22, 2.17]) k.box(0, y, b, wide, 0.05, 0.05, frame)
    // The poster fills the other end.
    k.box(r, 1.2, (b + f - 0.35) / 2, 0.14, 2, deep - 0.36, frame)
    for (const s of both) k.box(r + s * 0.074, 1.28, (b + f - 0.35) / 2, 0.012, 1.68, deep - 0.56, '#d9d3bf')
    for (const s of both) k.box(r + s * 0.082, 1.5, (b + f - 0.35) / 2, 0.006, 0.6, deep - 0.7, '#4f6f86')
    k.box(-0.3, 0.52, b + 0.3, wide - 1.2, 0.05, 0.26, '#3d7a55')
    for (const x of [-1.2, 0.6]) k.box(x, 0.27, b + 0.24, 0.05, 0.54, 0.05, frame)
    k.box(0, high + 0.05, 0.05, wide + 0.3, 0.14, deep + 0.3, '#8f9a91')
    k.box(0, high + 0.13, 0.05, wide + 0.16, 0.03, deep + 0.16, '#a9b0a8')
    // Flag of the stop on the roof.
    k.box(r - 0.35, high + 0.45, 0.35, 0.05, 0.7, 0.05, frame)
    k.box(r - 0.35, high + 0.62, 0.35, 0.03, 0.55, 0.42, white)
    for (const s of both) k.box(r - 0.35 + s * 0.018, high + 0.7, 0.35, 0.006, 0.2, 0.34, '#27466f')
  })
}

/** Black litter bin with a hood over its openings and gilt bands. */
export function parkBin(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.box(0, 0.5, 0, 0.5, 1, 0.5, iron)
    k.box(0, 1.03, 0, 0.56, 0.08, 0.56, iron, 0.02)
    k.box(0, 1.2, 0, 0.5, 0.05, 0.5, iron)
    for (const x of both) for (const z of both) k.box(x * 0.22, 1.12, z * 0.22, 0.05, 0.14, 0.05, iron)
    for (const y of [0.1, 0.92]) k.box(0, y, 0, 0.515, 0.022, 0.515, 'metal:#a68b4c')
  })
}

/** Cast piers with a ball on top, and a pair of light gates that stand open to the inside. */
export function parkGate(k: Kit, ends: [Vec2, Vec2], inside: number) {
  for (const [i, at] of ends.entries()) {
    const s = i ? -1 : 1
    stand(k, at, inside, () => {
      k.box(0, 0.75, 0, gatePier, 1.56, gatePier, iron)
      k.box(0, 0.14, 0, gatePier + 0.08, 0.32, gatePier + 0.08, iron)
      k.box(0, 1.5, 0, gatePier + 0.07, 0.07, gatePier + 0.07, iron)
      k.ball(0, 1.66, 0, 0.1, 0.12, 0.1, iron)
      // The leaf is turned back along the path.
      k.at(s * 0.06, 0, 0, Math.PI / 2, () => {
        const long = 1.75
        for (const y of [0.14, 0.62, 1.16]) k.box(-long / 2 - 0.12, y, 0, long, 0.04, 0.03, iron)
        for (let j = 0; j <= 14; j++) {
          const end = j === 0 || j === 14
          k.box(
            -0.12 - (long * j) / 14,
            0.66,
            0,
            end ? 0.045 : 0.018,
            1.14 + (end ? 0.08 : 0),
            end ? 0.045 : 0.018,
            iron
          )
        }
      })
    })
  }
}

/** Notice board on two legs with a dozen small sheets. No text of them is legible in the photograph. */
export function noticeBoard(k: Kit, at: Vec2, yaw: number) {
  stand(k, at, yaw, () => {
    k.box(0, 0.5, -0.03, 0.14, 1.1, 0.08, '#6a6256')
    k.box(0, 1.45, 0, 1.02, 1.5, 0.09, '#dfdfd8')
    k.box(0, 1.45, 0.047, 0.92, 1.4, 0.006, '#2d3436')
    const sheets = ['#c9b27a', '#dedad0', '#a9503e', '#e4e1d4', '#5d7f8e', '#d3cf9a']
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        k.box(
          -0.3 + i * 0.3,
          1.9 - j * 0.43,
          0.055,
          0.25,
          0.34 - ((i + j) % 2) * 0.05,
          0.006,
          sheets[(i * 2 + j * 3) % 6]
        )
  })
}

/** White line across half of the road, from one distance beside its axis to another. */
export function across(k: Kit, axis: Vec2[], s: number, [from, to]: Vec2, wide = 0.3) {
  stripe(k, [offset(axis, s, 0), offset(axis, s, 1)], [from, to], 0, { wide, y: 0.001 })
}
/** Zigzag beside a kerb or in the middle of the road before a crossing. */
export function zigzag(k: Kit, axis: Vec2[], [from, to]: Vec2, r: number) {
  const n = Math.round((to - from) / 2)
  const line = Array.from({ length: n + 1 }, (_, i) =>
    offset(axis, from + ((to - from) * i) / n, r + (i % 2 ? 0.2 : -0.2))
  )
  terrain(k, () => {
    for (let i = 1; i < line.length; i++) {
      const [a, b] = [line[i - 1], line[i]],
        d = Math.hypot(b[0] - a[0], b[1] - a[1]),
        [u, v] = [((a[1] - b[1]) / d) * 0.05, ((b[0] - a[0]) / d) * 0.05]
      const p = [
        [a[0] - u, a[1] - v],
        [b[0] - u, b[1] - v],
        [b[0] + u, b[1] + v],
        [a[0] + u, a[1] + v],
      ].map(([x, z]): [number, number, number] => [x, -0.003, z])
      k.tri(p[0], p[2], p[1], 'marking:#dcdacf')
      k.tri(p[0], p[3], p[2], 'marking:#dcdacf')
    }
  })
}
/** Red surface of a cycle lane or a waiting box, 4 mm over the road. */
export function redSurface(k: Kit, axis: Vec2[], [from, to]: Vec2, [near, far]: Vec2) {
  stripe(k, axis, [from, to], (near + far) / 2, { wide: far - near, finish: 'asphalt:#a9675a', y: -0.005 })
}
