import { ShapeUtils, Vector2 } from 'three'
import { city, type Vec2 } from '../geo'
import type { Elevation } from './blocks/types'
import { streetThreshold } from './coreFrontage'
import type { Kit } from './kit'
import { length, yawOf } from './streetPlan'
import { block, face, rect, ring, sweep } from './regional/judgeParts'
import { coat, panel } from './regional/homeFinish'
import { windowGlass } from './wallPanel'

// The older assembly hall and its two-storey return on Wheeler Street.
// Andrew Tatlow, 19 February 2009 and John Sutton, 5 June 2024.
// https://www.geograph.org.uk/photo/1294850
// https://www.geograph.org.uk/photo/7789883
const plan = city.buildings.find((b) => b.id === 'w5094872')!.points
const east = plan.slice(3, 7)
const same = (a: Vec2, b: Vec2) => a[0] === b[0] && a[1] === b[1]
export function cornerEdge(a: Vec2, b: Vec2) {
  for (let i = 0; i < 3; i++) if (same(a, east[i]) && same(b, east[i + 1])) return i
  return -1
}
export function guildBacking(a: Vec2, b: Vec2) {
  return cornerEdge(a, b) >= 0 || cornerEdge(b, a) >= 0
}

// The EA roof grid shows the main hall stepping back north of this
// frontage. The bottom of that survey is clipped above the low wing.
// The arc, parapet and shallow roof below are fitted to the street views.
const crest: Vec2[] = [
  [127.4, -66.4],
  [135.3, -69.2],
  [139.2, -76.8],
  [144.3, -80],
]
export function guildRoofOutline(points: Vec2[]): Vec2[] {
  return [...points.slice(0, 4), ...crest, ...points.slice(6)]
}
const arc: Vec2[] = [
  east[0],
  [133.76, -54.1],
  [136.36, -54.16],
  [139.06, -54.8],
  [141.8, -56.64],
  [143.7, -58.81],
  [144.8, -60.85],
  [145.3, -64.09],
  [145.1, -64.91],
  [144.36, -67.88],
  [147.44, -69.46],
  east[3],
]
const stock = coat('gault:#c6b488:#a08969:0.94')
const aged = coat('gault:#aea48a:#796d5a:1')
const stone = 'honedStone:#947854'
const key = 'honedStone:#ad8965'
const pale = 'honedStone:#d9d1bb'
const shadow = 'honedStone:#605144'
const dark = 'enamel:#353433'
const ivory = 'enamel:#ebe8dc'
const lead = 'metal:#77736a'
type Point = [number, number, number]

function sash(
  k: Kit,
  x: number,
  sill: number,
  r: number,
  straight: number,
  blind = false,
  entrance = false,
  clear = false
) {
  const spring = sill + straight
  const stripe = blind ? 0.239 : 0.278
  const at = (i: number, d: number, z: number): Point => {
    const a = (i * Math.PI) / 15
    return [x + d * Math.cos(a), spring + d * Math.sin(a), z]
  }
  const back = blind ? 0.016 : 0.103,
    front = 0.278
  const glass = entrance ? 'glass:#453935' : sill > 3 ? 'glass:#505961' : 'glass:#41464b'
  if (entrance) rect(k, x - r, x + r, sill, spring, back, 'enamel:#312925')
  else if (!blind)
    windowGlass(k, x, sill + straight / 2, back, r * 2, straight, 3, true, clear ? 'plateGlass:#a5b5b3' : glass)
  for (let i = 0; i < 15; i++) {
    const a = at(i, r, back),
      b = at(i + 1, r, back)
    const u = at(i, r, front),
      v = at(i + 1, r, front)
    if (!blind) k.tri([x, spring, back], a, b, glass)
    face(k, [a, u, v, b], shadow)
    const depth = front + (i === 7 ? 0.035 : 0)
    const outer = r + stripe + (i === 7 && !blind ? 0.146 : 0)
    const tint = blind ? aged.tint : i === 7 ? key : i % 3 ? stone : 'honedStone:#92816c'
    face(k, [u, at(i, outer, depth), at(i + 1, outer, depth), v], tint)
    // A second brick sweep over the blocked light stands out in both
    // dated views. Tuck its drip back into the surrounding brickwork.
    if (blind)
      face(
        k,
        [at(i, outer, depth), at(i, outer, 0.009), at(i + 1, outer, 0.009), at(i + 1, outer, depth)],
        shadow
      )
  }
  for (const sign of [-1, 1]) {
    const a = x + sign * r,
      b = a + sign * (blind ? stripe : 0.078)
    block(
      k,
      [Math.min(a, b), Math.max(a, b)],
      [sill, spring],
      [0.047, front],
      blind ? aged.tint : shadow,
      sign > 0 ? 'fl' : 'fr'
    )
    if (!blind) rect(k, a - 0.029, a + 0.029, sill, spring, 0.169, ivory)
  }
  if (blind) {
    ring(k, x, spring, 0.289, r - 0.032, r + 0.081, shadow, 16, Math.PI)
    ring(k, x, spring, 0.296, r + 0.061, r + 0.121, stone, 16, Math.PI)
    ring(k, x, spring, 0.287, r + 0.184, r + 0.237, shadow, 16, Math.PI)
    for (const s of [-1, 1]) {
      const u = x + s * (r + 0.029)
      rect(k, u - 0.041, u + 0.041, sill, spring, 0.287, shadow)
    }
    return
  }
  ring(k, x, spring, 0.169, r - 0.041, r + 0.028, ivory, 16, Math.PI)
  ring(k, x, spring, 0.156, r * 0.689, r * 0.73, ivory, 12, Math.PI)
  rect(k, x - 0.013, x + 0.013, entrance ? spring : sill + straight * 0.45, spring + r, 0.153, ivory)
  for (const y of entrance ? [spring] : [sill + straight * 0.45, spring])
    rect(k, x - r, x + r, y - 0.023, y + 0.023, 0.166, ivory)
  if (entrance) {
    rect(k, x - 0.012, x + 0.012, sill, spring, 0.133, dark)
    rect(k, x - 0.036, x + 0.036, sill + 0.92, sill + 1.16, 0.149, lead)
    return
  }
  block(k, [x - r - 0.112, x + r + 0.112], [sill - 0.148, sill], [0.036, 0.314], pale, 'flrtu')
}

function pipe(k: Kit, x: number, bottom: number, top: number) {
  k.cyl(x, (top + bottom) / 2, 0.286, 0.063, 0.063, top - bottom, dark, 8)
  for (const y of [1.017, 3.92, 6.174, top - 0.152]) k.box(x, y, 0.203, 0.156, 0.094, 0.246, dark)
  k.cyl(x, top - 0.244, 0.286, 0.132, 0.072, 0.192, dark, 8)
  k.cyl(x, top - 0.138, 0.286, 0.159, 0.15, 0.052, dark, 8)
}

function wall(k: Kit, edge: Elevation, base: number, side: number) {
  const { w } = edge
  // The first three ground-floor lights and the existing door share the
  // sushi bar. The two lights at the corner remain on the original backing.
  const dining = [1.731, 4.682, 10.462]
  const door = (2.5 * w) / Math.round(w / 3.25)
  // Mitre coping and floor strings on both sides of the short return.
  const turn = (i: number) => Math.tan((yawOf(east[i], east[i + 1]) - yawOf(east[i - 1], east[i])) / 2)
  const left = side === 0 ? 0 : turn(side),
    right = side === 2 ? 0 : turn(side + 1)
  // The lower coping turns up in a shallow quadrant before reaching
  // the projecting corner. Keep the window heads level through the turn.
  const profile: Vec2[] =
    side === 0
      ? [
          [0, 7.629],
          [w - 6.063, 7.629],
        ]
      : [[0, 8.797]]
  if (side === 0) {
    for (let i = 1; i <= 7; i++) {
      const t = (i * Math.PI) / 14
      profile.push([w - 6.063 + 2.17 * Math.sin(t), 7.629 + 1.168 * (1 - Math.cos(t))])
    }
  }
  profile.push([w, 8.797])
  for (let j = 1; j < profile.length; j++) {
    const [a, y] = profile[j - 1],
      [b, h] = profile[j]
    const cafe = side === 0 && j === 1
    const bottom = cafe ? 3.806 : base
    const l = (z: number) => (j === 1 ? a - left * z : a)
    const r = (z: number) => (j === profile.length - 1 ? b + right * z : b)
    face(
      k,
      [
        [a, bottom, -0.013],
        [b, bottom, -0.013],
        [b, h, -0.013],
        [a, y, -0.013],
      ],
      stock.tint
    )
    // Use the same vertical brick phase over all pieces of the curved cap.
    panel(k, a, b, base, 0.527, 0.023, stock, 0, 0.53, 0.89)
    if (cafe) {
      let start = a
      for (const x of [dining[0], dining[1], door, dining[2]]) {
        const radius = x === door ? 0.743 : 0.532
        panel(k, start, x - radius, 0.527, 3.806, 0.023, stock, 0, 0.89, 0.82)
        panel(k, x - radius, x + radius, x === door ? 2.946 : 2.329, 3.806, 0.023, stock, 0, 0.85, 0.82)
        if (x !== door) panel(k, x - radius, x + radius, 0.527, 0.591, 0.023, stock, 0, 0.89, 0.88)
        start = x + radius
      }
      panel(k, start, b, 0.527, 3.806, 0.023, stock, 0, 0.89, 0.82)
    } else panel(k, a, b, 0.527, 3.806, 0.023, stock, 0, 0.89, 0.82)
    panel(k, a, b, 3.806, 7.004, 0.023, stock, 0, 1, 0.95)
    panel(k, a, b, 7.004, Math.min(h, y) - 0.057, 0.023, stock, 0, 0.95, 0.52)
    for (const [dy, dz, height, tint] of [
      [-0.581, 0.093, 0.064, shadow],
      [-0.517, 0.154, 0.109, stone],
      [-0.408, 0.187, 0.063, shadow],
      [-0.345, 0.222, 0.186, stone],
      [-0.159, 0.267, 0.046, shadow],
      [-0.113, 0.285, 0.117, pale],
      [0.004, 0.307, 0.058, lead],
    ] as const)
      face(
        k,
        [
          [l(dz), y + dy, dz],
          [r(dz), h + dy, dz],
          [r(dz), h + dy + height, dz],
          [l(dz), y + dy + height, dz],
        ],
        tint
      )
    face(
      k,
      [
        [l(0.307), y + 0.062, 0.307],
        [r(0.307), h + 0.062, 0.307],
        [r(-0.157), h + 0.062, -0.157],
        [l(-0.157), y + 0.062, -0.157],
      ],
      lead
    )
    face(
      k,
      [
        [a, 7.438, -0.147],
        [a, y + 0.061, -0.147],
        [b, h + 0.061, -0.147],
        [b, 7.438, -0.147],
      ],
      aged.tint
    )
  }
  const entry = 1.538
  const plinth = (a: number, b: number) => block(k, [a, b], [base, base + 0.374], [-0.047, 0.105], stone, 'ft')
  if (side === 1) {
    plinth(0, entry - 0.533)
    plinth(entry + 0.533, w)
  } else plinth(0, w)
  for (const h of [2.329, 6.171]) {
    const spans: Vec2[] =
      side === 0 && h === 2.329
        ? [
            [0, door - 0.733],
            [door + 0.733, w],
          ]
        : [[0, w]]
    for (const span of spans) {
      block(k, span, [h - 0.092, h + 0.071], [0.028, 0.084], stone, 'ftu')
      rect(k, ...span, h - 0.092, h - 0.046, 0.091, shadow)
    }
  }
  sweep(
    k,
    0,
    w,
    [
      [0.019, 3.762],
      [0.164, 3.819],
      [0.164, 3.91],
      [0.25, 3.927],
      [0.25, 3.982],
      [0.022, 4.034],
    ],
    [shadow, stone, shadow, pale, pale],
    [left, right]
  )
  const bays = side === 0 ? [...dining, w - 4.792, w - 2.964] : side === 1 ? [entry] : [1.34, 3.699]
  for (const u of bays) {
    const entrance = side === 1
    const bottom = entrance ? streetThreshold(k, 'w5094872', edge, u - w / 2) + 0.054 : 0.591
    if (entrance) block(k, [u - 0.552, u + 0.552], [bottom - 0.159, bottom], [0.037, 0.292], stone, 'flrt')
    sash(k, u, bottom, 0.533, 2.329 - bottom, false, entrance, side === 0 && dining.includes(u))
    sash(k, u, 4.242, 0.534, 1.929)
  }
  if (side === 0) {
    pipe(k, w - 0.866, base, 8.492)
    pipe(k, w - 4.054, base, 7.492)
  } else pipe(k, w - 0.319, base, 8.436)
}

// Join the retained high deck to the lower eaves of the rounded hall.
// Only the top storey is exposed above the two-storey wing.
function hall(k: Kit, h: number) {
  const deck = [...east, ...arc.slice(1, -1).reverse()]
  const point = ([x, z]: Vec2, y: number): Point => [x, y, z]
  const tris = ShapeUtils.triangulateShape(
    deck.map(([x, z]) => new Vector2(x, z)),
    []
  )
  for (const [a, b, c] of tris)
    face(
      k,
      [a, c, b].map((i) => point(deck[i], 7.438)),
      lead
    )
  // Fan the roof up to the ridge. Ordinary planar triangulation leaves
  // flat triangles across the curve and hides the shallow slate slopes.
  const eaves = 13.55
  const low = arc.map((p, i) => point(p, i === 0 || i === arc.length - 1 ? h : eaves))
  const high = crest.map((p) => point(p, h))
  const slate = 'slate:#aeb3be'
  for (let i = 0; i < arc.length - 1; i++) {
    const ridge = i < 3 ? 0 : i < 8 ? 1 : i < 10 ? 2 : 3
    face(k, [low[i], low[i + 1], high[ridge]], slate)
    if (i === 3 || i === 8 || i === 10) face(k, [low[i], high[ridge], high[ridge - 1]], slate)
    const a = arc[i],
      b = arc[i + 1],
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      panel(k, 0, w, 7.397, 10.909, 0, aged, 0, 0.79, 1)
      panel(k, 0, w, 10.909, 12.575, 0, aged, 0, 1, 0.84)
      panel(k, 0, w, 12.575, eaves, 0, aged, 0, 0.84, 0.47)
      if (i === 0 || i === arc.length - 2)
        face(
          k,
          [
            [0, eaves, 0],
            [w, eaves, 0],
            [i === 0 ? 0 : w, h, 0],
          ],
          aged.tint
        )
      sweep(
        k,
        0,
        w,
        [
          [0, eaves - 0.518],
          [0.138, eaves - 0.388],
          [0.138, eaves - 0.256],
          [0.248, eaves - 0.189],
          [0.248, eaves - 0.072],
          [0.334, eaves - 0.047],
          [0.334, eaves + 0.029],
          [0, eaves + 0.029],
        ],
        [shadow, stone, shadow, stone, shadow, lead, lead],
        [0.32, 0.32]
      )
      // The high string stops against the blind arch on the curve.
      const blind = i === 6 || i === 10
      const middle = blind || i === 8 || i === 9
      const c = w / 2,
        r = blind ? 0.875 : 0.674
      const band = (l: number, u: number) =>
        sweep(
          k,
          l,
          u,
          [
            [0, 10.87],
            [0.163, 10.91],
            [0.163, 11.025],
            [0.202, 11.055],
            [0, 11.161],
          ],
          [shadow, stone, shadow, stone],
          [0.18, 0.18]
        )
      if (middle) {
        band(0, c - r)
        band(c + r, w)
        sash(k, c, 8.702, r, 2.305, blind)
      } else band(0, w)
      if (i === 7) {
        block(k, [-0.053, w + 0.061], [8.737, eaves - 0.501], [0.002, 0.139], aged.tint, 'flr')
        block(k, [-0.119, w + 0.127], [10.837, 11.093], [0.118, 0.28], stone, 'flrtu')
        block(k, [-0.147, w + 0.15], [eaves - 0.49, eaves - 0.123], [0.114, 0.309], stone, 'flrtu')
      }
      if (i === 9) {
        // The proud return and grille beside the high light remain
        // visible in both the 2009 and the 2024 views.
        block(k, [w - 0.637, w + 0.117], [8.623, 12.27], [0.018, 0.595], stone, 'flrt')
        block(k, [w - 0.641, w + 0.119], [11.137, 12.321], [0.572, 0.65], dark, 'flrt')
        for (let j = 0; j < 9; j++)
          rect(k, w - 0.614, w + 0.094, 11.211 + 0.119 * j, 11.25 + 0.119 * j, 0.655, lead)
      }
    })
  }
}

export function assemblyCorner(k: Kit, edge: Elevation, base: number, side: number) {
  k.at(-edge.w / 2, 0, 0, 0, () => wall(k, edge, base, side))
  // Return once to plan coordinates for the upper hall spanning all three walls.
  if (side === 0) k.at(0, 0, 0, -edge.yaw, () => k.at(-edge.x, 0, -edge.z, 0, () => hall(k, edge.h)))
}
