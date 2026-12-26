import type { Vec2 } from '../../geo'
import { along as at, point, shifted } from './graftonPlan'
import {
  bands,
  brown,
  buff,
  dark,
  door,
  fill,
  felt,
  front,
  gable,
  glazing,
  metalRoof,
  paving,
  render,
  section,
  shade,
  sloped,
  tiles,
  timber,
  white,
  type Cut,
  type Pane,
  type Site,
} from './graftonParts'
import { flat, sheet, type Point } from './homeFinish'
import { along } from './wallFrame'

// The back of the Grafton Centre on Burleigh Place: the brick service side with
// pale panels, the former department store under bands of hung tiles, and the
// cinema with its round corner on East Road.
const roofEdge = '#4c4f50'
const panel = '#d9d9d4'

function service(s: Site) {
  const { k } = s
  const top = 9.05
  const wall = (
    i: number,
    { from = 0, to, high = top, panes = [] }: { from?: number; to?: number; high?: number; panes?: Pane[] },
    more?: (w: number, g: (x: number) => number) => void
  ) => {
    const a = at(i, from),
      b = to === undefined ? point(i + 1) : at(i, to)
    front(s, a, b, { brick: brown, top: high, panes }, (w) => {
      // Dark roof edge above the brick.
      k.box(w / 2, high - 0.4, 0.05, w + 0.06, 0.82, 0.14, roofEdge)
      k.box(w / 2, high + 0.04, -0.1, w + 0.16, 0.1, 0.5, '#5d6061')
      more?.(w, (x) => paving(s, a, b, x))
    })
  }
  const pale = (x0: number, x1: number, low: number, high: number) => {
    k.box((x0 + x1) / 2, (low + high) / 2, 0.02, x1 - x0, high - low, 0.08, panel)
    const n = Math.max(1, Math.round((x1 - x0) / 1.6))
    for (let i = 1; i < n; i++)
      k.box(x0 + ((x1 - x0) * i) / n, (low + high) / 2, 0.063, 0.03, high - low, 0.01, '#a9aaa6')
  }
  const ribbon = (x0: number, x1: number) => {
    pale(x0, x1, 4.7, 8.2)
    k.at(0, 0, 0.09, 0, () =>
      glazing(k, {
        x: x0 + 0.7,
        w: x1 - x0 - 1.4,
        low: 5.4,
        top: 7.3,
        cols: 6,
        rows: 1,
        frame: '#b9bcb9',
        glass: 'glass:#7b8b90',
        deep: 0,
      })
    )
  }
  wall(16, {}, (w, g) => {
    pale(w - 3.4, w - 0.4, 4.7, 8.2)
    door(k, 5, 2.6, g(5), 2.6, '#4d3a33')
  })
  wall(17, {}, (w, g) => {
    ribbon(1.2, w - 1.4)
    door(k, 3, 1.8, g(3), 2.2, '#4d3a33')
  })
  // Stair tower with a white panel between two slot windows.
  wall(18, { to: 4.4 }, () => pale(2.6, 4.3, 4.7, 8.2))
  const [a, b] = [at(18, 4.4, 0.35), at(18, 12.3, 0.35)]
  const back = 8
  const deep = (p: Vec2): Vec2 => {
    const [o, n] = [at(18, 0), at(18, 0, -1)]
    return [p[0] + (n[0] - o[0]) * back, p[1] + (n[1] - o[1]) * back]
  }
  const tower = [deep(a), a, b, deep(b)]
  tower.forEach((p, i) => {
    const q = tower[(i + 1) % 4]
    front(s, p, q, { brick: brown, top: 11.4, base: i === 1 ? undefined : 0 }, (w) => {
      k.box(w / 2, 11.05, 0.06, w + 0.3, 0.8, 0.2, roofEdge)
      if (i !== 1) return
      pale(3.6, 7.2, 3.6, 10.6)
      for (const [x, y0, y1] of [
        [1.4, 5.4, 8],
        [3.9, 5.4, 7.6],
      ])
        k.at(0, 0, x > 3 ? 0.08 : 0.03, 0, () =>
          glazing(k, { x, w: 0.95, low: y0, top: y1, cols: 1, rows: 2, frame: '#8d9294', deep: 0 })
        )
      pale(1.1, 2.6, 8.1, 8.9)
      const g = paving(s, a, b, 5)
      k.box(5.4, g + 1.3, 0.02, 2.4, 2.6, 0.06, '#2a2624')
      door(k, 5.4, 1.8, g, 2.2, '#4d3a33')
    })
  })
  fill(k, tower, 11.42, felt)
  wall(19, {}, (w) => pale(0.5, w - 0.3, 4.7, 8.2))
  wall(20, {}, (w, g) => {
    ribbon(2.6, 10.4)
    ribbon(13, 20.8)
    k.box(w / 2, 4.5, 0.03, w, 0.14, 0.08, '#cfc7b2')
    for (const x of [11.7, 1.3, 22.2]) k.box(x, 4.3, 0.12, 1.3, 7.9, 0.28, brown.tint)
    for (const x of [6, 8.2, 14.3, 16.6]) door(k, x, 1.8, g(x), 2.3, '#4d3a33')
    k.box(20.2, g(20) + 1.3, 0.03, 2, 2.6, 0.06, '#2a2624')
  })
  wall(21, { to: 8.4 }, (_, g) => door(k, 4, 2.4, g(4), 2.6, '#4d3a33'))
  // Tall brick tower beside the hung tiles.
  const [c, d] = [at(21, 8.4), at(21, 17)]
  front(s, c, d, { brick: brown, top: 13.2, coping: '#6f6a62' }, () => door(k, 6.6, 1.1, paving(s, c, d, 6.6)))
  front(s, at(21, 8.4, -5.5), c, { brick: brown, top: 13.2, base: 8, coping: '#6f6a62' })
  front(s, d, at(21, 17, -5.5), { brick: brown, top: 13.2, base: 4, coping: '#6f6a62' })
  fill(k, [c, d, at(21, 17, -5.5), at(21, 8.4, -5.5)], 13.1, felt)
}

/** Three storeys behind oversailing bands of hung tiles, on brick. */
function store(s: Site) {
  const { k } = s
  const path: Vec2[] = [at(21, 17), point(22), point(23), point(24), point(27), point(28)]
  const eave = (y: number, reach: number, inset: number, top: number): Cut[] => [
    [reach, y, flat(timber)],
    [reach, y + 0.2, flat('#3c3936')],
    [inset, top, tiles],
  ]
  const profile: Cut[] = [
    [0, 3.25],
    ...eave(3.15, 1.15, 0.15, 5.05),
    [0.15, 6.75, shade],
    ...eave(6.65, 1.25, 0.05, 9.15),
    [0.05, 10.35, shade],
    ...eave(10.25, 1.05, -0.5, 13),
    [-3.4, 12.75, felt],
    [-3.4, 9, brown],
  ]
  section(k, path, profile)
  for (const end of ['first', 'last'] as const)
    gable(k, path, [[0, 3], ...profile.slice(1, 13).map(([o, y]): Cut => [o, y])], end, brown, 3)
  // Strips of windows between dark posts, and struts below the upper eaves.
  for (let i = 0; i < path.length - 1; i++) {
    const [a, b] = [path[i], path[i + 1]]
    along(k, a, b, (w) => {
      if (w < 3) return
      const n = Math.round(w / 1.55)
      k.box(w / 2, 5.95, 0.17, w - 0.4, 1.5, 0.03, 'glass:#4b5a62')
      k.box(w / 2, 9.75, 0.07, w - 0.4, 1, 0.03, 'glass:#46535a')
      for (let j = 0; j <= n; j++) {
        const x = 0.2 + ((w - 0.4) * j) / n
        k.box(x, 5.92, 0.22, j % 3 ? 0.08 : 0.24, 1.66, 0.1, '#2f2b28')
        if (j % 2 === 0) k.box(x, 9.75, 0.12, 0.12, 1.16, 0.1, '#2f2b28')
      }
      for (const y of [5.15, 6.62]) k.box(w / 2, y, 0.21, w - 0.3, 0.12, 0.1, '#2f2b28')
    })
  }
  const wall = (i: number, more: (w: number, g: (x: number) => number) => void, panes: Pane[] = []) =>
    front(s, path[i], path[i + 1], { brick: brown, top: 3.25, panes }, (w) =>
      more(w, (x) => paving(s, path[i], path[i + 1], x))
    )
  wall(0, (_, g) => {
    door(k, 4, 2.4, g(4), 2.4)
    door(k, 9.5, 1.8, g(9.5))
  })
  wall(1, () => {})
  wall(2, (_, g) => door(k, 7, 2.6, g(7), 2.4))
  wall(3, (w, g) => {
    // The closed entrance and the blank shop window beside it.
    glazing(k, { x: 9, w: 4.4, low: g(11), top: 2.85, cols: 4, rows: 2, frame: '#2f2b28', deep: -0.03 })
    k.box(11.2, g(11) + 1.2, 0.03, 4.8, 0.12, 0.12, '#2f2b28')
    k.box(20, g(20) + 1.45, 0.03, 9, 2.4, 0.07, '#1f2122')
    for (const x of [15.5, 24.5]) k.box(x, g(x) + 1.45, 0.05, 0.12, 2.5, 0.1, '#2f2b28')
    door(k, 32, 1.9, g(32))
    door(k, 38, 2.6, g(38), 2.5)
    for (const x of [4, 28.5, 35]) k.box(x, 1.5, 0.09, 0.5, 3.4, 0.2, brown.tint)
    // Glass laid in the lowest slope over the entrance.
    k.at(0, 4.2, 0.72, 0, () => {
      const [x0, x1] = [7, 25]
      k.box((x0 + x1) / 2, 0, 0, x1 - x0, 2, 0.05, 'glass:#8b9aa0', -0.51)
      for (let j = 0; j <= 14; j++) k.box(x0 + ((x1 - x0) * j) / 14, 0, 0, 0.07, 2.04, 0.12, '#6f665d', -0.51)
    })
    void w
  })
  wall(4, (_, g) => door(k, 5, 2, g(5)))
  // Tiled pavilion which rises from the roof on this side.
  const p: Vec2[] = [
    [1126.6, -231.2],
    [1136.8, -231.8],
    [1137.5, -242.6],
    [1127.3, -242],
  ]
  section(
    k,
    p,
    [
      [0, 9],
      [0, 12.9, brown],
      [0.9, 12.7, flat(timber)],
      [0.9, 12.95, flat(dark)],
      [-4.3, 16, tiles],
    ],
    true
  )
  fill(k, shifted(p, -4.3, true), 16, tiles)
}

/** Buff brick with render above, and a drum below a broad gable. */
function cinema(s: Site) {
  const { k } = s
  const base = buff
  // Passage between the store and the cinema.
  front(s, point(28), point(29), { brick: brown, top: 13.2, coping: '#6f6a62' }, (w) => {
    const g = paving(s, point(28), point(29), w / 2)
    k.box(w / 2, g + 1.2, 0.04, w - 0.2, 2.4, 0.08, '#34373a')
    for (let i = 0; i < 9; i++) k.box(0.3 + i * 0.32, g + 1.2, 0.1, 0.05, 2.3, 0.05, '#575b5e')
  })
  const eave = 15.35,
    ridge = 17.6
  const corners: Record<'sw' | 'se' | 'ne' | 'nw', Vec2> = {
    sw: [1159.7, -231.9],
    se: [1186.05, -232.95],
    ne: [1185.4, -247.2],
    nw: [1159, -246],
  }
  const { sw, se, ne, nw } = corners
  const gableTop = (w: number): Vec2[] => [
    [0, eave],
    [w / 2, ridge - 0.1],
    [w, eave],
  ]
  const span = Math.hypot(ne[0] - se[0], ne[1] - se[1])
  // Render on brick: one colour stands on the other without a step.
  front(s, nw, sw, { brick: render, base: 6.6, top: gableTop(span) }, (w) => {
    k.box(w * 0.5, 11, 0.08, 0.12, 8, 0.12, dark)
  })
  front(s, point(29), point(30), { brick: base, top: 6.6 }, (w) => bands(k, 0, w, 0))
  for (const i of [30, 31]) front(s, point(i), point(i + 1), { brick: base, top: 6.6 })
  // Low front with a row of white doors and a strip of windows below its flat roof.
  const box = [point(31), point(32), point(33), point(34)]
  front(s, box[1], box[2], { brick: base, top: 6.6 }, (w) => {
    const g = paving(s, box[1], box[2], w / 2)
    bands(k, 9.5, w, g, 5)
    k.box(4.9, g + 1.15, 0.02, 9.2, 2.3, 0.08, '#e3e2dc')
    for (let i = 0; i <= 10; i++) k.box(0.3 + i * 0.92, g + 1.15, 0.065, 0.03, 2.2, 0.02, '#aaaaa4')
    k.box(4.9, g + 2.36, 0.04, 9.3, 0.08, 0.12, '#b5b3aa')
    k.box(w / 2, 6.5, 0.03, w, 0.16, 0.1, '#d9cfb9')
  })
  front(s, box[2], box[3], { brick: base, top: 6.6 }, (w) => bands(k, 0, w, 0, 5))
  for (let i = 0; i < 3; i++)
    along(k, box[i], box[i + 1], (w) => {
      glazing(k, {
        x: 0,
        w,
        low: 6.6,
        top: 8.05,
        cols: Math.max(1, Math.round(w / 1.4)),
        rows: 2,
        glass: 'glass:#66767d',
        deep: 0,
      })
    })
  section(
    k,
    [[1160.4, -230.2], ...box.slice(1), [1174.4, -233]],
    [
      [0, 8.05],
      [0.45, 8.02, flat(dark)],
      [0.45, 8.3, flat(dark)],
      [-1.5, 8.42, felt],
    ]
  )
  fill(k, [...box, [1174.4, -232.6], [1159.8, -232]], 8.4, felt)
  front(s, sw, [1174.45, -232.5], { brick: render, base: 6.6, top: eave })
  front(s, [1174.45, -232.45], se, { brick: base, top: 6.6 }, (w) => {
    const g = paving(s, point(34), point(35), w / 2)
    bands(k, 0, w, g, 5)
    k.box(w / 2, 6.66, 0.03, w, 0.14, 0.1, '#d9cfb9')
  })
  front(s, [1174.45, -232.45], se, { brick: render, base: 6.6, top: eave }, (w) => {
    k.box(w / 2 - 4, 14.1, 0.02, 9, 0.16, 0.08, '#77736a')
    k.box(w - 0.25, 7.6, 0.08, 0.12, 15, 0.12, dark)
  })
  front(s, ne, nw, { brick: render, base: 13.4, top: eave })
  const over = (p: Vec2, dx: number, dz: number, y: number): Point => [p[0] + dx, y, p[1] + dz]
  const mid = (p: Vec2, q: Vec2): Vec2 => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
  const [e, w] = [mid(se, ne), mid(sw, nw)]
  const drop = eave - 0.24
  const lead = flat('#98a1a5')
  sloped(
    k,
    [over(sw, -0.5, 0.85, drop), over(se, 1, 0.85, drop), over(e, 1, 0, ridge), over(w, -0.5, 0, ridge)],
    lead
  )
  sloped(
    k,
    [over(ne, 1, -0.85, drop), over(nw, -0.5, -0.85, drop), over(w, -0.5, 0, ridge), over(e, 1, 0, ridge)],
    lead
  )
  // White undersides and edges of the roof.
  const under = (a: Point, b: Point, c: Point, d: Point) => {
    const low = (p: Point): Point => [p[0], p[1] - 0.22, p[2]]
    const [p, q, r, t] = [a, b, c, d].map(low)
    k.tri(p, r, q, '#d6d4cb')
    k.tri(p, t, r, '#d6d4cb')
  }
  under(over(sw, -0.5, 0.85, drop), over(se, 1, 0.85, drop), over(e, 1, 0, ridge), over(w, -0.5, 0, ridge))
  under(over(ne, 1, -0.85, drop), over(nw, -0.5, -0.85, drop), over(w, -0.5, 0, ridge), over(e, 1, 0, ridge))
  const trim = (a: Point, b: Point) => k.rod(a[0], a[1] - 0.1, a[2], b[0], b[1] - 0.1, b[2], 0.14, white, 4)
  for (const x of [1, -0.5]) {
    const [p, q, r] = x > 0 ? [se, e, ne] : [sw, w, nw]
    trim(over(p, x, 0.85, drop), over(q, x, 0, ridge))
    trim(over(q, x, 0, ridge), over(r, x, -0.85, drop))
  }
  trim(over(sw, -0.5, 0.85, drop), over(se, 1, 0.85, drop))
  trim(over(ne, 1, -0.85, drop), over(nw, -0.5, -0.85, drop))

  // The drum in front of the gable.
  const centre: Vec2 = [1182, -240],
    r = 8.05
  const n = 16,
    from = 1.03,
    to = -0.99
  const arc = Array.from({ length: n + 1 }, (_, i): Vec2 => {
    const t = from + ((to - from) * i) / n
    return [centre[0] + r * Math.cos(t), centre[1] + r * Math.sin(t)]
  })
  arc[0] = point(35)
  arc[n] = point(42)
  const slot = 3
  const g = paving(s, point(38), point(39), 1)
  for (let i = 0; i < n; i++) {
    const glazed = i >= n - slot && i < n - 1
    front(s, arc[i], arc[i + 1], { brick: base, top: glazed ? g + 0.35 : 11.3 }, (w) => {
      if (glazed)
        glazing(k, { x: 0, w, low: g + 0.35, top: 12.5, cols: 1, rows: 13, glass: 'glass:#475862', deep: 0 })
      else {
        bands(k, 0, w + 0.02, g, 5)
        if (i >= 2)
          glazing(k, { x: 0, w, low: 11.3, top: 12.5, cols: 1, rows: 2, glass: 'glass:#8296a0', deep: 0.03 })
        else k.box(w / 2, 11.9, -0.05, w + 0.02, 1.2, 0.1, buff.tint)
      }
      k.box(w / 2, 6.6, 0.02, glazed ? 0.01 : w + 0.02, 0.1, 0.06, '#d9cfb9')
      if (i === 9) glazing(k, { x: 0.2, w: 0.55, low: 4.8, top: 5.5, deep: -0.02 })
    })
  }
  const drum: Cut[] = [
    [0, 12.5],
    [0.12, 12.5, render],
    [0.12, 13.4, render],
    [0.32, 13.45, flat(dark)],
    [0.32, 13.65, flat(dark)],
    [-1, 13.75, metalRoof],
  ]
  section(k, arc, drum)
  fill(k, arc, 13.7, metalRoof)
  // Render from the drum up to the roof, with the gable on it.
  front(s, se, ne, { brick: render, base: 12.6, top: gableTop(span) })
  front(s, point(42), ne, { brick: render, base: 0, top: 14 })
}

export function graftonSouth(s: Site) {
  service(s)
  store(s)
  cinema(s)
}
