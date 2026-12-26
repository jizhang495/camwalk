import type { Vec2 } from '../../geo'
import { along as at, point } from './graftonPlan'
import {
  bands,
  block,
  buff,
  cladding,
  dark,
  door,
  felt,
  fill,
  front,
  glazing,
  metalRoof,
  paving,
  render,
  section,
  sloped,
  white,
  type Pane,
  type Site,
} from './graftonParts'
import { flat, sheet, type Point } from './homeFinish'
import { along, strip } from './wallFrame'

// The East Road side of the Grafton Centre, of the 1990s: a tall glazed front
// below a white canopy, the round stair tower with its disc of a roof, a small
// gable, and the square tower with a corner of glass. Grey cladding replaced
// brick on the upper walls before July 2023.
const pale = '#d9cfb9'

function colonnade(s: Site) {
  const { k } = s
  const [a, b] = [point(42), point(43)]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n = 5,
    bay = (w - 0.6) / n
  const g = paving(s, a, b, w / 2)
  const panes = Array.from(
    { length: n },
    (_, i): Pane => ({
      x: 0.3 + i * bay + 0.35,
      w: bay - 0.7,
      low: g + 0.12,
      top: 6.75,
      cols: 4,
      rows: 6,
      glass: i % 2 ? 'glass:#5d6f79' : 'glass:#516570',
      deep: 0.35,
      sill: false,
    })
  )
  front(s, a, b, { brick: buff, top: 9.9, panes }, () => {
    for (const p of panes) {
      // Doors at the foot of each window.
      k.box(p.x + p.w / 2, g + 2.45, -0.28, p.w, 0.16, 0.14, white)
      k.box(p.x + p.w / 2, g + 1.2, -0.29, 0.1, 2.4, 0.12, white)
    }
    for (let i = 0; i <= n; i++) {
      const x = 0.3 + i * bay
      // Rainwater heads and pipes on the pale wall, and the arms of the canopy.
      if (i && i < n + 1) {
        k.box(Math.min(x, w - 0.5), 9.3, 0.08, 0.12, 3, 0.12, dark)
        k.box(Math.min(x, w - 0.5), 10.95, 0.12, 0.32, 0.36, 0.24, dark)
      }
      for (const d of [-0.9, 0, 0.9])
        k.rod(x + d * 0.3, 5.2, 0.08, Math.min(w - 0.1, Math.max(0.1, x + d)), 6.95, 1.45, 0.045, '#6c7376', 5)
    }
  })
  front(s, a, b, { brick: render, base: 9.9, top: 14.1 }, () => {
    k.box(w / 2, 9.95, 0.03, w, 0.12, 0.1, pale)
  })
  section(
    k,
    [a, b],
    [
      [0, 6.95],
      [1.75, 6.95, flat('#c5cbcc')],
      [1.75, 7.15, flat('#dfe2e0')],
      [0, 7.85, metalRoof],
    ]
  )
  section(
    k,
    [a, b],
    [
      [0, 13.75],
      [1.35, 14.15, flat('#dcdedb')],
      [1.35, 14.4, flat('#eceeeb')],
      [-1.2, 14.55, metalRoof],
      [-1.2, 14, flat('#dcdedb')],
    ]
  )
  along(k, a, b, () => {
    for (let i = 0; i <= 15; i++) k.box((w * i) / 15, 13.93, 0.66, 0.07, 0.12, 1.3, '#b7bdbd', -0.29)
    for (const x of [0, w]) {
      k.tri([x, 6.95, 0], [x, 6.95, 1.75], [x, 7.15, 1.75], '#dfe2e0')
      k.tri([x, 6.95, 0], [x, 7.15, 1.75], [x, 7.85, 0], '#dfe2e0')
      k.tri([x, 6.95, 1.75], [x, 6.95, 0], [x, 7.15, 1.75], '#dfe2e0')
      k.tri([x, 7.15, 1.75], [x, 6.95, 0], [x, 7.85, 0], '#dfe2e0')
    }
  })
}

function roundTower(s: Site) {
  const { k } = s
  const [cx, cz] = [1182.35, -281.25],
    r = 4.45
  const n = 24
  const ring = Array.from({ length: n }, (_, i): Vec2 => {
    const t = Math.PI / 3 + 0.6 - (2 * Math.PI * i) / n
    return [cx + r * Math.cos(t), cz + r * Math.sin(t)]
  })
  // The dark window faces the road junction to the south-east.
  const [first, last] = [2, 5]
  for (let i = 0; i < n; i++) {
    const [a, b] = [ring[i], ring[(i + 1) % n]]
    const lit = i >= first && i <= last
    const street = i <= 9 || i >= 22
    front(s, a, b, { brick: buff, base: street ? undefined : 9, top: lit ? 5 : 14.2 }, (w) => {
      if (lit) glazing(k, { x: 0, w, low: 5, top: 14.2, cols: 1, rows: 13, glass: 'glass:#36444e', deep: 0.05 })
      else if (street) k.box(w / 2, 5, 0.02, w + 0.03, 0.12, 0.06, pale)
      k.box(w / 2, 14.4, 0.05, w + 0.08, 0.42, 0.14, '#e5e2d7')
      glazing(k, { x: 0, w, low: 14.6, top: 16.1, cols: 1, rows: 2, glass: 'glass:#7f939b', deep: 0.04 })
    })
  }
  k.cyl(cx, 16.15, cz, 5.75, 4.9, 0.3, '#7c8a88', 28)
  k.cyl(cx, 16.42, cz, 5.85, 5.75, 0.26, '#3f4c4b', 28)
  k.cyl(cx, 16.68, cz, 2.4, 5.7, 0.28, '#79878a', 28)
  // Entrance below a blank white board.
  const porch = [at(43, 0), point(44), point(45)]
  for (let i = 0; i < 2; i++) {
    const [a, b] = [porch[i], porch[i + 1]]
    const g = paving(s, a, b, 1)
    along(k, a, b, (w) => {
      sheet(k, 0, w, -0.3, 2.95, -0.02, '#1f2326')
      glazing(k, {
        x: 0.05,
        w: w - 0.1,
        low: g,
        top: 2.85,
        cols: 2,
        rows: 2,
        glass: 'glass:#5b6b73',
        deep: -0.03,
      })
      sheet(k, 0, w, 2.95, 4.95, 0.05, '#e9eae7')
      k.box(w / 2, 2.95, 0.05, w + 0.06, 0.12, 0.16, '#8f9698')
      k.box(w / 2, 4.95, 0.02, w + 0.06, 0.12, 0.2, '#8f9698')
    })
  }
  fill(k, [...porch, [1184.5, -281.5], [1182.5, -277.5]], 4.98, metalRoof)
}

/** Small gable and lower wing between the towers. */
function wing(s: Site) {
  const { k } = s
  const g = paving(s, point(46), point(47), 2.5)
  front(s, point(45), point(46), { brick: buff, top: 8.9 }, (w) => bands(k, 0, w, g, 4))
  front(
    s,
    point(46),
    point(47),
    {
      brick: buff,
      top: [
        [0, 8.9],
        [2.52, 10.45],
        [5.04, 8.9],
      ],
      panes: [{ x: 0.95, w: 3.15, low: 4.55, top: 7.75, cols: 3, rows: 4, glass: 'glass:#8494a0' }],
    },
    (w) => {
      bands(k, 0, w, g, 4)
      k.box(w / 2, 3.8, 0.05, 3.5, 1.1, 0.12, '#e6e6e2')
      door(k, 2.5, 2.3, g, 2.6, '#dcdcd6')
      for (const [x, y, u, v] of [
        [-0.35, 8.72, 2.52, 10.5],
        [2.52, 10.5, 5.4, 8.72],
      ])
        strip(k, [x, y, 0.1], [u, v, 0.1], 0.24, 0.5, '#e3e4e0')
    }
  )
  // Roof of the gable, running back to the tower.
  const [p, q] = [point(46), point(47)]
  const long = 7.6
  const back = (v: Vec2, out: number): Vec2 => {
    const [a, b] = [at(46, 0), at(46, 0, 1)]
    return [v[0] + (b[0] - a[0]) * out, v[1] + (b[1] - a[1]) * out]
  }
  const m: Vec2 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const lift = (v: Vec2, y: number): Point => [v[0], y, v[1]]
  const side = (v: Vec2, d: number): Vec2 => {
    const [a, b] = [at(46, 0), at(46, 1)]
    return [v[0] + (b[0] - a[0]) * d, v[1] + (b[1] - a[1]) * d]
  }
  const [l, r] = [side(p, -0.35), side(q, 0.35)]
  sloped(
    k,
    [
      lift(back(l, -long), 8.75),
      lift(back(l, 0.3), 8.75),
      lift(back(m, 0.3), 10.55),
      lift(back(m, -long), 10.55),
    ],
    metalRoof
  )
  sloped(
    k,
    [
      lift(back(r, 0.3), 8.75),
      lift(back(r, -long), 8.75),
      lift(back(m, -long), 10.55),
      lift(back(m, 0.3), 10.55),
    ],
    metalRoof
  )

  const h = paving(s, point(47), point(48), 4)
  front(
    s,
    point(47),
    point(48),
    {
      brick: buff,
      top: 8.9,
      panes: [
        { x: 0.7, w: 5.6, low: 6.95, top: 8.35, cols: 5, rows: 1, glass: 'glass:#83939c' },
        { x: 2.9, w: 2.1, low: 5.5, top: 6.85, cols: 2, rows: 1, glass: 'glass:#83939c' },
        ...[1, 3.4, 5.8].map((x): Pane => ({ x, w: 0.5, low: h + 2.75, top: h + 3.2 })),
      ],
    },
    (w) => {
      bands(k, 0, w, h, 4)
      k.box(w / 2, 5.35, 0.03, w, 0.12, 0.08, pale)
    }
  )
  const e = Math.hypot(point(49)[0] - point(48)[0], point(49)[1] - point(48)[1])
  front(
    s,
    point(48),
    point(49),
    {
      brick: buff,
      top: [
        [0, 8.9],
        [e, 8.9 + e * 0.33],
      ],
    },
    (w) => {
      bands(k, 0, w, h, 4)
      door(k, 5.6, 1.9, paving(s, point(48), point(49), 5.6))
      k.box(w / 2, 5.35, 0.03, w, 0.12, 0.08, pale)
    }
  )
  // One plane of metal climbs from the south wall to the plant behind.
  const y = (z: number) => 8.82 + (-278.7 - z) * 0.33
  const roof: Vec2[] = [
    [1195.4, -278.8],
    [1204.3, -278.8],
    [1203.8, -289.4],
    [1185.6, -289],
    [1185.4, -282.2],
  ]
  sloped(
    k,
    [
      [1196.2, y(-278.8), -278.8],
      [1204.35, y(-278.8), -278.8],
      [1203.8, y(-289.4), -289.4],
      [1186, y(-289.4), -289.4],
      [1187.6, y(-280.6), -280.6],
      [1192.8, y(-278.8), -278.8],
    ],
    metalRoof
  )
  k.box(1200.2, 8.82, -278.75, 8.4, 0.18, 0.2, '#5a6163')
  for (let i = 0; i < 12; i++) {
    const x = 1193.5 + i * 0.95
    k.rod(x, y(-278.8) + 0.03, -278.8, x - 0.5, y(-289.4) + 0.03, -289.4, 0.03, '#c4cacc', 4)
  }
  front(s, [1203.9, -289.5], [1186, -289.5], { brick: buff, base: 8.5, top: 12.35 })
  fill(k, roof, 8.8, felt, true)
}

function squareTower(s: Site) {
  const { k } = s
  const ring: Vec2[] = [point(50), point(51), point(52), [1232.4, -297.4]]
  const strip0 = 10.7
  const high = 13
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % 4]
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const panes: Pane[] =
      i === 0
        ? [
            {
              x: strip0,
              w: w - strip0 - 0.02,
              low: 4,
              top: high - 0.05,
              cols: 5,
              rows: 11,
              glass: 'glass:#8497a1',
              deep: 0.06,
              sill: false,
            },
          ]
        : i === 1
          ? [
              {
                x: 0.02,
                w: 1.1,
                low: 4,
                top: high - 0.05,
                cols: 1,
                rows: 11,
                glass: 'glass:#8497a1',
                deep: 0.06,
                sill: false,
              },
            ]
          : []
    front(s, a, b, { brick: buff, top: high, base: i > 1 ? 0 : undefined, panes }, () => {
      k.box(w / 2, high + 0.17, 0.05, w + 0.1, 0.36, 0.14, '#5d86a8')
      glazing(k, {
        x: 0.02,
        w: w - 0.04,
        low: high + 0.35,
        top: 15.75,
        cols: Math.round(w / 1.6),
        rows: 2,
        glass: 'glass:#93a3aa',
        deep: 0.05,
      })
      for (const x of [0.15, w * 0.5, w - 0.15]) k.box(x, 14.55, 0.03, 0.26, 2.4, 0.12, '#cfd3d1')
      if (i > 1) return
      const g = paving(s, a, b, w / 2)
      bands(k, 0, w, g, 5)
      // Dark boards for signs. The shops have gone.
      if (i === 0) {
        k.box(7.1, 10.6, 0.08, 3.1, 3, 0.12, '#2c3944')
        k.box(2.4, 9, 0.02, 1.5, 7.6, 0.06, '#8f8a80')
        k.box(3.4, g + 1.6, 0.04, 2.6, 2.3, 0.08, '#8d9293')
      } else {
        k.box(1.7, 8.2, 0.5, 0.12, 6.6, 0.95, '#2c3944')
        glazing(k, { x: 1.9, w: 1.5, low: 2.2, top: 3.1, cols: 2, deep: -0.02 })
      }
    })
  })
  section(
    k,
    ring,
    [
      [0, 15.75],
      [2, 16.25, flat('#4a4f50')],
      [2, 16.5, flat('#30444f')],
      [-1.5, 17.05, flat('#747d80')],
    ],
    true
  )
  fill(k, ring, 17, flat('#747d80'))
}

/** Long service walls, brick below and grey ribbed cladding above. */
function flank(s: Site) {
  const { k } = s
  const g = paving(s, point(49), point(50), 8)
  front(s, point(49), point(50), { brick: buff, top: 9.4 }, (w) => {
    bands(k, 0, w, g, 5)
    k.box(w / 2, 5.4, 0.12, w, 0.14, 0.14, '#4d4a45')
    k.box(w / 2, 5.05, 0.09, w, 0.08, 0.1, '#6b675f')
    for (const x of [4, 12, 19]) k.box(x, 7.3, 0.1, 0.13, 4, 0.13, '#4d4a45')
    door(k, 6, 2.6, g, 2.6, '#6f7779')
    door(k, 14, 1.9, g, 2.2, '#6f7779')
    cladding(k, 0, w, 9.4, 13.5, 0.03)
    k.box(w / 2, 13.75, 0, w, 0.52, 0.2, '#34393c')
    sheet(k, 0, w, 9.3, 14, -0.02, '#4a5359')
  })
  const h = paving(s, point(53), point(54), 20)
  front(s, point(53), point(54), { brick: buff, top: 8.9 }, (w) => {
    bands(k, 0, w, h, 4)
    k.box(w / 2, 8.86, 0.03, w, 0.12, 0.08, '#8f8874')
    cladding(k, 0, w, 8.95, 13.3, 0.03)
    k.box(w / 2, 13.62, 0, w, 0.7, 0.2, '#2b3033')
    k.box(26, 11.1, 0.09, 0.5, 4.2, 0.08, '#d9dcda')
    for (const x of [6, 17, 30]) k.box(x, 4.4, 0.08, 0.12, 8.7, 0.12, '#8a7355')
    door(k, 11, 1.9, paving(s, point(53), point(54), 11), 2.2, '#6f7779')
    door(k, 34, 1.1, paving(s, point(53), point(54), 34), 2.2, '#6f7779')
  })
  front(s, point(54), point(55), { brick: buff, top: 13.9 })
  // Stair tower beside the car park, with a flat grey cap.
  const tower: Vec2[] = [point(55), [1237.35, -341.75], [1226.9, -341.2], [1227.35, -333]]
  tower.forEach((a, i) => {
    const b = tower[(i + 1) % 4]
    front(s, a, b, { brick: buff, top: 15.3, base: i ? 8 : undefined }, (w) => {
      if (i) return
      const q = paving(s, a, b, 4)
      bands(k, 0, w, q, 4)
      door(k, 6.4, 1.6, q, 2.4, '#5e6a70')
      k.box(5, 10.9, 0.08, 2.6, 1.5, 0.12, '#33454f')
      k.box(5, 12.9, 0.08, 1.7, 1.6, 0.12, '#33454f')
    })
  })
  section(
    k,
    tower,
    [
      [0, 15.3],
      [1, 15.65, flat('#9aa1a2')],
      [1, 15.95, flat('#878f91')],
      [-1, 16.1, flat('#9aa1a2')],
    ],
    true
  )
  fill(k, tower, 16.05, flat('#9aa1a2'))
}

export function graftonEast(s: Site) {
  colonnade(s)
  roundTower(s)
  wing(s)
  squareTower(s)
  flank(s)
  block(s.k, 1218, -314, 9, 5, 14, 15.1, '#9da3a3')
}
