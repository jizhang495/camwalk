import type { Vec2 } from '../../geo'
import { rigid, terrain, type Kit } from '../kit'
import { clippedHedge } from './clippedHedge'
import { coat, dim } from './homeFinish'
import { parkedCar } from './parking'
import { along, boardFence, gardenWall, hedge, pave, pitched, shrub } from './placeParts'
import { thicket } from './ruralParts'
import { depths, offset, type Edge, type Shed, type Yard } from './yardPlan'

// Painters for the data of yardPlan.ts, in map coordinates.

/** Finish of a wall whose colour is read from a photograph, as in the street files. */
export const masonry = (finish: string) =>
  /^(brick|gault|render|painted|dash)(:|$)/.test(finish) ? coat(finish).tint : finish

/** Upright boards between posts, on both sides of their rails. */
export function palings(k: Kit, line: Vec2[], height: number, tint: string) {
  const tones = [1, 0.92, 1.06, 0.97].map((by) => 'matte:' + dim(tint, by)),
    dark = 'matte:' + dim(tint, 0.62)
  let bay = 0
  along(k, line, 1.83, (size, _, last) => {
    const n = Math.max(2, Math.round(size / 0.155)),
      step = size / n
    k.box(0, height / 2 + 0.02, 0, size, height - 0.12, 0.012, dark)
    k.box(0, 0.09, 0, size, 0.18, 0.05, 'stone:#a8a297')
    for (let i = 0; i < n; i++) {
      const l = i * step - size / 2,
        r = l + step - 0.008,
        finish = tones[(i * 3 + (i >> 2) + bay * 5) % 4]
      for (const side of [-1, 1]) {
        const z = side * (i % 2 ? 0.026 : 0.014),
          [from, to] = side > 0 ? [l, r] : [r, l]
        k.tri([from, 0.17, z], [to, 0.17, z], [to, height, z], finish)
        k.tri([from, 0.17, z], [to, height, z], [from, height, z], finish)
      }
    }
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, height / 2, 0, 0.1, height + 0.12, 0.1, dark)
    bay++
  })
}

/** Iron rails with a bar at the head, on a low wall with a coping. */
export function rails(k: Kit, line: Vec2[], height: number, wall: string, coping: string, low = 0.5, iron = 'enamel:#23282b') {
  gardenWall(k, line, low, wall, coping, 0.23)
  along(k, line, 2, (size) => {
    for (const y of [low + 0.16, height - 0.1]) k.box(0, y, 0, size + 0.01, 0.035, 0.03, iron)
    const n = Math.round(size / 0.125)
    for (let i = 0; i < n; i++)
      k.box(((i + 0.5) / n - 0.5) * size, (low + height) / 2 + 0.03, 0, 0.018, height - low - 0.02, 0.018, iron)
  })
}

export function edge(k: Kit, { kind, line, height, tint, depth = depths[kind], coping, sprays = 4.5 }: Edge) {
  if (kind === 'board') boardFence(k, line, height, tint)
  else if (kind === 'palings') palings(k, line, height, tint)
  else if (kind === 'wall')
    gardenWall(k, line, height, masonry(tint), masonry(coping ?? 'stone:#b8ae9c'), depth - 0.02)
  else if (kind === 'hedge') hedge(k, line, height, depth, tint)
  else if (kind === 'privet') clippedHedge(k, line, height, depth, tint)
  else if (kind === 'leaves') thicket(k, line, depth, height, { sprays, core: [tint, dim(tint, 0.92), dim(tint, 1.08)] })
  else rails(k, line, height, masonry(tint), masonry(coping ?? 'stone:#b8ae9c'))
}

/** Boarded or brick shed with a door, or a greenhouse. */
export function shed(k: Kit, { at: [x, z], yaw, size: [w, d, eaves, ridge], walls, roof, door = '#6d5b46', glass }: Shed) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const wall = masonry(walls),
        timber = walls.startsWith('matte')
      if (glass) {
        const bar = 'metal:#c5cac8',
          base = 0.35
        k.box(0, base / 2 - 0.1, 0, w, base + 0.2, d, masonry('brick:#8d6351'))
        for (const s of [-1, 1]) {
          k.box(0, (base + eaves) / 2, s * (d / 2 - 0.03), w - 0.04, eaves - base, 0.02, 'glass:#8b9ea0')
          k.box(s * (w / 2 - 0.03), (base + eaves) / 2, 0, 0.02, eaves - base, d - 0.04, 'glass:#8b9ea0')
          const pitch = Math.atan2(ridge - eaves, d / 2),
            run = Math.hypot(ridge - eaves, d / 2)
          k.box(0, (ridge + eaves) / 2, (s * d) / 4, w, 0.025, run, 'glass:#93a6a8', s * pitch)
          for (let i = 0; i <= Math.round(w / 0.62); i++) {
            const u = (i / Math.round(w / 0.62) - 0.5) * (w - 0.04)
            k.box(u, (base + eaves) / 2, s * (d / 2 - 0.015), 0.035, eaves - base, 0.04, bar)
            k.box(u, (ridge + eaves) / 2 + 0.015, (s * d) / 4, 0.03, 0.035, run, bar, s * pitch)
          }
        }
        k.box(0, ridge, 0, w + 0.04, 0.05, 0.06, bar)
        return
      }
      const top = ridge > eaves ? eaves + 0.02 : eaves
      k.box(0, top / 2 - 0.15, 0, w, top + 0.3, d, wall)
      if (timber) {
        // Lapped boards cast a line of shade every 15 cm.
        const dark = 'matte:' + dim(walls.split(':')[1], 0.72)
        for (let y = 0.16; y < eaves - 0.05; y += 0.15) k.box(0, y, 0, w + 0.012, 0.014, d + 0.012, dark)
        for (const u of [-1, 1])
          for (const v of [-1, 1]) k.box((u * w) / 2, eaves / 2, (v * d) / 2, 0.07, eaves, 0.07, dark)
      }
      if (ridge > eaves)
        // The gable with the door faces +Z.
        k.at(0, 0, 0, Math.PI / 2, () =>
          pitched(k, { w: d / 2, d: w / 2, eaves, ridge, finish: roof, wall, over: 0.1, verge: 0.08, trim: walls.startsWith('matte') ? walls : '#d8d4c8' })
        )
      else {
        k.box(0, eaves + 0.04, 0, w + 0.16, 0.1, d + 0.16, roof)
        k.box(0, eaves - 0.03, 0, w + 0.1, 0.1, d + 0.1, '#6d655a')
      }
      const high = Math.min(1.85, eaves - 0.12),
        wide = Math.min(0.85, w * 0.5)
      k.box(0, high / 2 + 0.03, d / 2 + 0.012, wide + 0.1, high + 0.05, 0.03, 'matte:' + dim(door, 0.7))
      k.box(0, high / 2 + 0.03, d / 2 + 0.03, wide, high, 0.03, 'matte:' + door)
      for (const y of [0.35, high - 0.3]) k.box(0, y, d / 2 + 0.05, wide - 0.06, 0.09, 0.02, 'matte:' + door)
      k.box(wide * 0.36, high * 0.55, d / 2 + 0.055, 0.03, 0.12, 0.03, 'metal:#4a4c4c')
    })
  )
}

/** Wheeled bin of 240 litres, 1.07 m high. */
export function wheeledBin(k: Kit, x: number, z: number, yaw: number, tint: string) {
  const body = 'matte:' + dim(tint, 0.9)
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      const [w, d] = [0.27, 0.32],
        [u, v] = [0.22, 0.23]
      const low = [[-u, 0.08, v - 0.04], [u, 0.08, v - 0.04], [u, 0.08, -v], [-u, 0.08, -v]] as [number, number, number][]
      const high = [[-w, 0.95, d - 0.04], [w, 0.95, d - 0.04], [w, 0.95, -d], [-w, 0.95, -d]] as [number, number, number][]
      for (let i = 0; i < 4; i++) {
        const j = (i + 1) % 4
        k.tri(low[i], low[j], high[j], body)
        k.tri(low[i], high[j], high[i], body)
      }
      k.box(0, 0.95, -0.02, 0.58, 0.05, 0.68, body)
      k.box(0, 1.01, 0, 0.56, 0.07, 0.66, 'matte:' + tint, 0.05)
      k.box(0, 0.99, -0.37, 0.5, 0.035, 0.04, body)
      for (const s of [-1, 1]) k.cyl(s * 0.24, 0.1, -0.24, 0.1, 0.1, 0.05, 'matte:#202224', 12, 0, 0, Math.PI / 2)
    })
  )
}

export function* paintYard(k: Kit, yard: Yard) {
  for (const { ring, finish, y = -0.032 } of yard.paving ?? []) {
    pave(k, ring, y, masonry(finish))
    yield
  }
  for (const item of yard.edges ?? []) {
    edge(k, item)
    yield
  }
  for (const item of yard.sheds ?? []) {
    shed(k, item)
    yield
  }
  for (const [x, z, size, tint] of yard.shrubs ?? []) shrub(k, x, z, size, tint)
  yield
  for (const { at, yaw, paint, scale } of yard.cars ?? []) {
    parkedCar(k, { centre: at, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
    yield
  }
  for (const [x, z, yaw, tint] of yard.bins ?? []) wheeledBin(k, x, z, yaw, tint)
}

/** Furniture of a street, standing upright on the ground at one place. */
export const stand = (k: Kit, [x, z]: Vec2, yaw: number, paint: () => void) => terrain(k, () => k.at(x, 0, z, yaw, paint))

/** Street lamp with an arm toward local +Z. */
export function column(k: Kit, tall: number, paint: string) {
  k.cyl(0, 0.65, 0, 0.085, 0.095, 1.5, paint, 10)
  k.cyl(0, (tall + 1.2) / 2, 0, 0.042, 0.068, tall - 1.2, paint, 10)
  k.rod(0, tall - 0.1, 0, 0, tall + 0.12, 0.9, 0.03, paint, 6)
  k.box(0, tall + 0.14, 1.2, 0.24, 0.1, 0.66, '#7b8182', 0.08)
  k.box(0, tall + 0.085, 1.22, 0.18, 0.015, 0.5, '#e8e4d2', 0.08)
}

/** Three white arrows on a blue disc, here as three short bars round the middle. */
export function miniRoundel(k: Kit) {
  const grey = 'metal:#8d9292'
  k.cyl(0, 1.25, 0, 0.038, 0.038, 2.6, grey, 8)
  k.cyl(0, 2.32, 0.05, 0.3, 0.3, 0.012, 'enamel:#1f58a5', 20, Math.PI / 2)
  k.cyl(0, 2.32, 0.043, 0.3, 0.3, 0.012, grey, 20, Math.PI / 2)
  for (let i = 0; i < 3; i++) {
    const t = Math.PI / 2 + (i * Math.PI * 2) / 3
    k.at(0.155 * Math.cos(t), 2.32 + 0.155 * Math.sin(t), 0.06, 0, () =>
      k.box(0, 0, 0, 0.15, 0.045, 0.006, 'enamel:#eceae4', 0, 0, t + Math.PI / 2)
    )
  }
}

/** A painted line to the right of an axis: solid, or dashes with gaps between them. */
export function stripe(
  k: Kit,
  line: Vec2[],
  [from, to]: Vec2,
  r: number,
  { wide = 0.1, dash = 0, gap = 0, finish = 'marking:#dcdacf', y = -0.003 } = {}
) {
  const step = dash ? dash + gap : 4
  terrain(k, () => {
    for (let s = from; s < to - 0.05; s += step) {
      const e = Math.min(to, dash ? s + dash : s + step)
      const [a, b, c, d] = [
        offset(line, s, r - wide / 2),
        offset(line, e, r - wide / 2),
        offset(line, e, r + wide / 2),
        offset(line, s, r + wide / 2),
      ].map(([x, z]): [number, number, number] => [x, y, z])
      k.tri(a, d, c, finish)
      k.tri(a, c, b, finish)
    }
  })
}
export const yellow = 'marking:#d3b556'
/** Double yellow lines beside a kerb. */
export function noWaiting(k: Kit, line: Vec2[], span: Vec2, r: number) {
  for (const inset of [0.2, 0.38]) stripe(k, line, span, r - Math.sign(r) * inset, { wide: 0.075, finish: yellow })
}
