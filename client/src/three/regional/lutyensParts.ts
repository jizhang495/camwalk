import type { Vec2 } from '../../geo'
import { panel, sheet, stroke, type Opening } from '../blocks/botolphMasonry'
import type { Kit } from '../kit'
import { plate, rect } from './magdaleneRiver'
import { archedHead, pitch } from './magdaleneVillage'

// Stonework, casements, dormers and stacks of Lutyens' range in Benson Court,
// 1931-2. Each part is drawn in wall space, with the lawn or the pool at +Z.
// Sizes are scaled from the views named in blocks/w23694373.ts.
type Point = [number, number, number]
export const brick = 'brick:#d3d4e4',
  gauged = 'brick:#e6cbb8',
  brickOnEdge = 'brick:#958783',
  dressed = 'portland:#e2d6be',
  weathered = 'portland:#d8d6cc',
  tile = 'slate:#c08a72',
  bonnet = 'slate:#d08b64',
  lead = 'metal:#9aa0a5',
  // Weathered oak frames and iron casements with small panes
  oak = 'matte:#6d594a',
  iron = '#25282b'
const carved = 'portland:#dccfb4',
  sides = [-1, 1]

/** Fall of every slope, per metre into the building, above eaves at `eaves`. */
export const slope = 1.2
export const eaves = 7.9

// Glazing bars are single faces, because each front has over a hundred lights.
const bar = (k: Kit, x: number, y: number, z: number, w: number, h: number, tint = iron) =>
  panel(k, x, y, z, w, h, tint)

/** Iron casements over one sheet of glass. The bars of all lights line up. */
function leaves(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  lights: number,
  across: number,
  down: number,
  mullion: number
) {
  panel(k, x, y, z, w, h, Math.round(x * 7) % 3 ? 'glass:#46525c' : 'glass:#5a6870', 0.95, 0.7)
  const pitch = (w + mullion) / lights,
    light = pitch - mullion,
    front = z + 0.022
  for (let i = 0; i < lights; i++) {
    const c = x + (i - (lights - 1) / 2) * pitch
    for (const s of sides) bar(k, c + s * (light / 2 - 0.02), y, front, 0.04, h)
    for (let j = 1; j < across; j++) bar(k, c + light * (j / across - 0.5), y, front, 0.018, h)
  }
  for (const s of sides) bar(k, x, y + s * (h / 2 - 0.02), front, w, 0.04)
  for (let j = 1; j < down; j++) bar(k, x, y + h * (j / down - 0.5), front, w, 0.018)
}

/** A casement which stands open, hinged on its outer jamb. */
function swung(k: Kit, x: number, y: number, z: number, w: number, h: number, s: number) {
  k.at(x, y, z, s * 1.05, () => {
    for (const u of [0.02, w - 0.02]) k.box(-s * u, 0, 0, 0.035, h, 0.025, iron)
    for (const v of [-1, 1]) k.box((-s * w) / 2, v * (h / 2 - 0.02), 0, w, 0.035, 0.025, iron)
    for (let i = 1; i < 3; i++) k.box(-s * w * (i / 3), 0, 0, 0.016, h, 0.014, iron)
    for (let i = 1; i < 5; i++) k.box((-s * w) / 2, h * (i / 5 - 0.5), 0, w, 0.016, 0.014, iron)
  })
}

/** Two lights in a flush stone frame. The opening is the outside of the stone. */
export function mullioned(k: Kit, { x, w, sill, head, depth }: Opening, down = 5, open = 0) {
  const jamb = w > 1.2 ? 0.13 : 0.09,
    low = sill + 0.13,
    high = head - jamb
  leaves(k, x, (low + high) / 2, 0.035 - depth, w - 2 * jamb, high - low, 2, 3, down, 0.12)
  const front = 0.018,
    d = depth + front,
    z = front - d / 2
  for (const s of sides) k.box(x + s * (w - jamb) * 0.5, (low + high) / 2, z, jamb, high - low, d, dressed)
  k.box(x, (low + high) / 2, z - 0.03, 0.12, high - low, d - 0.06, dressed)
  k.box(x, head - jamb / 2, z, w, jamb, d, dressed)
  k.box(x, sill + 0.065, z + 0.03, w + 0.12, 0.13, d + 0.06, dressed)
  if (open) {
    const light = (w - 2 * jamb - 0.12) / 2
    swung(k, x + open * (w / 2 - jamb), (low + high) / 2, 0.02, light, high - low - 0.02, open)
  }
}

/** A flat arch of rubbed brick over a low window. */
export function rubbed(k: Kit, x: number, y: number, w: number, h: number) {
  const top = w / 2 + 0.09
  sheet(
    k,
    [x - w / 2, y, 0.006],
    [x + w / 2, y, 0.006],
    [x + top, y + h, 0.006],
    [x - top, y + h, 0.006],
    gauged
  )
  for (let i = -4; i <= 4; i++) {
    const t = i / 4.5
    stroke(k, x + (t * w) / 2, y, x + t * top, y + h, 0.009, 0.012, '#d7b795')
  }
}

/** The round window behind each staircase, in a square of darker brick. */
export function porthole(k: Kit, { x, w, sill, head, depth }: Opening) {
  const y = (sill + head) / 2,
    r = w * 0.38,
    R = w * 0.485,
    n = 20,
    z = -0.02
  const at = (i: number, d: number, back: number): Point => {
    const a = (i / n) * Math.PI * 2
    return [x + d * Math.cos(a), y + d * Math.sin(a), back]
  }
  plate(
    k,
    rect(x - w / 2, sill, x + w / 2, head),
    [Array.from({ length: n }, (_, i) => at(i, R, 0).slice(0, 2) as Vec2)],
    'brick:#b2adb6',
    z
  )
  for (let i = 0; i < n; i++) {
    sheet(
      k,
      at(i, r, z + 0.012),
      at(i, R, z + 0.012),
      at(i + 1, R, z + 0.012),
      at(i + 1, r, z + 0.012),
      'brick:#908a94'
    )
    sheet(
      k,
      at(i + 1, r, z + 0.012),
      at(i + 1, r, -depth),
      at(i, r, -depth),
      at(i, r, z + 0.012),
      'brick:#908a94',
      0.7
    )
    k.tri([x, y, 0.01 - depth], at(i, r, 0.01 - depth), at(i + 1, r, 0.01 - depth), 'glass:#46525c')
  }
  for (const t of [-0.5, 0, 0.5]) {
    const h = 2 * r * Math.sqrt(1 - t * t)
    bar(k, x + t * r, y, 0.03 - depth, 0.018, h)
    bar(k, x, y + t * r, 0.032 - depth, h, 0.018)
  }
}

/** The arched boat door above the pool. */
export function boatDoor(k: Kit, o: Opening) {
  const { x, w, sill, head, depth } = o
  const spring = archedHead(k, { ...o, x, depth: 0.3 }, w * 0.42, brick, gauged, 0.12)
  panel(k, x, (sill + head) / 2, 0.02 - depth, w, head - sill, 'matte:#4b3428', 0.75, 0.5)
  for (let i = 1; i < 5; i++)
    bar(k, x + w * (i / 5 - 0.5), (sill + spring) / 2, 0.03 - depth, 0.014, spring - sill, '#2f211a')
  k.box(x, sill - 0.04, 0.09, w + 0.24, 0.14, 0.5, weathered)
}

/** One face of a lobby, from its front edge inwards. The stone keeps its scale along the depth. */
function lining(k: Kit, q: Point[], tint: string) {
  const side = q[0][0] === q[1][0],
    uv = ([x, y, z]: Point): Vec2 => (side ? [z, y] : [x, z])
  for (const [t, light] of [
    [
      [q[0], q[1], q[2]],
      [0.95, 0.95, 0.5],
    ],
    [
      [q[0], q[2], q[3]],
      [0.95, 0.5, 0.5],
    ],
  ] as [Point[], Point][])
    k.tri(t[0], t[1], t[2], tint, t.map(uv), k.scope === 'district' ? light : undefined)
}

/**
 * Blocked Gibbs surround with a pulvinated frieze, a carved panel and a
 * pediment. A stone-lined lobby runs back to the staircase door.
 */
export function doorcase(k: Kit, { x, w, sill, head, depth }: Opening) {
  const half = w / 2
  for (const s of sides) {
    k.box(x + s * (half + 0.15), (sill + head) / 2, 0.02, 0.3, head - sill, 0.16, dressed)
    k.box(x + s * (half + 0.07), (sill + head) / 2, 0.03, 0.07, head - sill, 0.17, carved)
    for (const [y, h] of [
      [head - 0.36, 0.27],
      [head - 0.94, 0.27],
      [head - 1.52, 0.27],
      [(sill + head - 2) / 2 + 0.05, Math.max(0.12, head - 2 - sill + 0.22)],
    ])
      k.box(x + s * (half + 0.2), y, 0.045, 0.42, h, 0.21, dressed)
    // Shoulders of the entablature stop the brick courses at each side.
    k.box(x + s * (half + 0.26), head + 0.16, 0.02, 0.3, 0.56, 0.17, dressed)
  }
  k.box(x, head + 0.09, 0.03, w + 0.62, 0.19, 0.18, dressed)
  k.cyl(x, head + 0.3, 0.05, 0.12, 0.12, w + 0.5, dressed, 10, 0, 0, Math.PI / 2)
  k.box(x, head + 0.22, 0.08, 0.5, 0.42, 0.2, dressed)
  // Low relief on the central panel, reduced to a shield and leaves
  k.ball(x, head + 0.23, 0.18, 0.1, 0.13, 0.035, carved)
  for (const [u, v, turn] of [
    [-0.13, 0.32, 0.7],
    [0.13, 0.32, -0.7],
    [-0.12, 0.12, -0.6],
    [0.12, 0.12, 0.6],
  ])
    k.box(x + u, head + v, 0.18, 0.15, 0.05, 0.05, carved, 0, 0, turn)
  const base = head + 0.44,
    reach = half + 0.42,
    rise = 0.46,
    out = 0.27
  k.box(x, base + 0.02, out / 2 - 0.05, w + 0.7, 0.06, out - 0.04, dressed)
  k.box(x, base + 0.08, out / 2 - 0.03, 2 * reach, 0.07, out + 0.06, dressed)
  k.tri([x - reach + 0.1, base + 0.1, 0.1], [x + reach - 0.1, base + 0.1, 0.1], [x, base + rise, 0.1], carved)
  const lean = Math.atan2(rise, reach),
    run = Math.hypot(rise, reach)
  for (const s of sides) {
    k.box(
      x + (s * reach) / 2,
      base + 0.1 + rise / 2,
      out / 2 - 0.03,
      run + 0.05,
      0.1,
      out + 0.06,
      dressed,
      0,
      0,
      -s * lean
    )
    k.box(
      x + (s * (reach + 0.02)) / 2,
      base + 0.165 + rise / 2,
      out / 2 - 0.03,
      run + 0.1,
      0.045,
      out + 0.1,
      weathered,
      0,
      0,
      -s * lean
    )
  }
  // The staircase door stands at the back of a stone-lined lobby.
  const lobby = depth + 0.02,
    low = sill,
    l = x - half,
    r = x + half
  lining(
    k,
    [
      [l, head, 0],
      [l, low, 0],
      [l, low, -lobby],
      [l, head, -lobby],
    ],
    dressed
  )
  lining(
    k,
    [
      [r, low, 0],
      [r, head, 0],
      [r, head, -lobby],
      [r, low, -lobby],
    ],
    dressed
  )
  sheet(k, [r, head, 0], [l, head, 0], [l, head, -lobby], [r, head, -lobby], '#c9c0af', 0.7, 0.35)
  lining(
    k,
    [
      [l, low, 0],
      [r, low, 0],
      [r, low, -lobby],
      [l, low, -lobby],
    ],
    weathered
  )
  panel(k, x, (sill + head) / 2, 0.02 - depth, w, head - sill, 'matte:#33271f', 0.7, 0.4)
  for (let i = 1; i < 6; i++)
    bar(k, x + w * (i / 6 - 0.5), (sill + head) / 2, 0.03 - depth, 0.014, head - sill, '#1c1612')
  k.box(x + w * 0.32, sill + 1.05, 0.06 - depth, 0.04, 0.14, 0.05, '#a08f62')
}

/** Shield, scrolls and two garlands below the cornice, over a staircase. */
export function swag(k: Kit, x: number, y: number, painted: boolean) {
  k.box(x, y - 0.12, 0.012, 0.5, 1.12, 0.05, dressed)
  k.ball(x, y, 0.05, 0.27, 0.42, 0.09, carved)
  const shield: Vec2[] = [
    [-0.15, 0.24],
    [-0.16, -0.06],
    [-0.1, -0.24],
    [0, -0.32],
    [0.1, -0.24],
    [0.16, -0.06],
    [0.15, 0.24],
  ].map(([u, v]) => [x + u, y + v])
  plate(k, shield, [], painted ? '#c9c7bd' : 'portland:#e9dfc9', 0.145)
  // Only the arms over staircase A were photographed in colour. The bars stand
  // for that painting without claiming its charges.
  if (painted)
    for (const [v, tint] of [
      [0.17, '#7d3330'],
      [0.02, '#2d3546'],
      [-0.12, '#2d3546'],
    ] as [number, string][])
      k.box(x, y + v, 0.147, 0.27 - Math.max(0, -v), 0.05, 0.006, tint)
  // Crest scrolls above, a mask-like boss below
  k.cyl(x, y + 0.46, 0.09, 0.12, 0.12, 0.13, carved, 10, Math.PI / 2)
  k.cyl(x, y + 0.46, 0.13, 0.06, 0.06, 0.12, dressed, 8, Math.PI / 2)
  k.cyl(x, y - 0.52, 0.08, 0.12, 0.05, 0.24, carved, 8)
  for (const s of sides) {
    k.box(x + s * 0.2, y + 0.33, 0.08, 0.26, 0.1, 0.12, carved, 0, 0, s * 0.8)
    k.cyl(x + s * 0.27, y + 0.17, 0.08, 0.085, 0.085, 0.13, carved, 8, Math.PI / 2)
    k.cyl(x + s * 0.17, y - 0.38, 0.08, 0.08, 0.08, 0.12, carved, 8, Math.PI / 2)
    // Bay garlands sag from the shield to a knot and fall in a short tail.
    const n = 6,
      point = (i: number): Point => {
        const t = i / n
        return [x + s * (0.28 + 0.76 * t), y + 0.24 + 0.1 * t - 0.36 * Math.sin(Math.PI * t), 0.07]
      }
    for (let i = 0; i < n; i++)
      k.rod(...point(i), ...point(i + 1), 0.055 + 0.045 * Math.sin((Math.PI * (i + 0.5)) / n), carved, 7)
    const side = x + s * 1.06
    k.box(side, y + 0.38, 0.05, 0.17, 0.12, 0.13, carved, 0, 0, s * 0.3)
    k.cyl(side, y + 0.12, 0.055, 0.05, 0.085, 0.42, carved, 7)
    k.cyl(side, y - 0.13, 0.055, 0.085, 0.03, 0.12, carved, 7)
  }
}

const back = (y: number) => -(y - eaves) / slope

/** A hipped dormer with tile-hung cheeks and a sprocketed roof. */
export function hippedDormer(k: Kit, x: number) {
  const z = -0.45,
    sill = eaves + 0.5,
    head = sill + 1.02,
    half = 0.68
  leaves(k, x, (sill + head) / 2 + 0.01, z - 0.05, 2 * half - 0.16, head - sill - 0.14, 2, 3, 4, 0.09)
  for (const u of [-half + 0.04, 0, half - 0.04])
    k.box(x + u, (sill + head) / 2, z - 0.03, u ? 0.09 : 0.07, head - sill, 0.1, oak)
  k.box(x, head - 0.04, z - 0.03, 2 * half, 0.08, 0.1, oak)
  k.box(x, sill + 0.03, z - 0.01, 2 * half + 0.06, 0.07, 0.16, oak)
  for (const s of sides) {
    const e = x + s * half
    const cheek: Point[] = [
      [e, sill - 0.06, z],
      [e, head, z],
      [e, head, back(head)],
    ]
    const uv = cheek.map(([, y, d]): Vec2 => [d, y])
    if (s > 0) k.tri(cheek[0], cheek[2], cheek[1], tile, [uv[0], uv[2], uv[1]])
    else k.tri(cheek[0], cheek[1], cheek[2], tile, uv)
  }
  const wide = half + 0.15,
    kick = half - 0.07,
    f = z + 0.17,
    g = z - 0.06,
    y1 = head + 0.2,
    top = head + 0.95,
    start = z - 0.62
  sheet(
    k,
    [x - wide, head - 0.01, back(head)],
    [x + wide, head - 0.01, back(head)],
    [x + wide, head - 0.01, f],
    [x - wide, head - 0.01, f],
    '#3c332c'
  )
  pitch(
    k,
    [
      [x - wide, head, f],
      [x + wide, head, f],
      [x + kick, y1, g],
      [x - kick, y1, g],
    ],
    bonnet
  )
  pitch(
    k,
    [
      [x - kick, y1, g],
      [x + kick, y1, g],
      [x, top, start],
    ],
    bonnet
  )
  k.box(x, head + 0.005, f - 0.01, 2 * wide, 0.05, 0.03, '#4d3b32')
  for (const s of sides) {
    pitch(
      k,
      [
        [x + s * wide, head, f],
        [x + s * wide, head, back(head)],
        [x + s * kick, y1, back(y1)],
        [x + s * kick, y1, g],
      ],
      bonnet
    )
    pitch(
      k,
      [
        [x + s * kick, y1, g],
        [x + s * kick, y1, back(y1)],
        [x, top, back(top)],
        [x, top, start],
      ],
      bonnet
    )
    k.rod(x + s * wide, head + 0.02, f, x + s * kick, y1 + 0.02, g, 0.05, bonnet, 5)
    k.rod(x + s * kick, y1 + 0.02, g, x, top + 0.01, start, 0.05, bonnet, 5)
  }
  k.rod(x, top + 0.01, start, x, top + 0.01, back(top), 0.065, bonnet, 5)
}

/** Stone dormer under a segmental hood, with a lead roof and a clay ball. */
export function hoodedDormer(k: Kit, x: number) {
  const base = eaves + 0.05,
    spring = base + 0.86,
    rise = 0.62,
    half = 1.24,
    n = 14
  const R = (half * half + rise * rise) / (2 * rise),
    arc = (u: number, grow = 0) => spring + rise - R + Math.sqrt(Math.max(0, (R + grow) ** 2 - u * u))
  const w = 0.5,
    head = base + 0.78,
    top = (u: number) => head + 0.16 * (1 - (u / w) ** 2)
  // Brick between the hood, the stone feet and the window.
  const step = (i: number) => -half + (2 * half * i) / n
  for (let i = 0; i < n; i++) {
    const a = step(i),
      b = step(i + 1)
    const cuts = [a, ...[-w, w].filter((u) => u > a + 1e-6 && u < b - 1e-6), b]
    for (let j = 1; j < cuts.length; j++) {
      const l = cuts[j - 1],
        r = cuts[j],
        inside = Math.abs((l + r) / 2) < w
      const [p, q] = inside ? [top(l), top(r)] : [base, base]
      sheet(
        k,
        [x + l, p, 0],
        [x + r, q, 0],
        [x + r, arc(r), 0],
        [x + l, arc(l), 0],
        Math.abs((l + r) / 2) < 0.72 ? gauged : brick
      )
    }
    const mid = (a + b) / 2,
      tilt = Math.atan2(arc(b, 0.07) - arc(a, 0.07), b - a),
      long = Math.hypot(b - a, arc(b) - arc(a)) + 0.03
    k.box(x + mid, arc(mid, 0.05), 0.07, long, 0.13, 0.3, dressed, 0, 0, tilt)
    k.box(x + mid, arc(mid, 0.14), 0.1, long, 0.05, 0.4, weathered, 0, 0, tilt)
    // Lead behind the hood dies into the tiled slope.
    const [c, d] = [arc(a, 0.13), arc(b, 0.13)]
    sheet(k, [x + a, c, -0.05], [x + b, d, -0.05], [x + b, d, back(d) - 0.05], [x + a, c, back(c) - 0.05], lead)
  }
  // Window: stone jambs, a keystone and two lights.
  leaves(k, x, (base + head + 0.14) / 2, -0.12, 2 * w, head + 0.14 - base, 2, 3, 5, 0.09)
  for (const s of sides) {
    k.box(x + s * (w + 0.05), (base + head) / 2, -0.03, 0.13, head - base, 0.2, dressed)
    k.box(x + s * (w * 0.55), head + 0.17, -0.02, w * 1.02, 0.09, 0.18, dressed, 0, 0, -s * 0.17)
    // Moulded feet and the brick returns
    k.box(x + s * (half - 0.22), base + 0.17, 0.03, 0.56, 0.34, 0.12, dressed)
    k.box(x + s * (half - 0.16), base + 0.37, 0.02, 0.42, 0.08, 0.1, dressed)
    k.box(x + s * (half + 0.02), spring - 0.02, 0.04, 0.3, 0.14, 0.34, dressed)
    const e = x + s * half
    const cheek: Point[] = [
      [e, base, 0],
      [e, spring, 0],
      [e, spring, back(spring)],
    ]
    const uv = cheek.map(([, y, d]): Vec2 => [d, y])
    if (s > 0) k.tri(cheek[0], cheek[2], cheek[1], brick, [uv[0], uv[2], uv[1]])
    else k.tri(cheek[0], cheek[1], cheek[2], brick, uv)
  }
  k.box(x, (base + head) / 2, -0.06, 0.09, head - base + 0.2, 0.12, dressed)
  k.box(x, head + 0.24, 0.03, 0.2, 0.26, 0.2, dressed)
  k.box(x, base + 0.03, 0.02, 2 * w + 0.1, 0.07, 0.3, weathered)
  const crown = arc(0, 0.17)
  k.rod(x, crown + 0.02, -0.75, x, crown + 0.02, back(crown) - 0.05, 0.1, bonnet, 6)
  k.cyl(x, crown + 0.13, -0.75, 0.05, 0.08, 0.1, bonnet, 7)
  k.ball(x, crown + 0.27, -0.75, 0.12, 0.13, 0.12, 'matte:#a9603f')
}

/** Flat-headed stone dormer beside each end gable. */
export function flatDormer(k: Kit, x: number, abut: number) {
  const base = eaves + 0.05,
    top = base + 1.08,
    w = 0.52,
    half = 1.2
  const [l, r] = abut < 0 ? [-half - 0.2, half] : [-half, half + 0.2]
  // Brick flanks each side of a stone frame, with sloping stone feet
  plate(k, rect(x + l, base, x + r, top - 0.06), [rect(x - w - 0.1, base, x + w + 0.1, top - 0.07)], brick, 0)
  leaves(k, x, base + 0.46, -0.12, 2 * w, 0.86, 2, 3, 5, 0.09)
  for (const s of sides) {
    k.box(x + s * (w + 0.06), base + 0.5, -0.03, 0.15, 1, 0.2, dressed)
    k.box(x + s * (half - 0.26), base + 0.17, 0.03, 0.54, 0.34, 0.12, dressed)
    k.box(x + s * (half - 0.2), base + 0.38, 0.02, 0.4, 0.08, 0.1, dressed)
    if (s === Math.sign(abut)) continue
    const e = x + s * half,
      t = top - 0.06
    const cheek: Point[] = [
      [e, base, 0],
      [e, t, 0],
      [e, t, back(t)],
    ]
    const uv = cheek.map(([, y, d]): Vec2 => [d, y])
    if (s > 0) k.tri(cheek[0], cheek[2], cheek[1], brick, [uv[0], uv[2], uv[1]])
    else k.tri(cheek[0], cheek[1], cheek[2], brick, uv)
  }
  k.box(x, base + 0.45, -0.06, 0.09, 0.9, 0.12, dressed)
  k.box(x, base + 0.94, -0.02, 2 * w + 0.26, 0.17, 0.2, dressed)
  k.box(x, base + 0.95, 0.05, 0.2, 0.24, 0.16, dressed)
  k.box(x, base + 0.03, 0.02, 2 * w + 0.1, 0.07, 0.3, weathered)
  k.box(x, top + 0.02, 0.04, 2 * half + 0.16, 0.1, 0.36, dressed)
  k.box(x + (l + r) / 2, top + 0.09, back(top) / 2, r - l + 0.1, 0.05, -back(top) + 0.44, lead)
}

/**
 * One of the broad brick stacks, long across the ridge. The deep faces carry
 * two sunk joints. `foot` is the stone or brick base it rises from.
 */
export function greatStack(k: Kit, base: number, foot: number, top: number, stoneFoot: boolean) {
  const w = 0.98,
    d = 2.42
  k.box(0, (base + foot) / 2, 0, w + 0.12, foot - base, d + 0.14, stoneFoot ? weathered : brick)
  if (stoneFoot) {
    k.box(0, foot - 0.32, 0, w + 0.34, 0.5, d + 0.3, weathered)
    k.box(0, foot + 0.03, 0, w + 0.16, 0.2, d + 0.16, weathered)
  } else k.box(0, foot + 0.02, 0, w + 0.06, 0.06, d + 0.08, brickOnEdge)
  k.box(0, (foot + top) / 2 - 0.2, 0, w, top - foot - 0.4, d, brick)
  k.box(0, top - 0.32, 0, w + 0.07, 0.36, d + 0.07, brick)
  k.box(0, top - 0.07, 0, w + 0.15, 0.14, d + 0.15, weathered)
  k.box(0, top + 0.012, 0, w - 0.2, 0.03, d - 0.2, '#3a3734')
  for (const s of sides)
    for (const v of [-0.42, 0.42])
      k.box(s * (w / 2 + 0.001), (foot + top) / 2 - 0.2, v, 0.012, top - foot - 0.62, 0.05, 'brick:#7d6a60')
}
