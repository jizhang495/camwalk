import { coat } from './homeFinish'
import { frontGarden } from './castlePoundPlan'
import { eaves, pale, slates, wall } from './haymarketTerrace'
import { both, lights, paintedSash, slope, type Hole, type P2, type Stage, type V3 } from './laneStage'
import { plate } from './bodleyMasonry'

// Fronts of Nos. 1 to 9 Haymarket Road. Each house has one broad window under a round red arch
// and a pair of sashes over it. Two neighbours share one wide arch with their front doors
// side by side. In the middle of the terrace a low passage takes the place of that arch, below
// a slated gable with a white face.
// https://www.geograph.org.uk/photo/7798210 (15 June 2024), fronts from the south-east
// https://www.geograph.org.uk/photo/4434740 (18 April 2015), whole terrace
//
// Party lines come from the map. The places of the doors, windows and the gable along the
// front were read against them from these oblique views, to about 0.3 m.
const red = coat('brick:#b9694c').tint,
  white = '#eceae2',
  ledge = 'portland:#b0a997',
  black = 'metal:#26282a',
  glass = 'glass:#4b5963',
  spring = 2.72,
  /** Floor of all the houses above the level of the terrace. */
  floor = 0.5

export type HaymarketFront = {
  /** Middle of the window, or of the front door where it has an arch of its own. */
  window: number
  /** Side of the party wall with the shared arch, or the place of a single door. */
  door: 'L' | 'R' | number
  paint: string
  passage?: number
  small?: true
  /** Lower lights with amber panes, small panes above. */
  amber?: true
}

/** Part of a round arch of upright bricks, from one angle to another, over pale brick. */
function arch(s: Stage, x: number, y: number, r: number, from = 0, to = Math.PI, ring = 0.23) {
  const { k } = s,
    n = Math.round((to - from) / 0.24)
  for (let i = 0; i < n; i++) {
    const a = to - ((to - from) * i) / n,
      b = to - ((to - from) * (i + 1)) / n
    const at = (t: number, d: number, z: number): V3 => [x + d * Math.cos(t), y + d * Math.sin(t), z]
    k.tri([x, y, -0.05], at(b, r, -0.05), at(a, r, -0.05), pale)
    const u = (t: number) => (Math.PI - t) * (r + ring / 2),
      uv: P2[] = [[0, u(a)], [0, u(b)], [ring, u(b)], [ring, u(a)]]
    const [p, q, m, v] = [at(a, r, 0.018), at(b, r, 0.018), at(b, r + ring, 0.018), at(a, r + ring, 0.018)]
    k.tri(p, q, m, red, [uv[0], uv[1], uv[2]])
    k.tri(p, m, v, red, [uv[0], uv[2], uv[3]])
    k.tri(v, m, at(b, r + ring, 0), red)
    k.tri(v, at(b, r + ring, 0), at(a, r + ring, 0), red)
    // Soffit, from the pale brick to the front of the ring
    k.tri(at(a, r, -0.05), at(b, r, -0.05), q, red)
    k.tri(at(a, r, -0.05), q, p, red)
  }
}
/** Outline of the wall opening under a round arch. */
const opening = (x: number, r: number, foot: number): P2[] => [
  [x - r, foot],
  [x + r, foot],
  ...Array.from({ length: 13 }, (_, i): P2 => [x + r * Math.cos((Math.PI * i) / 12), spring + r * Math.sin((Math.PI * i) / 12)]),
]

/** Door with a fanlight between white posts. */
function door(s: Stage, x: number, w: number, paint: string) {
  const { k } = s,
    z = -0.16,
    head = spring,
    light = 0.36
  k.box(x, (floor + head) / 2, z - 0.05, w, head - floor, 0.03, '#2a2c2e')
  for (const t of both) k.box(x + t * (w / 2 - 0.04), (floor + head) / 2, z, 0.08, head - floor, 0.12, white)
  k.box(x, head - 0.04, z, w - 0.16, 0.08, 0.12, white)
  k.box(x, head - light, z, w - 0.16, 0.07, 0.12, white)
  k.box(x, head - light / 2 - 0.02, z - 0.02, w - 0.16, light - 0.1, 0.012, glass)
  const leaf = head - light - 0.035 - floor,
    iw = w - 0.17
  k.box(x, floor + leaf / 2, z - 0.01, iw, leaf, 0.05, paint)
  for (const t of both) {
    k.box(x + t * iw * 0.23, floor + leaf * 0.27, z + 0.018, iw * 0.32, leaf * 0.34, 0.01, paint)
    k.box(x + t * iw * 0.23, floor + leaf * 0.71, z + 0.018, iw * 0.32, leaf * 0.42, 0.01, paint)
  }
  k.box(x, floor + leaf * 0.48, z + 0.02, 0.24, 0.05, 0.02, '#b8a468')
  k.box(x + iw * 0.4, floor + leaf * 0.52, z + 0.035, 0.05, 0.05, 0.05, '#b8a468')
}
function broadWindow(s: Stage, h: Hole, amber: boolean) {
  const { k } = s,
    { x, y, w } = h,
    split = y + h.h * 0.6
  lights(k, { ...h, h: split - y }, 3, white, { z: -0.09, post: 0.07 })
  lights(k, { ...h, y: split, h: y + h.h - split }, 1, white, { z: -0.088, rows: amber ? 3 : 2, cols: 6 })
  k.box(x, split, -0.07, w, 0.09, 0.09, white)
  if (amber) for (const t of [-1, 0, 1]) k.box(x + t * (w / 3 - 0.02), y + 0.17, -0.1, w / 3 - 0.12, 0.2, 0.006, '#a9762c')
  for (const t of both) k.box(x + (t * w) / 3, y + (split - y) * 0.5, -0.104, w * 0.16, split - y - 0.14, 0.004, '#b7b6aa')
  k.box(x, y - 0.05, 0.05, w + 0.16, 0.1, 0.26, ledge)
}

/** Slated gable over the middle of the terrace, half of it over the next house. */
function gable(s: Stage, x: number, wide: number, top: number, back: number) {
  const { k } = s,
    foot = eaves - 0.02,
    half = wide / 2,
    over = 0.2,
    drop = ((top - foot) * over) / half
  const face: P2[] = [[x - half, foot], [x + half, foot], [x, top]]
  plate(k, face, [[[x - 0.5, 6.72], [x + 0.5, 6.72], [x + 0.5, 7.72], [x - 0.5, 7.72]]], 0.02, 'matte:#e2dfd4')
  lights(k, { x, y: 6.72, w: 1, h: 1 }, 2, white, { z: -0.02 })
  k.box(x, 6.68, 0.05, 1.14, 0.07, 0.14, white)
  // Battens between the white panels
  for (const u of [-1.35, -0.72, 0.72, 1.35]) {
    const h = (top - foot) * (1 - Math.abs(u) / half)
    if (h > 0.15) k.box(x + u, foot + h / 2, 0.03, 0.07, h, 0.03, white)
  }
  k.box(x, foot + 0.02, 0.05, wide, 0.16, 0.1, white)
  for (const t of both) {
    const a: V3 = [x, top + 0.05, 0.2],
      b: V3 = [x + t * (half + over), foot - drop + 0.05, 0.2],
      c: V3 = [b[0], b[1], back],
      d: V3 = [x, top + 0.05, back]
    slope(k, [a, b, c, d], slates, white)
    k.rod(a[0], a[1] - 0.09, 0.19, b[0], b[1] - 0.09, 0.19, 0.055, white, 4)
  }
  k.rod(x, top + 0.07, 0.22, x, top + 0.07, back, 0.07, 'slate:#8b7f78', 6)
}

/** `at` is the place in `frontGarden`. The place poundHill lays out the gardens of the first five houses. */
export const haymarketFront = (o: HaymarketFront, at?: number) => (s: Stage, w: number) => {
  const { k } = s,
    side = typeof o.door === 'string' ? o.door : undefined,
    r = 0.71,
    broad = 0.9
  const tall: Hole = { x: o.window, y: 1.02, w: 2 * r, h: spring - 1.02 },
    high: Hole[] = [{ x: o.window, y: 4.1, w: 1.36, h: 1.5 }]
  if (o.small) high.push({ x: o.door as number, y: 4.25, w: 0.62, h: 1.35 })
  const outline: P2[] = [[0, s.foot], [w, s.foot], [w, eaves + 0.02], [0, eaves + 0.02]],
    holes: P2[][] = [opening(o.window, r, tall.y)],
    square = (h: Hole): P2[] => [[h.x - h.w / 2, h.y], [h.x + h.w / 2, h.y], [h.x + h.w / 2, h.y + h.h], [h.x - h.w / 2, h.y + h.h]]
  // A shared arch reaches the party wall, where the opening runs out at the side of this front.
  const edge = side === 'L' ? 0 : w,
    quarter: [number, number] = side === 'L' ? [0, Math.PI / 2] : [Math.PI / 2, Math.PI]
  let body = outline
  if (side) {
    const line = Array.from({ length: 9 }, (_, i): P2 => {
      const t = quarter[0] + ((quarter[1] - quarter[0]) * i) / 8
      return [edge + broad * Math.cos(t), spring + broad * Math.sin(t)]
    })
    body = side === 'L' ? [[0, s.foot], [0, floor], [broad, floor], ...line, [0, eaves + 0.02], [w, eaves + 0.02], [w, s.foot]].reverse() as P2[] : [[0, s.foot], [w, s.foot], [w, floor], [w - broad, floor], ...line.slice().reverse(), [w, eaves + 0.02], [0, eaves + 0.02]] as P2[]
  } else holes.push(opening(o.door as number, 0.52, floor))
  const low = 1.62
  if (o.passage !== undefined) {
    const p = o.passage
    holes.push([[p - 0.44, s.foot + 0.01], [p + 0.44, s.foot + 0.01], [p + 0.44, low], ...Array.from({ length: 7 }, (_, i): P2 => [p + 0.44 * Math.cos((Math.PI * (i + 1)) / 8), low + 0.44 * Math.sin((Math.PI * (i + 1)) / 8)]), [p - 0.44, low]])
  }
  plate(k, body, [...holes, ...high.map(square)], 0, wall)
  const jamb = (l: number, y0: number, y1: number, deep: number, turn: 1 | -1) =>
    k.at(l, 0, turn > 0 ? 0 : -deep, (turn * Math.PI) / 2, () => plate(k, [[0, y0], [deep, y0], [deep, y1], [0, y1]], [], 0, wall))

  // Window
  for (const t of both) jamb(tall.x + t * r, tall.y, spring, 0.12, t > 0 ? -1 : 1)
  arch(s, o.window, spring, r)
  broadWindow(s, tall, !!o.amber)
  for (const h of high) {
    for (const t of both) jamb(h.x + (t * h.w) / 2, h.y, h.y + h.h, 0.12, t > 0 ? -1 : 1)
    const twin = h.w > 1
    for (const t of twin ? both : [0]) paintedSash(k, { ...h, x: h.x + (t * h.w) / 4, w: twin ? h.w / 2 : h.w }, white, { cols: 1, sill: false, net: twin ? 0.42 : 0, edge: 0.06 })
    k.box(h.x, h.y - 0.05, 0.03, h.w + 0.18, 0.1, 0.22, ledge)
    k.box(h.x, h.y + h.h + 0.02, -0.06, h.w, 0.04, 0.12, wall)
  }
  // Door
  if (side) {
    const t = side === 'L' ? 1 : -1
    arch(s, edge, spring, broad, ...quarter)
    jamb(edge + t * broad, floor, spring, 0.2, t > 0 ? -1 : 1)
    door(s, edge + t * (broad / 2), broad, o.paint)
    k.box(edge + t * broad * 0.5, spring + 0.01, -0.07, broad, 0.05, 0.14, white)
  } else {
    const x = o.door as number
    arch(s, x, spring, 0.52)
    for (const t of both) jamb(x + t * 0.52, floor, spring, 0.2, t > 0 ? -1 : 1)
    door(s, x, 1.03, o.paint)
  }
  if (o.passage !== undefined) {
    const p = o.passage,
      n = 8
    for (let i = 0; i < n; i++) {
      const [a, b] = [i / n, (i + 1) / n].map((q) => Math.PI * (1 - q)),
        v = (t: number, d: number): V3 => [p + d * Math.cos(t), low + d * Math.sin(t), 0.015]
      k.tri(v(a, 0.44), v(b, 0.44), v(b, 0.67), red)
      k.tri(v(a, 0.44), v(b, 0.67), v(a, 0.67), red)
    }
    // Boarded gate a little way in
    for (const t of both) jamb(p + t * 0.44, s.foot, low, 0.5, t > 0 ? -1 : 1)
    k.box(p, (s.ground(p, 0.2) + 2.1) / 2, -0.45, 0.9, 2.1 - s.ground(p, 0.2), 0.05, '#33352f')
    for (let i = 1; i < 6; i++) k.box(p - 0.44 + i * 0.147, 1.1, -0.422, 0.012, 1.9, 0.01, '#1f211d')
    gable(s, -0.1, 4.3, 9.1, -3.9)
  }
  // Red course, gutter and pipe
  k.box(w / 2, eaves - 0.13, 0.02, w, 0.16, 0.05, red)
  k.rod(0, eaves - 0.02, 0.17, w, eaves - 0.02, 0.17, 0.055, black, 6)
  if (side === 'L' || o.passage !== undefined) k.rod(w - 0.06, eaves - 0.05, 0.1, w - 0.06, s.ground(w, 0.2), 0.06, 0.042, '#d9d9d4', 6)

  // Steps, rail and the low wall of the front garden
  const garden = at === undefined ? undefined : frontGarden[at],
    x = side ? edge + (side === 'L' ? 1 : -1) * (broad / 2) : (o.door as number),
    g = s.ground(x, 0.5),
    count = Math.max(1, Math.round((floor - g) / 0.17))
  for (let i = 0; i < count; i++) {
    const top = floor - 0.03 - (i * (floor - g)) / count
    k.box(x, (top + g - 0.25) / 2, 0.17 + i * 0.3, 0.98, top - g + 0.25, 0.32, ledge)
  }
  if (count > 1) {
    const u = x + (side === 'L' ? 0.52 : -0.52),
      far = 0.1 + count * 0.3
    k.rod(u, floor + 0.85, 0.08, u, g + 0.86, far, 0.02, black, 6)
    for (const [z, y] of [[0.08, floor + 0.85], [far, g + 0.86]]) k.rod(u, y, z, u, g - 0.1, z, 0.018, black, 6)
  }
  for (const [l, m] of garden?.walls ?? []) {
    const mid = (l + m) / 2,
      y = s.ground(mid, garden!.out)
    k.box(mid, y + 0.1, garden!.out, m - l, 0.8, 0.24, 'gault:#a3946f')
    k.box(mid, y + 0.53, garden!.out, m - l + 0.02, 0.07, 0.3, ledge)
  }
}
export { pale }
