import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { fin, lintel, seventies } from './northTerrace'
import { beds, stub, thirtyFive, thirtyThree } from './parsonagePlan'
import { black, darkSlate, elevation, land, mansard, pipe, plainDoor, stand, tilted, yardWall, type Pane } from './parsonageParts' // prettier-ignore
import { coat, onWall, panel, type Look } from './causewayParts' // prettier-ignore
import { shrub } from './placeParts'

// 33 and 35 Parsonage Street, of the same years and bricks as the end of North Terrace.
const look: Look = seventies,
  pale = coat('gault:#c4b184')
const brown = '#6b4229'

/** No. 33: windows beside dark boards, a square one round the corner and a slated top. */
export function mansardHouse(k: Kit, b: Feature) {
  const g = land(k, b, thirtyThree),
    [w, deep] = [5, 10.3],
    top = 5.9
  stand(k, thirtyThree, g(2.5, -0.4), () => {
    // Windows stand at the right end of their openings.
    elevation(k, [0, 0], [w, 0], top, look, {
      base: -1,
      panes: [
        { x: 3.9, w: 1.35, low: 0.8, top: 2.15, lights: [1, 1] },
        { x: 3.9, w: 1.35, low: 3.45, top: 4.95, lights: [1, 1] },
      ],
      doors: [{ x: 1.2, w: 0.95, foot: 0.06, top: 2.2, deep: 0.5 }],
      more: () => {
        for (const [y, h] of [[1.475, 1.35], [4.2, 1.5]]) { // prettier-ignore
          k.box(2.72, y, 0.012, 0.95, h, 0.04, '#33302c')
          for (let i = 1; i < 7; i++) k.box(2.245 + i * 0.136, y, 0.034, 0.012, h, 0.01, '#1d1b19')
        }
        lintel(k, 3.4, 2.17, 2.6)
        lintel(k, 3.4, 4.97, 2.6)
        plainDoor(k, 1.2, 0.95, 0.06, 2.2, brown, { z: -0.44, boards: 6, pane: [0.6, 0.84] })
        k.box(4.86, 2.85, 0.06, 0.12, 0.26, 0.14, '#dcdad3')
        fin(k, 0.1, top, 0.42)
      },
    })
    elevation(k, [w, 0], [w, deep], top, look, {
      base: -1,
      panes: [{ x: 2.5, w: 1.15, low: 3.35, top: 4.5, t: 0.1 }],
      more: (l) => {
        // The bricks on edge below the slates.
        panel(k, 0, l, top - 0.12, top, 0.012, { ...look.red, turn: Math.PI / 2 })
      },
    })
    elevation(k, [w, deep], [0, deep], top, look, {
      base: -1,
      panes: [
        { x: 2.5, w: 2.9, low: 3.4, top: 4.9, lights: [1, 1, 1, 1] },
        { x: 2.5, w: 2.7, low: 0.15, top: 2.2, lights: [1, 1, 1] },
      ],
      more: () => {
        lintel(k, 2.5, 2.22, 3.6)
        lintel(k, 2.5, 4.92, 3.6)
      },
    })
    elevation(k, [0, deep], [0, 0], top, look, { base: -1 })
    mansard(k, [0, w], [0, deep], [top, 8.2], { front: 0.85, right: 0.35, back: 0.85 }, darkSlate)
    onWall(k, [0, 0], [w, 0], () => tilted(k, 2.9, 1.7, [6.15, 7.75], top, 0.85 / 2.3, [1, 1]))
    onWall(k, [w, deep], [0, deep], () => tilted(k, 2.5, 2, [6.15, 7.75], top, 0.85 / 2.3, [1, 1]))
    for (const v of [3.6, 6.6]) k.cyl(3.9, 8.45, -v, 0.07, 0.07, 0.6, '#6b7073', 10)
  })
  if (k.scope === 'building') return
  stand(k, thirtyThree, 0, () => {
    for (const { u, v, size, tint } of beds) shrub(k, u, -v, size, tint)
  })
}

/** Bricks which stand out by turns along a corner. */
function toothed(k: Kit, x: number, side: number, low: number, high: number) {
  for (let y = low, i = 0; y < high; y += 0.15, i++)
    if (i % 2) k.box(x + side * 0.09, y + 0.0375, 0.004, 0.18, 0.075, 0.07, i % 4 === 1 ? pale.tint : look.brick.tint)
}

/** No. 35: a lower part with a cut corner before the main house, and the door beside it. */
export function cornerHouse(k: Kit, b: Feature) {
  const g = land(k, b, thirtyFive),
    lift = g(3, -0.4),
    [w, deep] = [5.92, 12.8],
    set = 3.4,
    cut = 1.35,
    [low, high] = [5.4, 6]
  // The top of the low part climbs to the north.
  const at = (u: number) => low + ((high - low) * u) / w
  stand(k, thirtyFive, lift, () => {
    elevation(k, [0, 0], [w - cut, 0], [[0, low], [w - cut, at(w - cut)]], look, { // prettier-ignore
      base: -1,
      panes: [
        { x: 3.35, w: 1.2, low: 1.05, top: 2.25, lights: [1, 1] },
        { x: 3.35, w: 1.2, low: 4.4, top: 5.1, lights: [1, 1] },
      ],
      doors: [{ x: 1.2, w: 0.92, foot: 0.1, top: 2.2, deep: 0.22 }],
      more: (l) => {
        for (const y of [2.25, 5.1]) panel(k, 2.65, 4.05, y, y + 0.11, 0.013, { ...pale, turn: Math.PI / 2 })
        // Blocked opening beside the upper window, and the thin joint of the floor.
        panel(k, 1.1, 2.2, 4.4, 5.05, 0.008, coat('gault:#9f835a'))
        k.box(l / 2, 3.12, 0.004, l, 0.05, 0.02, '#d5c9a8')
        plainDoor(k, 1.2, 0.92, 0.1, 2.2, brown, { z: -0.16, frame: '#4e3020', boards: 6 })
        k.box(2, 1.55, 0.05, 0.22, 0.34, 0.12, '#e4e2dc')
        // Hood of lead, bent over the door.
        for (let i = 0; i < 6; i++) {
          const t = (i + 0.5) / 6 - 0.5
          k.box(1.2 + t * 1.3, 2.52 - t * t * 0.75, 0.34, 0.24, 0.05, 0.72, '#6f767a', 0, 0, -t * 1.2)
        }
        for (const s of [-1, 1]) k.box(1.2 + s * 0.6, 2.22, 0.2, 0.05, 0.3, 0.4, '#e6e3da')
        toothed(k, l, -1, 0, at(w - cut) - 0.3)
        pipe(k, l - 0.32, at(w - cut) - 0.1, -0.2)
      },
    })
    elevation(k, [w - cut, 0], [w, cut], [[0, at(w - cut)], [Math.SQRT2 * cut, high]], look, { // prettier-ignore
      base: -1,
      panes: [{ x: 0.98, w: 0.72, low: 3.5, top: 5.3, t: 0.09 }],
      more: (l) => {
        panel(k, 0.5, 1.46, 5.3, 5.42, 0.013, { ...pale, turn: Math.PI / 2 })
        k.box(l / 2, 3.12, 0.004, l, 0.05, 0.02, '#d5c9a8')
        for (const s of [-1, 1]) {
          k.box(0.98 + s * 0.29, 0.78, 0.09, 0.42, 0.56, 0.18, '#dedcd6')
          k.box(0.98 + s * 0.29, 0.25, 0.06, 0.05, 0.5, 0.05, '#c9c7c0')
        }
        toothed(k, 0, 1, 0, high - 0.4)
        toothed(k, l, -1, 0, high - 0.3)
      },
    })
    elevation(k, [w, cut], [w, set], high, look, { base: -1 })
    const roofing: Vec2[] = [[0, 0], [w - cut, 0], [w, cut], [w, set], [0, set]] // prettier-ignore
    k.at(0, 0, 0, 0, () => {
      // A single slope, a little below the edge of the walls.
      for (let i = 2; i < roofing.length; i++) {
        const P = ([u, v]: Vec2): [number, number, number] => [u, at(u) - 0.06, -v]
        const [p, q, r] = [P(roofing[0]), P(roofing[i - 1]), P(roofing[i])]
        k.tri(p, q, r, '#5d6164')
      }
    })
    for (const [p, q] of [[roofing[0], roofing[1]], [roofing[1], roofing[2]], [roofing[2], roofing[3]]]) onWall(k, p, q, (l) => k.box(l / 2, (at(p[0]) + at(q[0])) / 2 + 0.03, 0.02, l + 0.08, 0.11, 0.2, black, 0, 0, Math.atan2(at(q[0]) - at(p[0]), l))) // prettier-ignore
    elevation(k, [0, set], [0, 0], [[0, low], [set, low]], look, { base: -1 }) // prettier-ignore
    // Main house behind.
    const wide = (x: number, l: number, y: number, Y: number, n: number): Pane => ({ x, w: l, low: y, top: Y, lights: Array(n).fill(1) }) // prettier-ignore
    elevation(k, [0, set], [w, set], 5.9, look, { base: 5 })
    elevation(k, [w, set], [w, deep], 5.9, look, {
      base: -1,
      panes: [wide(5.6, 0.7, 3.7, 4.6, 1)],
      more: (l) => panel(k, 0, l, 5.78, 5.9, 0.012, { ...look.red, turn: Math.PI / 2 }),
    })
    elevation(k, [w, deep], [0, deep], 5.9, look, {
      base: -1,
      panes: [wide(1.35, 1.35, 0.8, 2.15, 2), wide(4.9, 0.7, 1.1, 2.15, 1), wide(2.9, 3, 3.5, 4.9, 4)],
      doors: [{ x: 3.4, w: 0.92, foot: 0.06, top: 2.15, deep: 0.2 }],
      more: (l) => {
        plainDoor(k, 3.4, 0.92, 0.06, 2.15, '#a9c4b4', { z: -0.14, pane: [0.5, 0.92] })
        lintel(k, l / 2, 2.17, l - 0.5)
        lintel(k, l / 2, 4.92, l - 0.5)
        for (const x of [0.12, l - 0.12]) fin(k, x, 5.9)
      },
    })
    elevation(k, [0, deep], [0, set], 5.9, look, { base: -1 })
    mansard(k, [0, w], [set, deep], [5.9, 8.3], { front: 0.9, back: 0.9 }, darkSlate)
    onWall(k, [0, set], [w, set], () => {
      for (const x of [1.65, 4.1]) tilted(k, x, 1.25, [6.25, 7.8], 5.9, 0.9 / 2.4)
    })
    onWall(k, [w, deep], [0, deep], () => {
      for (const x of [1.7, 4.2]) tilted(k, x, 1.3, [6.25, 7.8], 5.9, 0.9 / 2.4)
    })
  })
  if (k.scope === 'building') return
  // Stub wall beside the steps to the door.
  stand(k, thirtyFive, 0, () => yardWall(k, stub, g, (u, v) => g(u, v) + 1.12, look.brick, '#a79f8f'))
}
