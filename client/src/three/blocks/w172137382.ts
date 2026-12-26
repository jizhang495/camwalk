import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  coat,
  ground,
  on,
  panel,
  roof,
  slope,
  stack,
  wall,
  brickHead as soldier,
  type Light,
  type Look,
} from '../regional/defrevilleParts'
import { rust as warm, sited, slates } from '../regional/napierParts'
import { arch, cottage, end, lane, room, row, yards } from '../regional/napierPlan'
import type { BuildingDetail } from './types'

// The east side of Napier Street from Tredgold Lane to the Tea House.
//
// Seen: https://www.geograph.org.uk/photo/4363321 (11 February 2015), the whole row from the
// north: the boarded bridge over the lane with its half-round window and red brick, the cream
// cottages with the arch, and the brick house beyond them.
// https://www.geograph.org.uk/photo/2126506 (6 February 2010), the arch, its doors and the setts.
// https://www.geograph.org.uk/photo/744038 (30 March 2008), the passage from inside.
// https://www.geograph.org.uk/photo/8142784 (22 July 2025), the white south gable and its stack.
// Measured: eaves and ridges in the Environment Agency 1 m survey of 11 December 2019.
// Estimates: the first two cottages, the rooms beside the lane, every rear wall, and glass in
// place of the boards of 2015. The state of the bridge today is not verified.
const buff = coat('gault:#b09c78'),
  cream = coat('painted:#e6d9a8'),
  brown = coat('gault:#a08f6e'),
  whitewash = coat('painted:#e9e7dd'),
  dark = '#3b3a38',
  frame = '#eceae2',
  sage = '#4c4a42'
const creamLook: Look = { brick: cream, red: buff, stone: '#c9bd93', frame: sage },
  brownLook: Look = { brick: brown, red: brown, stone: '#e7e4da', frame },
  plainLook: Look = { brick: buff, red: warm, stone: warm.tint, frame: '#5b5a55' }
const ridge = '#55575a'

/** Upper wall of the bridge, with its half-round window in a red ring. */
function bridge(k: Kit) {
  const top = 5.25,
    foot = lane.high,
    x = 4.25,
    y = 3.02,
    r = 1.75,
    n = 18
  on(k, [0, 0], [cottage.from, 0], (w) => {
    panel(k, 0, w, foot, y, 0.02, warm)
    panel(k, 0, x - r, y, top, 0, buff)
    panel(k, x + r, w, y, top, 0, buff)
    // Brick above the arch, in upright strips.
    for (let i = 0; i < n; i++) {
      const [a, b] = [i, i + 1].map((j) => Math.PI * (1 - j / n)),
        p: Vec2 = [x + r * Math.cos(a), y + r * Math.sin(a)],
        q: Vec2 = [x + r * Math.cos(b), y + r * Math.sin(b)]
      k.tri([...p, 0], [...q, 0], [q[0], top, 0], buff.tint)
      k.tri([...p, 0], [q[0], top, 0], [p[0], top, 0], buff.tint)
      // Glass, the soffit of the ring and its bricks.
      k.tri([x, y, -0.18], [...q, -0.18], [...p, -0.18], 'glass:#53616b')
      k.tri([...p, 0], [...p, -0.18], [...q, -0.18], warm.tint)
      k.tri([...p, 0], [...q, -0.18], [...q, 0], warm.tint)
      const m = (a + b) / 2
      k.box(x + (r + 0.13) * Math.cos(m), y + (r + 0.13) * Math.sin(m), 0.02, 0.33, 0.27, 0.07, warm.tint, 0, 0, m - Math.PI / 2) // prettier-ignore
    }
    for (const s of [-1, 1]) k.box(x + s * 0.42, y + 0.82, -0.12, 0.09, 1.66, 0.1, '#5b5a55')
    k.box(x, y + 0.03, -0.12, 2 * r, 0.09, 0.1, '#5b5a55')
    // Tall narrow window at the north end.
    k.box(0.85, 4.05, 0.02, 0.95, 2.1, 0.05, warm.tint)
    k.box(0.85, 4.05, 0.035, 0.72, 1.86, 0.05, '#5b5a55')
    k.box(0.85, 4.05, 0.05, 0.6, 1.74, 0.04, 'glass:#4a5660')
    k.box(w / 2, foot + 0.06, 0.03, w, 0.14, 0.1, warm.tint)
  })
  // Underside, then the closed room beside the lane.
  k.box(cottage.from / 2, foot + 0.03, -lane.deep / 2, cottage.from - 0.02, 0.06, lane.deep - 0.04, '#cfc8b8')
  k.box(0.26, foot / 2, -0.2, 0.36, foot, 0.36, warm.tint)
  k.box(lane.to + 0.2, foot / 2, -0.24, 0.42, foot, 0.42, warm.tint)
  wall(k, [lane.to, room.front], [room.to, room.front], foot, plainLook, { lights: [{ x: 1, w: 1.3, low: 0.5, top: 2.1, panes: [2, 1] }] }) // prettier-ignore
  wall(k, [room.to, room.front], [room.to, 0], foot, plainLook)
  wall(k, [room.to, 0], [cottage.from, 0], foot, { ...plainLook, brick: warm }, { lights: [{ x: 0.95, w: 1.15, low: 0.75, top: 2.15, panes: [2, 1] }] }) // prettier-ignore
  wall(k, [lane.to, lane.deep], [lane.to, room.front], foot, plainLook)
  wall(k, [0, lane.deep], [0, 0], [[0, 5.1], [lane.deep / 2, 7.75], [lane.deep, 5.25]], plainLook, { base: foot }) // prettier-ignore
  wall(k, [cottage.from, lane.deep], [0, lane.deep], 5.1, plainLook, {
    base: foot,
    lights: [1.8, 5.4].map((x): Light => ({ x, w: 1.1, low: 3.4, top: 4.7, panes: [2, 1] })),
  })
  wall(k, [cottage.from, lane.deep], [lane.to, lane.deep], foot, plainLook)
}

const door = (k: Kit, x: number, paint: string) => {
  k.box(x, 1.05, 0.0, 1.0, 2.1, 0.07, sage)
  k.box(x, 1.03, 0.03, 0.84, 1.98, 0.05, paint)
  for (const [
    u,
    y,
    h,
  ] of [[-0.19, 1.45, 0.72], [0.19, 1.45, 0.72], [-0.19, 0.5, 0.62], [0.19, 0.5, 0.62]] as const) // prettier-ignore
    k.box(x + u, y, 0.056, 0.27, h, 0.02, paint)
  k.box(x, 0.93, 0.07, 0.24, 0.05, 0.02, '#b79a55')
  k.box(x + 0.33, 1.05, 0.08, 0.05, 0.1, 0.05, '#b79a55')
  soldier(k, x, 2.12, 1.05, buff)
}

function cottages(k: Kit) {
  const { from, step, house, deep } = cottage
  const low = 5.55,
    high = 5.95
  const pair = (x: number, w = 0.85): Light[] => [{ x, w, low: 0.95, top: 2.15, panes: [2, 1], head: 'brick' }]
  // Painted fronts. The arch is open, so its wall starts over the crown.
  wall(k, [from, 0], [step, 0], low, creamLook, {
    lights: [
      ...pair(3.0),
      ...pair(5.3),
      ...pair(7.7),
      { x: 2.9, w: 0.8, low: 3.35, top: 4.65, panes: [2, 1], head: 'none' },
      { x: 5.4, w: 0.8, low: 3.35, top: 4.65, panes: [2, 1], head: 'none' },
      { x: 7.7, w: 0.8, low: 3.35, top: 4.65, panes: [2, 1], head: 'none' },
    ],
    more: () => {
      door(k, 1.5, '#38453f')
      door(k, 8.85, '#2c2522')
    },
  })
  const wide = arch.to - arch.from,
    mid = (arch.from + arch.to) / 2,
    n = 12
  const curve = (x: number) => arch.spring + (arch.crown - arch.spring) * (1 - ((2 * x) / wide) ** 2)
  const front = (a: Vec2, b: Vec2, tops: number, paint: typeof cream, voussoirs: boolean) => {
    on(k, a, b, (w) => {
      panel(k, 0, w, arch.crown, tops, 0, paint)
      for (let i = 0; i < n; i++) {
        const [p, q] = [i, i + 1].map((j) => (j / n - 0.5) * wide)
        k.tri([w / 2 + p, curve(p), 0], [w / 2 + q, curve(q), 0], [w / 2 + q, arch.crown, 0], paint.tint)
        k.tri([w / 2 + p, curve(p), 0], [w / 2 + q, arch.crown, 0], [w / 2 + p, arch.crown, 0], paint.tint)
        // Underside of the arch, one brick deep.
        k.tri([w / 2 + q, curve(q), 0], [w / 2 + p, curve(p), 0], [w / 2 + p, curve(p), -0.3], buff.tint)
        k.tri([w / 2 + q, curve(q), 0], [w / 2 + p, curve(p), -0.3], [w / 2 + q, curve(q), -0.3], buff.tint)
      }
      if (!voussoirs) return
      const rings = 34
      for (let i = 0; i < rings; i++) {
        const x = ((i + 0.5) / rings - 0.5) * (wide + 0.12),
          lean = (x / wide) * 0.5
        k.box(w / 2 + x + lean * 0.15, curve(Math.min(wide / 2, Math.abs(x))) + 0.15, 0.012, 0.068, 0.3, 0.04, i % 3 ? buff.tint : brown.tint, 0, 0, -lean) // prettier-ignore
      }
    })
  }
  front([arch.from, 0], [arch.to, 0], high, cream, true)
  front([arch.to, arch.deep], [arch.from, arch.deep], 5.9, buff, false)
  on(k, [arch.from, 0], [arch.to, 0], (w) => {
    k.box(w / 2, 4.0, -0.06, 0.95, 1.35, 0.14, sage)
    k.box(w / 2, 4.0, 0.0, 0.8, 1.2, 0.06, 'glass:#46525c')
    for (const [x, y, a, h] of [[0, 4.0, 0.78, 0.05], [0, 4.0, 0.05, 1.2]] as const) k.box(w / 2 + x, y, 0.03, a, h, 0.04, sage) // prettier-ignore
    // Planted window box on two brackets.
    k.box(w / 2, 3.2, 0.14, 1.05, 0.2, 0.24, '#2f4a3f')
    k.box(w / 2, 3.33, 0.14, 0.95, 0.14, 0.2, '#4d6b3a')
    for (const s of [-1, 1])
      k.rod(w / 2 + s * 0.42, 2.85, 0.03, w / 2 + s * 0.42, 3.1, 0.22, 0.012, '#25282a', 5)
  })
  // The passage: white walls and a boarded ceiling.
  for (const [
    a,
    b,
  ] of [
    [[arch.from, 0], [arch.from, arch.deep]],
    [[arch.to, arch.deep], [arch.to, 0]],
  ] as [Vec2, Vec2][]) // prettier-ignore
    wall(k, a, b, arch.ceiling, { ...creamLook, brick: whitewash })
  k.box(mid, arch.ceiling + 0.02, -arch.deep / 2, wide, 0.05, arch.deep - 0.6, 'matte:#7a5138')
  for (let i = 1; i < 14; i++)
    k.box(mid, arch.ceiling - 0.007, -0.3 - i * 0.67, wide, 0.006, 0.02, 'matte:#4f3424')
  wall(k, [step, 0], [arch.from, 0], high, creamLook)
  wall(k, [step, 0.02], [step + 0.15, 0.02], high, creamLook)
  wall(k, [arch.to, 0], [house, 0], high, creamLook, {
    lights: [...pair(2.02), { x: 1.7, w: 0.8, low: 3.4, top: 4.75, panes: [2, 1], head: 'none' }],
    more: () => door(k, 0.72, '#5b1f26'),
  })
  // The brick house at the end, white joinery and a lintel over each opening.
  wall(k, [house, 0], [end, 0], high, brownLook, {
    lights: [1.35, 4.15, 7.75].flatMap((x): Light[] => [
      { x, w: 0.98, low: 0.8, top: 2.3, panes: [2, 1] },
      { x, w: 0.95, low: 3.5, top: 4.95, panes: [2, 1] },
    ]),
    more: () => {
      for (const [x, paint] of [
        [2.75, '#e4e2da'],
        [6.3, '#2f4a63'],
      ] as const) {
        // prettier-ignore
        k.box(x, 1.12, 0.0, 1.02, 2.24, 0.07, frame)
        k.box(x, 1.02, 0.03, 0.84, 1.98, 0.05, paint)
        k.box(x, 2.12, 0.03, 0.84, 0.16, 0.04, 'glass:#46525c')
        k.box(x, 2.38, 0.012, 1.3, 0.22, 0.05, brownLook.stone)
        for (const y of [0.55, 1.45]) k.box(x, y, 0.058, 0.6, 0.62, 0.02, paint)
        k.box(x + 0.33, 1.05, 0.08, 0.05, 0.1, 0.05, '#b79a55')
      }
      k.rod(5.35, 0, 0.08, 5.35, 5.85, 0.08, 0.045, '#2b2d2f', 6)
    },
  })
  // White south gable to the forecourt of the Tea House.
  wall(k, [end, 0], [end, arch.deep], [[0, high], [4.6, 7.75], [arch.deep, 5.9]], { brick: whitewash, red: whitewash, stone: '#dedcd2', frame }, { lights: [{ x: 6.4, w: 0.75, low: 3.3, top: 4.4, panes: [2, 1], head: 'none' }] }) // prettier-ignore
  // Rear walls.
  wall(k, [end, arch.deep], [arch.to, arch.deep], 5.9, plainLook, {
    lights: [1.6, 5.2, 9].flatMap((x): Light[] => [
      { x, w: 1, low: 0.9, top: 2.2, panes: [2, 1], head: 'brick' },
      { x, w: 0.95, low: 3.4, top: 4.6, panes: [2, 1], head: 'brick' },
    ]),
  })
  wall(k, [arch.from, arch.deep], [step, arch.deep], 5.9, plainLook)
  wall(k, [step, arch.deep], [step, deep], 6.9, plainLook)
  wall(k, [step, deep], [step, 0], [[0, 6.85], [2.7, 7.75], [deep, high]], plainLook, { base: 5 }) // prettier-ignore
  wall(k, [step, deep], [from, deep], 5.15, plainLook, {
    lights: [1.8, 4.6, 7.4].map(
      (x): Light => ({ x, w: 0.95, low: 3.2, top: 4.4, panes: [2, 1], head: 'brick' })
    ),
  })
  for (const { u, to } of yards) {
    wall(k, [u[0], to], [u[0], deep], 2.6, plainLook)
    wall(k, [u[1], deep], [u[1], to], 2.6, plainLook)
    wall(k, [u[1], to], [u[0], to], 2.6, plainLook, { lights: [{ x: 1.4, w: 1, low: 1, top: 2, panes: [2, 1], head: 'brick' }] }) // prettier-ignore
    slope(k, [[u[0] - 0.1, 2.58, -to - 0.15], [u[1] + 0.1, 2.58, -to - 0.15], [u[1] + 0.1, 3.1, -deep], [u[0] - 0.1, 3.1, -deep]], slates) // prettier-ignore
    for (const i of [0, 1]) {
      const x = u[i]
      on(k, i ? [x, deep] : [x, to], i ? [x, to] : [x, deep], (w) => {
        const [a, b] = i ? [3.08, 2.58] : [2.58, 3.08]
        k.tri([0, 2.58, 0], [w, 2.58, 0], i ? [0, a, 0] : [w, b, 0], buff.tint)
      })
    }
  }
}

function roofs(k: Kit) {
  const { from, step, deep } = cottage
  const common = { cover: slates, board: dark, gutter: '#2b2d2f' as const }
  roof(k, { ...common, u: [0, from], v: [0, lane.deep], along: 'u', eaves: [5.25, 5.1], ridge: 7.75, ends: ['plain', 'plain'], over: 0.16 }) // prettier-ignore
  roof(k, { ...common, u: [from, step], v: [0, deep], along: 'u', eaves: [5.55, 5.15], ridge: 6.45, ends: ['plain', 'plain'], over: 0.16 }) // prettier-ignore
  roof(k, { ...common, u: [step, end], v: [0, arch.deep], along: 'u', eaves: [5.95, 5.9], ridge: 7.75, at: 4.6, ends: ['plain', 'plain'], over: 0.16 }) // prettier-ignore
  // The end of the higher roof over the lower one.
  wall(k, [from, 0], [from, lane.deep], [[0, 5.25], [lane.deep / 2, 7.75], [lane.deep, 5.1]], plainLook, { base: 4.9 }) // prettier-ignore
  for (const [
    a,
    b,
    v,
    y,
  ] of [[0, from, lane.deep / 2, 7.77], [from, step, deep / 2, 6.47], [step, end, 4.6, 7.77]] as const) // prettier-ignore
    k.rod(a, y, -v, b, y, -v, 0.09, ridge, 6)
  const brick = brown
  stack(k, { u: [end - 0.72, end - 0.02], v: [2.3, 3.5], foot: 6.2, top: 9.1, brick, pots: 3, flare: 0.1, tint: '#b99b72' }) // prettier-ignore
  stack(k, { u: [cottage.house - 0.35, cottage.house + 0.35], v: [3.9, 5.3], foot: 7, top: 8.9, brick, pots: 4, flare: 0.1, tint: '#a8674e' }) // prettier-ignore
  stack(k, { u: [step - 5.2, step - 4.6], v: [3, 4.2], foot: 5.8, top: 7.6, brick, pots: 2, flare: 0.08, tint: '#a8674e' }) // prettier-ignore
}

const slabs = 'pavement:#c9c2b0'
/** Paving under the bridge, in the arch and behind the houses. */
function paving(k: Kit) {
  // The lane crosses the pavement level, so no lawn shows at its mouth.
  ground(k, [[-0.2, -1.4], [3.7, -1.4], [3.7, 0], [-0.2, 0]], 'asphalt:#c8c3b7') // prettier-ignore
  ground(k, [[0, 0], [cottage.from, 0], [cottage.from, room.front], [0, room.front]], slabs) // prettier-ignore
  ground(k, [[0, room.front], [lane.to, room.front], [lane.to, 13], [0, 13]], slabs) // prettier-ignore
  ground(k, [[arch.from, 0], [arch.to, 0], [arch.to, arch.deep], [arch.from, arch.deep]], slabs) // prettier-ignore
  ground(k, [[14.9, arch.deep], [end - 0.4, arch.deep], [end - 0.4, 13.2], [14.9, 13.2]], slabs) // prettier-ignore
}

export default {
  id: row.id,
  name: 'Napier Street Cottages',
  view: [1114.6, -401.8, 1121.9, -401, 2.6],
  eaves: 5.9,
  roofRise: 1.8,
  mass: (k) => {
    sited(k, row, () => {
      paving(k)
      bridge(k)
      cottages(k)
      roofs(k)
    })
    return true
  },
} satisfies BuildingDetail
