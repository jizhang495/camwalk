import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board as lettering, onEdge, pipe, type Opening, type Site } from '../regional/gwydirParts'
import { dim, face, panel, shaded, sheet, type Point } from '../regional/homeFinish'
import { courtGround, courtThings, gardenThings } from '../regional/stMartinCourt'
import {
  barge,
  black,
  block,
  brick,
  copper,
  edging,
  flatRoof,
  glassGable,
  glazing,
  hungTile,
  inCourt,
  redBrick,
  rust,
  slates,
  stain,
  steel,
  upright,
  white,
  windowed,
  type Light,
} from '../regional/stMartinParts'
import {
  aisles,
  centre,
  court,
  hall,
  lobby,
  low,
  nave,
  porch,
  ramp,
  recess,
  terrace,
} from '../regional/stMartinPlan'
import { bellTurret, roadSigns } from '../regional/stMartinTurret'
import { front, run, type Item } from '../regional/sturtonYardParts'
import type { BuildingDetail } from './types'

// St Martin's Church and Centre, 127 Suez Road, built in 1960 to 1961 by
// Paterson and Macaulay: a slate roof like a tent on laminated timber frames,
// 14.5 m high, behind a flat brick hall and a bell turret. The day centre at the
// garden end came later. Heights are measured, see stMartinPlan.ts. The
// photographs are named in stMartinParts.ts. No photograph shows the north
// side, the south side behind the vicarage and the north wall of the hall:
// their bays repeat the front ones. The solar panels in the case study are left
// out, because no source says where on the roof they lie.
const pale = '#d9d8d0',
  blind = 'glass:#364f7c',
  cream = 'glass:#c9bb8e'
const wallTop = 2.86,
  /** Lights under the boards of the flat roof. */
  strip: Vec2 = [2.42, 2.8]
const topLights = (middle = 'glass:#48597a'): Light[] => [
  { wide: 1, hinged: pale },
  { wide: 1.1, glass: middle },
  { wide: 1, hinged: pale },
]

/** One bay between two piers: top lights and a narrow window hanging from them. */
function bay(from: number, to: number, glass: [string, string], at = (from + to) / 2, half = 0.43): Item[] {
  return [
    windowed(from, to, ...strip, topLights(), { frame: stain, deep: 0.07 }),
    {
      from: at - half,
      to: at + half,
      low: 1.22,
      top: strip[0],
      deep: 0.08,
      paint: (k, o) => {
        glazing(k, { ...o, top: 2.2 }, [{ wide: 1, glass: glass[0], bars: [0.5] }], { frame: stain })
        sheet(k, o.x - o.w / 2 + 0.08, o.x + o.w / 2 - 0.08, o.low + 0.06, 1.68, -0.06, glass[1])
        k.box(o.x, 2.31, -0.045, o.w, 0.22, 0.07, stain)
        k.box(o.x, o.low - 0.02, -0.02, o.w + 0.05, 0.05, 0.16, dim(stain, 1.2))
      },
    },
  ]
}
const sideDoor: Item = {
  from: 1.92,
  to: 2.84,
  top: strip[0],
  deep: 0.07,
  paint: (k, o) => {
    const h = o.top - o.low,
      y = o.low + h / 2,
      z = -o.deep
    for (const t of [-1, 1]) k.box(o.x + t * (o.w / 2 - 0.035), y, z + 0.04, 0.07, h, 0.09, stain)
    k.box(o.x, o.top - 0.12, z + 0.04, o.w - 0.14, 0.24, 0.09, stain)
    k.box(o.x, o.low + (h - 0.24) / 2, z + 0.02, o.w - 0.15, h - 0.25, 0.05, '#5d2420')
    sheet(k, o.x - 0.2, o.x + 0.2, o.low + 1.05, o.top - 0.42, z + 0.047, blind)
    k.box(o.x, o.low + 1.04, z + 0.05, 0.44, 0.03, 0.02, dim('#5d2420', 0.7))
    k.box(o.x + 0.31, o.low + 1.02, z + 0.07, 0.03, 0.16, 0.05, steel)
    k.box(o.x, o.top - 0.12, z + 0.1, 0.3, 0.09, 0.05, white)
    k.box(o.x, o.low - 0.02, 0, o.w, 0.05, 0.16, '#c9c6bd')
  },
}

/** Brick pier in front of the wall, up to the boards. */
const pier = (k: Kit, s: Site, u: number, v: number, wide = 0.34, out = 0.12) =>
  block(
    k,
    { u: [u - wide / 2, u + wide / 2], v: [v - 0.05, v + out], top: wallTop },
    s.foot([u, v], [u + 0.1, v]),
    brick
  )

/** Main doors: two leaves of slanting boards with Alpha and Omega. */
function doors(k: Kit, o: Opening) {
  const { x, w, low: foot, top } = o,
    z = -o.deep,
    half = (w - 0.16) / 2,
    h = top - foot
  for (const t of [-1, 1]) k.box(x + t * (w / 2 - 0.04), foot + h / 2, z + 0.03, 0.08, h, 0.12, stain)
  for (const t of [-1, 1]) {
    k.box(x + (t * half) / 2, foot + h / 2, z, half - 0.008, h - 0.02, 0.05, rust)
    // Grooves rise to the meeting stile. Clip each one to its leaf.
    const [l, r, b, c] = [0.02, half - 0.02, foot + 0.02, top - 0.02]
    for (let d = b - (r - l) + 0.08; d < c; d += 0.145) {
      const from = Math.max(l, b - d + l),
        to = Math.min(r, c - d + l)
      if (to - from < 0.03) continue
      const at = (e: number): [number, number] => [x + t * (half - e), d + e - l]
      const [p, q] = [at(from), at(to)],
        dark = dim(rust, 0.45)
      const ring: Point[] = [
        [p[0], p[1] - 0.006, z + 0.027],
        [q[0], q[1] - 0.006, z + 0.027],
        [q[0], q[1] + 0.006, z + 0.027],
        [p[0], p[1] + 0.006, z + 0.027],
      ]
      if (t > 0) ring.reverse()
      k.tri(ring[0], ring[1], ring[2], dark)
      k.tri(ring[0], ring[2], ring[3], dark)
    }
    lettering(
      k,
      x + t * 0.25,
      foot + 1.17,
      z + 0.045,
      0.36,
      0.42,
      (g, wide, high) => {
        g.font = `700 ${high * 0.92}px Rockwell, Georgia, serif`
        g.fillStyle = '#2b292b'
        g.fillText(t < 0 ? 'Α' : 'Ω', wide / 2, high * 0.54)
      },
      { clear: true, scale: 420 }
    )
  }
  k.box(x, foot + 1.07, z + 0.035, 0.11, 0.16, 0.02, '#d5d3cb')
  k.ball(x + 0.02, foot + 1.29, z + 0.05, 0.025, 0.025, 0.025, 'metal:#cfcabc')
}
/** Tall clear light beside the doors with a red rail across it. */
const sideLight = (from: number, to: number, slot = false): Item => ({
  from,
  to,
  top: 2.16,
  deep: 0.1,
  paint: (k, o) => {
    glazing(k, o, [{ wide: 1, glass: 'glass:#3f4d55', bars: [0.09] }], { frame: stain, f: 0.07 })
    const y = o.low + 1.25
    k.box(o.x, y, -0.05, o.w - 0.14, 0.2, 0.05, '#8a3b22')
    if (slot) k.box(o.x + 0.12, y + 0.03, -0.02, 0.26, 0.07, 0.02, '#4a4744')
  },
})

/** South wall of the lobby along the court, with the recess of the main doors at its end. */
function courtWall(k: Kit, s: Site) {
  const v = aisles.v[1],
    piers = [4, 7.35, recess.u[0]],
    gap = 0.17
  front(k, s, run('south', v, 0.85, piers[2]), {
    eaves: wallTop,
    coats: [brick],
    items: [
      windowed(0.98, piers[0] - gap, ...strip, topLights('glass:#8c98ae'), { frame: stain, deep: 0.07 }),
      sideDoor,
      ...bay(piers[0] + gap, piers[1] - gap, [blind, cream]),
      ...bay(piers[1] + gap, piers[2] - gap, ['glass:#256835', 'glass:#236030']),
    ],
  })
  for (const u of piers) pier(k, s, u, v)
  onEdge(k, [0.85, v], [piers[2], v], () => {
    const at = (u: number) => u - 0.85
    for (const u of [4.24, 10.66]) {
      const g = s.grade(u, v + 0.3)
      pipe(k, at(u), g, wallTop, 0.1, black, 0.04)
      for (const y of [0.5, 1.7]) k.box(at(u), g + y, 0.07, 0.12, 0.05, 0.1, black)
    }
    // Vents and the waste pipe below the windows.
    k.box(at(5.45), 0.68, 0.05, 0.27, 0.44, 0.1, '#47443f')
    for (let i = 0; i < 5; i++) k.box(at(5.45), 0.52 + i * 0.08, 0.105, 0.23, 0.02, 0.02, '#6d6860')
    for (const u of [4.85, 7.85]) k.cyl(at(u), 0.62, 0.03, 0.07, 0.07, 0.06, '#5a564f', 10, Math.PI / 2)
    const waste: Point[] = [
      [at(8.55), 0.16, 0.06],
      [at(9.55), 0.1, 0.06],
      [at(10.1), 0.36, 0.06],
    ]
    for (let i = 1; i < waste.length; i++) k.rod(...waste[i - 1], ...waste[i], 0.025, white, 6)
  })
  // Recess behind the line of the wall.
  const back = recess.v[0],
    end = recess.u[1]
  onEdge(k, [piers[2], v], [piers[2], back], (w) =>
    panel(k, 0, w, s.foot([piers[2], v], [piers[2], back]), wallTop, 0, shaded(brick, 0.8))
  )
  front(k, s, run('south', back, piers[2], end), {
    eaves: wallTop,
    coats: [brick],
    items: [
      windowed(piers[2] + 0.12, 12.3, 2.36, 2.72, [{ wide: 1, glass: 'glass:#2f3a40' }], { frame: stain }),
      windowed(12.72, end - 0.1, 2.36, 2.72, [{ wide: 1 }, { wide: 1 }, { wide: 1 }], { frame: stain }),
      sideLight(piers[2] + 0.12, 12.3),
      { from: 12.72, to: 14.44, top: 2.14, deep: 0.12, paint: doors },
      sideLight(14.44, end - 0.1, true),
    ],
  })
  onEdge(k, [piers[2], back], [end, back], (w) => {
    // Transom over doors and glass, then the soffit with its lamps.
    k.box((12.72 + end - 0.1) / 2 - piers[2], 2.25, 0, end - 0.1 - 12.72, 0.2, 0.14, stain)
    k.box((piers[2] + 0.12 + 12.3) / 2 - piers[2], 2.25, 0, 1.4 - 0.12, 0.2, 0.14, stain)
    k.box(13.55 - piers[2], 2.27, 0.09, 0.36, 0.11, 0.06, '#9fb3bb')
    k.box(w / 2, 2.8, 0.65, w, 0.04, 1.3, '#3a2320')
    for (let i = 1; i < 9; i++) k.box(w / 2, 2.778, i * 0.145, w, 0.008, 0.012, '#241513')
    for (const u of [12.5, 14.45]) k.box(u - piers[2], 2.68, 0.6, 0.12, 0.2, 1.2, stain)
    for (const u of [11.7, 13.05, 14, 15]) k.cyl(u - piers[2], 2.77, 0.75, 0.11, 0.11, 0.03, '#b9b39d', 12)
  })
  // The brick jamb of the passage beside it, under a concrete lintel.
  onEdge(k, [end, back], [end, v], (w) => panel(k, 0, w, s.foot([end, back], [end, v]), wallTop, 0, brick))
  // Little light reaches the covered way beyond it.
  for (const [p, q] of [
    [
      [end, v],
      [19.4, v],
    ],
    [
      [19.4, 1.04],
      [end + 0.24, 1.04],
    ],
  ] as [Vec2, Vec2][])
    onEdge(k, p, q, (w) => panel(k, 0, w, s.foot(p, q), 2.77, 0.006, shaded(brick, 0.34)))
  k.box(15.56, 2.6, 0.4, 0.3, 0.32, 1.34, 'portland:#b7a88c')
  k.box(17.5, 2.78, 0.4, 3.9, 0.05, 1.34, '#3a2320')
  // Floodlights on the boards.
  onEdge(k, [0, 0.15], [15, 0.15], () => {
    for (const u of [1.3, 4.5, 7.75, 11.3, 13.6]) k.box(u, low - 0.13, 0.06, 0.17, 0.22, 0.11, '#dcdccf')
  })
}

/** Walls of the lobby towards the road and the turret. */
function roadWall(k: Kit, s: Site) {
  const { u, v } = lobby,
    parapet = 3.34
  front(k, s, run('west', u[0], v[0], v[1]), {
    eaves: parapet,
    coats: [brick],
    items: [
      windowed(-4.12, -3.68, 0.98, 2.52, [{ wide: 1, glass: 'glass:#2e3942' }], { frame: '#3b3f42', f: 0.045 }),
    ],
  })
  // Thin back and cap of the parapet.
  onEdge(k, [u[0], v[0]], [u[0], v[1]], (w) => {
    k.box(w / 2, (low + parapet) / 2, -0.12, w, parapet - low + 0.1, 0.22, 'stock:#c9b391')
    k.box(w / 2, parapet + 0.015, -0.11, w + 0.04, 0.04, 0.27, '#6d706c')
    pipe(k, w - 0.09, s.grade(u[0] - 0.3, v[1]), 3.1, 0.06, '#4a4c4d', 0.035)
  })
  front(k, s, run('north', v[0], u[0], u[1]), { eaves: parapet, coats: [brick] })
  // Return beside the turret: a band of lights right under the boards.
  front(k, s, run('south', v[1], u[0], -0.15), {
    eaves: 2.7,
    coats: [brick],
    items: [
      windowed(
        -2.5,
        -0.22,
        2.02,
        2.64,
        [
          { wide: 1, glass: blind },
          { wide: 1.25, glass: blind },
        ],
        {
          frame: stain,
          deep: 0.06,
        }
      ),
    ],
  })
  const out = v[1] + 0.22
  edging(k, [u[0] + 0.02, out], [-0.15, out], low, { high: 0.42, soffit: 0.24 })
  k.box(-0.32, low + 0.14, out - 0.22, 0.34, 0.26, 0.42, copper)
  flatRoof(k, s, [u[0] + 0.2, 0.9], [v[0], out - 0.05], low)
  roadSigns(k, s)
}

/** The higher hall behind the lobby, with a band of lights over the low roofs. */
function hallWalls(k: Kit, s: Site) {
  const { u, v, top } = hall,
    eaves = top - 0.18,
    lights = (n: number) => Array.from({ length: n }, (): Light => ({ wide: 1, glass: 'glass:#7d8b93' }))
  const band = (from: number, to: number, n: number) =>
    windowed(from, to, 3.58, 3.98, lights(n), { frame: white, deep: 0.06 })
  front(k, s, run('south', v[1], ...u), {
    eaves,
    base: low - 0.05,
    coats: [brick],
    items: [band(1.1, 7.3, 5), band(8.1, 14.3, 5)],
  })
  front(k, s, run('west', u[0], ...v), { eaves, coats: [brick] })
  front(k, s, run('north', v[0], ...u), {
    eaves,
    coats: [brick],
    items: [1.2, 4.6, 8, 11.4].map((from) => band(from, from + 2.7, 3)),
  })
  front(k, s, run('east', u[1], ...v), { eaves, base: low - 0.05, coats: [brick] })
  const e = 0.14,
    ring: Vec2[] = [
      [u[0] - e, v[1] + e],
      [u[1] + e, v[1] + e],
      [u[1] + e, v[0] - e],
      [u[0] - e, v[0] - e],
    ]
  ring.forEach((p, i) =>
    edging(k, p, ring[(i + 1) % 4], top, { high: 0.2, tint: '#cfcdc4', metal: '#3c3f41', soffit: e })
  )
  flatRoof(k, s, [u[0] - e, u[1] + e], [v[0] - e, v[1] + e], top)
}

/** Aisle walls behind the vicarage and on the north side. */
function aisleWalls(k: Kit, s: Site) {
  const glasses: [string, string][] = [
    ['glass:#2a9a48', cream],
    [cream, 'glass:#2a9a48'],
    [blind, cream],
  ]
  const from = 19.4,
    n = 8,
    step = (aisles.u[1] - from) / n
  for (const side of ['south', 'north'] as const) {
    const v = side === 'south' ? aisles.v[1] : aisles.v[0],
      sign = side === 'south' ? 1 : -1
    front(k, s, run(side, v, side === 'south' ? 15.4 : hall.u[1], aisles.u[1]), {
      eaves: wallTop,
      coats: [brick],
      items: Array.from({ length: n }, (_, i) =>
        bay(from + i * step + 0.17, from + (i + 1) * step - 0.17, glasses[i % 3], undefined, 0.3)
      ).flat(),
    })
    for (let i = 0; i <= n; i++) {
      const at = from + i * step
      if (sign > 0) pier(k, s, at, v)
      else
        block(
          k,
          { u: [at - 0.17, at + 0.17], v: [v - 0.12, v + 0.05], top: wallTop },
          s.foot([at, v], [at + 0.1, v]),
          brick
        )
    }
  }
  // Boards and copper all round, from the turret to the day centre.
  edging(k, [0.85, 0.15], [14.75, 0.15], low, { soffit: 0.4 })
  edging(k, [19.4, 0], [aisles.u[1] + 0.1, 0], low, { soffit: 0.25 })
  edging(k, [19.4, 1.04], [19.4, 0], low)
  edging(k, [aisles.u[1] + 0.1, aisles.v[0] - 0.25], [hall.u[1], aisles.v[0] - 0.25], low, { soffit: 0.25 })
  const end = aisles.u[1] + 0.1
  onEdge(k, [end, 0], [end, aisles.v[0] - 0.25], (w) => k.box(w / 2, low - 0.3, -0.03, w, 0.62, 0.06, stain))
  flatRoof(k, s, [0.85, 14.75], [hall.v[1], 0.12], low)
  flatRoof(k, s, [14.75, 19.4], [hall.v[1], 1.04], low)
  flatRoof(k, s, [hall.u[1], 19.4], [aisles.v[0] - 0.25, hall.v[1]], low)
  flatRoof(k, s, [19.4, end], [aisles.v[0] - 0.25, 0], low)
}

/** Half width of the steep roof at a height. */
const wideAt = (y: number) => (nave.ridge - y) / nave.fall

function steepRoof(k: Kit) {
  const { u, mid, ridge, foot, fall } = nave,
    lean = Math.atan(1 / fall)
  for (const t of [-1, 1]) {
    // The Suez Road view shows narrow raised seams running down the
    // steep roof. Estimate 28 cm centres and a 16 mm roll. Keep the
    // shared slate courses continuous across the folds on both slopes.
    const half = wideAt(foot),
      eave = mid + t * half,
      left = t > 0 ? u[0] : u[1],
      width = u[1] - u[0],
      depth = Math.hypot(half, ridge - foot),
      count = Math.round(width / 0.28),
      pitch = width / count
    const fold = (a: number, b: number, lowEdge: number, highEdge: number, light: number) => {
      const x = left + t * a,
        end = left + t * b
      face(
        k,
        [
          [x, foot, eave + t * lowEdge],
          [end, foot, eave + t * highEdge],
          [end, ridge, mid + t * highEdge],
          [x, ridge, mid + t * lowEdge],
        ],
        slates,
        [
          [a, 0],
          [b, 0],
          [b, depth],
          [a, depth],
        ],
        [light, light, light, light]
      )
    }
    for (let i = 0; i < count; i++) {
      const a = i * pitch
      fold(a, a + 0.043, 0, 0.016, 0.86)
      fold(a + 0.043, a + 0.095, 0.016, 0, 0.68)
      fold(a + 0.095, a + pitch, 0, 0, 1)
    }
    // Boards under the slates close the roof from below.
    const [p, q]: [Vec2, Vec2] =
      t > 0
        ? [
            [u[0], mid + wideAt(low)],
            [u[1], mid + wideAt(low)],
          ]
        : [
            [u[1], mid - wideAt(low)],
            [u[0], mid - wideAt(low)],
          ]
    onEdge(k, p, q, (w) => {
      // Frosted clerestory in the slope between the feet of the frames.
      const rise = foot - low,
        [y, z] = [low + rise / 2, -(rise / 2) / fall],
        high = rise / Math.cos(lean)
      const from = t > 0 ? 17.05 - u[0] : u[1] - 45.2,
        to = t > 0 ? 45.2 - u[0] : u[1] - 17.05,
        n = 9,
        step = (to - from) / n
      k.box(w / 2, y, z - 0.026, w - 0.7, high, 0.04, 'glass:#eef5f1', -lean)
      k.box(w / 2, low + 0.05, 0.02, w - 0.7, 0.16, 0.08, copper, -lean)
      k.box(w / 2, foot - 0.004, -rise / fall - 0.02, w, 0.034, 0.12, stain, -lean)
      for (let i = 0; i <= n; i++) {
        k.box(from + i * step, y, z - 0.025, 0.12, high, 0.12, stain, -lean)
        for (let j = 1; i < n && j < 4; j++)
          k.box(from + (i + j / 4) * step, y, z, 0.052, high, 0.06, '#423c36', -lean)
      }
    })
  }
  // Ridge capping.
  k.box((u[0] + u[1]) / 2, ridge + 0.02, mid, u[1] - u[0] + 0.06, 0.08, 0.16, '#4d4642')
  k.box(u[0] + 0.03, ridge + 0.05, mid, 0.09, 0.2, 0.12, '#4d4642')

  // West gable: hung slates below a triangle of blue and green glass.
  const half = wideAt(low - 0.1)
  const verge = (w: number, z: number) => {
    const c = w / 2
    for (const t of [-1, 1]) {
      const [a, b]: [Vec2, Vec2] =
        t < 0
          ? [
              [c - half, low - 0.1],
              [c, ridge - 0.01],
            ]
          : [
              [c, ridge - 0.01],
              [c + half, low - 0.1],
            ]
      // The outer board covers the ends of the slates, and the dark one lies under them.
      const moved = ([x, y]: Vec2, by: number): Vec2 => [x + t * by, y]
      barge(k, moved(a, 0.012), moved(b, 0.012), z - 0.035, 0.2, 0.07, stain)
      barge(k, moved(a, -0.02), moved(b, -0.02), z - 0.2, 0.34, 0.3, '#33211f')
    }
  }
  onEdge(k, [u[0], mid - half], [u[0], mid + half], (w) => {
    verge(w, 0)
    k.at(w / 2, 0, -0.36, 0, () => {
      const sill = 6.15,
        tri = (y: number, by: number): Vec2[] => [
          [-wideAt(y) + by, y],
          [wideAt(y) - by, y],
        ]
      upright(k, [...tri(low - 0.1, 0.05), ...tri(sill, 0.05).reverse()], 0, hungTile)
      upright(k, [...tri(sill, 0.05), [0, ridge - 0.14]], 0, { tint: '#2a1c1b', gain: 1, scale: 1 })
      const b = wideAt(sill) - 0.52
      // Deep cobalt panes around two inverted greens. Retain the sky
      // reflection on the glass even where the nave behind it is dark.
      const blue = 'glass:#202d63',
        indigo = 'glass:#1b2554',
        green = 'glass:#235432'
      glassGable(k, { half: b, low: sill + 0.14, high: b * fall, z: 0.02, bar: '#3a3029' }, [
        [blue],
        [blue, indigo, 'glass:#23366c'],
        [blue, green, indigo, green, blue],
        ['glass:#224254', blue, indigo, blue, 'glass:#1f2a5f', indigo, 'glass:#192047'],
      ])
      k.box(0, sill + 0.03, 0.05, 2 * wideAt(sill) - 0.3, 0.09, 0.16, '#a7a29a')
    })
    // Thin cross on the apex.
    const y = ridge + 0.12,
      iron = 'metal:#5c5648'
    k.cyl(w / 2, y + 0.42, -0.1, 0.022, 0.028, 0.95, iron, 6)
    k.box(w / 2, y + 0.6, -0.1, 0.46, 0.05, 0.05, iron)
    k.box(w / 2, y + 0.85, -0.1, 0.05, 0.06, 0.05, iron)
  })
  // East gable: plain brick with four panes at the top.
  onEdge(k, [u[1], mid + half], [u[1], mid - half], (w) => {
    verge(w, 0)
    k.at(w / 2, 0, -0.36, 0, () => {
      const sill = 9.45
      upright(
        k,
        [
          [-wideAt(centre.top - 0.1) + 0.05, centre.top - 0.1],
          [wideAt(centre.top - 0.1) - 0.05, centre.top - 0.1],
          [wideAt(sill) - 0.05, sill],
          [-wideAt(sill) + 0.05, sill],
        ],
        0,
        brick
      )
      upright(
        k,
        [
          [-wideAt(sill) + 0.05, sill],
          [wideAt(sill) - 0.05, sill],
          [0, ridge - 0.14],
        ],
        -0.12,
        { tint: '#2a1c1b', gain: 1, scale: 1 }
      )
      glassGable(k, { half: 1.02, low: sill + 0.08, high: 2.75, z: -0.08, bar: '#2f201e' }, [
        ['glass:#8a5340'],
        ['glass:#7f918a', 'glass:#93674d', 'glass:#7f918a'],
      ])
      k.box(0, sill + 0.01, -0.03, 2 * wideAt(sill) - 0.25, 0.05, 0.2, '#6e6153')
    })
  })
  for (const t of [-1, 1]) dormer(k, t)
}

/** Copper box which lights the altar from the side. Its outer face is an estimate. */
function dormer(k: Kit, t: number) {
  const [from, to] = [39.8, 43],
    out = 3.42,
    top = 7.55,
    foot = nave.ridge - out * nave.fall,
    back = wideAt(top),
    at = (y: number, d: number, u: number): Point => [u, y, nave.mid + t * d]
  for (const u of [from, to]) {
    const ring = [at(foot - 0.1, out, u), at(top, out, u), at(top, back - 0.05, u)]
    if (u === from ? t < 0 : t > 0) ring.reverse()
    k.tri(ring[0], ring[1], ring[2], copper)
    // Standing seams of the sheet.
    for (const d of [0.3, 0.6]) {
      const y = nave.ridge - (out - d) * nave.fall
      k.box(
        u + (u === from ? -0.012 : 0.012),
        (y + top) / 2,
        nave.mid + t * (out - d),
        0.03,
        top - y,
        0.025,
        dim(copper, 0.88)
      )
    }
  }
  const mid = (from + to) / 2,
    v = nave.mid + t * out,
    h = top - foot
  k.box(
    mid,
    top + 0.02,
    nave.mid + (t * (out + back)) / 2,
    to - from + 0.12,
    0.06,
    out - back + 0.16,
    dim(copper, 0.92)
  )
  k.box(mid, foot + h / 2, v - t * 0.05, to - from - 0.02, h, 0.05, 'glass:#8f8a6a')
  for (let i = 0; i <= 4; i++)
    k.box(from + 0.05 + (i * (to - from - 0.1)) / 4, foot + h / 2, v, i % 4 ? 0.07 : 0.1, h, 0.09, copper)
  for (const y of [foot + 0.05, foot + h * 0.52, top - 0.05]) k.box(mid, y, v, to - from, 0.1, 0.08, copper)
}

/** Day centre at the garden end, with its terrace, stair and ramp. */
function gardenEnd(k: Kit, s: Site) {
  const { u, v, top } = centre,
    eaves = top - 0.3,
    grey = 'glass:#48545b'
  const pair = (from: number, to: number): Item =>
    windowed(
      from,
      to,
      0.36,
      1.68,
      [
        { wide: 1, glass: grey },
        { wide: 1, glass: grey, bars: [0.5], hinged: white },
      ],
      { sill: '#8b5f4d' }
    )
  const curtains = (k: Kit, x: number, half: number) => {
    for (const t of [-1, 1]) sheet(k, x + t * half - 0.13, x + t * half + 0.13, 0.44, 1.6, -0.074, '#b9b5a4')
  }
  const north = (d: number) => v[1] - d
  const windows: Vec2[] = [
    [north(3.3), north(1.4)],
    [north(5.6), north(3.78)],
    [north(9.85), north(8.15)],
    [north(11.9), north(10.3)],
  ]
  front(
    k,
    s,
    run('east', u[1], ...v),
    {
      eaves,
      coats: [redBrick],
      items: [
        ...windows.map(([a, b]) => pair(a, b)),
        {
          from: north(7.7),
          to: north(6.05),
          low: terrace.deck + 0.03,
          top: 1.72,
          deep: 0.09,
          paint: (k, o) => {
            glazing(
              k,
              o,
              [
                { wide: 1, glass: 'glass:#39444a', bars: [0.07] },
                { wide: 0.42, glass: 'glass:#39444a' },
              ],
              {
                frame: '#3a2a29',
                f: 0.09,
              }
            )
            k.box(o.x + 0.1, o.low + 1, -0.02, 0.03, 0.2, 0.05, steel)
          },
        },
      ],
    },
    (x) => {
      for (const [a, b] of windows) curtains(k, x((a + b) / 2), Math.abs(b - a) / 2 - 0.2)
      // Rolled awning over the two windows of the terrace, and a wall lamp.
      const [l, r] = [x(north(0.75)), x(north(6))]
      k.box((l + r) / 2, 1.98, 0.1, r - l, 0.13, 0.17, white)
      k.box((l + r) / 2, 1.88, 0.15, r - l - 0.1, 0.07, 0.03, '#c9c8bf')
      for (const e of [l + 0.04, r - 0.04]) k.box(e, 1.62, 0.08, 0.06, 0.75, 0.07, white)
      k.box(x(north(6.85)), 1.97, 0.05, 0.34, 0.1, 0.09, '#e4e3da')
    }
  )
  // The interior shows windows on the side of the garden too.
  const side: [number, number][] = [
    [46.6, 48.5],
    [50.2, 52.1],
  ]
  front(k, s, run('south', v[1], ...u), {
    eaves,
    coats: [redBrick],
    items: side.map(([a, b]) => pair(a, b)),
  })
  front(k, s, run('north', v[0], ...u), { eaves, coats: [redBrick] })
  const e = 0.16
  const lip = { high: 0.44, metal: '#34302e', tint: '#3b2624', soffit: e }
  edging(k, [u[0], v[1] + e], [u[1] + e, v[1] + e], top, lip)
  edging(k, [u[1] + e, v[1] + e], [u[1] + e, v[0] - e], top, lip)
  edging(k, [u[1] + e, v[0] - e], [u[0], v[0] - e], top, lip)
  flatRoof(k, s, [u[0], u[1] + e], [v[0] - e, v[1] + e], top)

  // Porch at the head of the ramp.
  const p = porch
  front(k, s, run('north', p.v[0], ...p.u), { eaves: p.top - 0.2, coats: [redBrick] })
  front(k, s, run('west', p.u[0], ...p.v), { eaves: p.top - 0.2, coats: [redBrick] })
  front(k, s, run('east', p.u[1], ...p.v), {
    eaves: p.top - 0.2,
    coats: [redBrick],
    items: [
      {
        from: p.v[0] + 0.22,
        to: p.v[1] - 0.2,
        low: terrace.deck + 0.03,
        top: 1.68,
        deep: 0.09,
        paint: (k, o) =>
          glazing(k, o, [{ wide: 1, glass: 'glass:#39444a', bars: [0.1, 0.45] }], { frame: stain, f: 0.1 }),
      },
    ],
  })
  const c = 0.1,
    rim = { high: 0.36, metal: '#34302e', tint: '#3b2624', soffit: c }
  edging(k, [p.u[1] + c, p.v[1]], [p.u[1] + c, p.v[0] - c], p.top, rim)
  edging(k, [p.u[1] + c, p.v[0] - c], [p.u[0] - c, p.v[0] - c], p.top, rim)
  edging(k, [p.u[0] - c, p.v[0] - c], [p.u[0] - c, p.v[1]], p.top, rim)
  flatRoof(k, s, [p.u[0] - c, p.u[1] + c], [p.v[0] - c, p.v[1]], p.top)
  // Yellow flue beside it.
  k.cyl(51.6, 2.2, v[0] - 0.35, 0.06, 0.06, 2.5, '#d2b04a', 8)
  k.cyl(51.6, 3.5, v[0] - 0.35, 0.075, 0.075, 0.12, '#e3dfd2', 8)

  // Terrace of paler brick. The stair climbs from its south end behind the outer wall.
  const t = terrace,
    // The garden lies about a metre below the court.
    base = Math.min(-1.2, s.foot([t.u[1], t.v[0]], [t.u[1], t.v[1]])),
    { head, tail } = t,
    dark = '#4b423b'
  k.box(
    (t.u[0] + t.inner) / 2,
    t.deck - 0.1,
    (t.v[0] + t.v[1]) / 2 - 0.01,
    t.inner - t.u[0],
    0.2,
    t.v[1] - t.v[0] - 0.02,
    'flags:#a59c8e'
  )
  k.box(
    (t.inner + t.u[1]) / 2 - 0.01,
    t.deck - 0.1,
    (t.v[0] + head) / 2,
    t.u[1] - t.inner - 0.02,
    0.2,
    head - t.v[0],
    'flags:#a59c8e'
  )
  const parapet = (a: Vec2, b: Vec2, tops: Vec2[] | undefined = undefined) => {
    const [l, r]: Vec2 = [Math.hypot(b[0] - a[0], b[1] - a[1]), t.wall]
    const line: Vec2[] = tops ?? [
      [0, r],
      [l, r],
    ]
    for (const [p, q, flip] of [
      [a, b, false],
      [b, a, true],
    ] as const)
      onEdge(k, p, q, () =>
        upright(
          k,
          [
            [0, base],
            [l, base],
            ...line.map(([x, y]): Vec2 => [flip ? l - x : x, y]).sort((m, n) => n[0] - m[0]),
          ],
          0.11,
          brick
        )
      )
    onEdge(k, a, b, () => {
      for (const x of [0, l])
        k.box(
          x,
          (base + (x ? line[line.length - 1] : line[0])[1]) / 2,
          0,
          0.02,
          (x ? line[line.length - 1] : line[0])[1] - base,
          0.22,
          'stock:#c4ac83'
        )
      for (let i = 1; i < line.length; i++) {
        const [p, q] = [line[i - 1], line[i]]
        k.box(
          (p[0] + q[0]) / 2,
          (p[1] + q[1]) / 2 + 0.03,
          0,
          Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.03,
          0.07,
          0.29,
          dark,
          0,
          0,
          Math.atan2(q[1] - p[1], q[0] - p[0])
        )
      }
    })
  }
  const edge = t.u[1] - 0.11
  parapet([t.u[0], t.v[1] - 0.11], [t.inner, t.v[1] - 0.11])
  parapet([t.inner, t.v[1] - 0.1], [t.inner, head])
  parapet([edge, t.v[0] + 0.1], [t.u[0], t.v[0] + 0.1])
  parapet(
    [edge, tail],
    [edge, t.v[0] + 0.1],
    [
      [0, -0.78],
      [tail - head, t.wall],
      [tail - t.v[0] - 0.1, t.wall],
    ]
  )
  const g = s.grade((t.inner + t.u[1]) / 2, tail + 0.3),
    n = Math.max(3, Math.round((t.deck - g) / 0.16))
  for (let i = 1; i < n; i++) {
    const y = g + ((t.deck - g) * i) / n,
      a = tail + ((head - tail) * (i - 1)) / (n - 1),
      b = tail + ((head - tail) * i) / (n - 1)
    k.box(
      (t.inner + t.u[1]) / 2,
      (y + base) / 2,
      (a + b) / 2,
      t.u[1] - t.inner - 0.2,
      y - base,
      a - b,
      'flags:#9d9384'
    )
  }
  // Black handrail along the stair and the landing.
  const rail: [number, number][] = [
    [tail - 0.1, 0.1],
    [head + 0.1, 0.62],
    [-7.7, 0.62],
  ]
  for (let i = 1; i < rail.length; i++)
    k.rod(edge - 0.02, rail[i - 1][1], rail[i - 1][0], edge - 0.02, rail[i][1], rail[i][0], 0.024, black, 6)
  for (const [at, y] of [...rail, [-4.3, 0.36] as [number, number]])
    k.rod(edge - 0.02, y - 0.72, at, edge - 0.02, y, at, 0.02, black, 6)
  k.box(55.05, -0.24, -2.2, 0.34, 0.34, 0.34, '#3b3936')

  // Ramp from the porch down along the hedge.
  const [a, b] = ramp.u,
    [north1, south1] = ramp.v,
    end = s.grade(b, -14.15) + 0.03,
    m = 9
  for (let i = 0; i < m; i++) {
    const [p, q] = [a + ((b - a) * i) / m, a + ((b - a) * (i + 1)) / m],
      y = (x: number) => terrace.deck + ((end - terrace.deck) * (x - a)) / (b - a),
      lean = Math.atan2(y(q) - y(p), q - p),
      d = Math.hypot(q - p, y(q) - y(p))
    k.box(
      (p + q) / 2,
      (y(p) + y(q)) / 2 - 0.05,
      -14.15,
      d,
      0.1,
      south1 - north1,
      'herringbone:#8a5a4a',
      0,
      0,
      lean
    )
    for (const v of ramp.v) {
      k.box((p + q) / 2, (y(p) + y(q)) / 2 - 0.12, v, d + 0.01, 0.36, 0.09, '#a9a79f', 0, 0, lean)
      for (const h of [0.52, 0.95]) k.rod(p, y(p) + h, v, q, y(q) + h, v, 0.024, steel, 6)
      k.rod(p, y(p) - 0.2, v, p, y(p) + 0.95, v, 0.024, steel, 6)
      if (i === m - 1) k.rod(q, y(q) - 0.2, v, q, y(q) + 0.95, v, 0.024, steel, 6)
    }
  }
}

export default {
  id: 'w165213144',
  name: 'St Martin’s Church and Centre',
  view: [...court(-15.6, 8.6), ...court(0.4, -0.6), 4.6],
  mass: (k, site) => {
    inCourt(k, site, (s) => {
      roadWall(k, s)
      courtWall(k, s)
      bellTurret(k, s)
      hallWalls(k, s)
      aisleWalls(k, s)
      steepRoof(k)
      gardenEnd(k, s)
      if (k.scope === 'district') {
        courtThings(k, s)
        gardenThings(k, s)
      }
    })
    if (k.scope === 'district') courtGround(k)
    return true
  },
} satisfies BuildingDetail
