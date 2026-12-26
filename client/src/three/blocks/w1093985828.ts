import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { ground, plane, side, soldiers, type Item } from '../regional/catharineParts'
import { board, onEdge, onFront, pipe, type Site } from '../regional/gwydirParts'
import { coat, dim, panel, shaded, sheet } from '../regional/homeFinish'
import { holland as plan } from '../regional/rossPlan'
import { at, P, slates } from '../regional/rossParts'
import type { BuildingDetail } from './types'

// Three town houses at Holland Place, by CDC Studio for HTS Estates (planning
// 17/1527/FUL). The front and the south gable follow John Sutton's picture of
// 11 April 2023, https://www.geograph.org.uk/photo/7453175, and a picture of the front
// before the scaffold came down on the architect's page,
// https://cdcstudio.co.uk/projects/dutchs-corner. The survey of 2019 is older than the
// houses, so eaves and ridge are measured in the picture beside No. 2. The back is not
// on any picture and is an estimate.
const buff = coat('gault:#c7b897'),
  slate = coat('slate:#474b52'),
  felt = coat('felt:#5d6062')
const frame = '#292b2e',
  bronze = '#a18e6e',
  stone = '#cdbf9f',
  black = '#212326',
  slat = '#6b4433'
const { wide, deep, main, bays, out, doors, yard, walls } = plan
const eaves = 6.3,
  ridge = 9.4,
  crest = 4,
  low = 3.25
const bands: [number, typeof buff][] = [[99, buff]]

const window = (
  mid: number,
  w: number,
  sillAt: number,
  top: number,
  { ledge = true, head = true, glass = 'glass:#4c6c8c' } = {}
): Item => ({
  from: mid - w / 2,
  to: mid + w / 2,
  low: sillAt,
  top,
  deep: 0.12,
  paint: (k, o) => {
    const z = -o.deep,
      h = top - sillAt,
      y = sillAt + h / 2
    sheet(k, mid - w / 2 + 0.03, mid + w / 2 - 0.03, sillAt + 0.03, top - 0.03, z + 0.012, glass)
    for (const t of [-1, 1]) {
      k.box(mid + t * (w / 2 - 0.03), y, z + 0.035, 0.06, h, 0.07, frame)
      k.box(mid, y + t * (h / 2 - 0.03), z + 0.035, w - 0.12, 0.06, 0.07, frame)
    }
    if (head) soldiers(k, mid - w / 2, mid + w / 2, top, shaded(buff, 0.96))
    if (ledge) k.box(mid, sillAt - 0.055, -0.03, w + 0.3, 0.11, 0.18, stone)
  },
})
/** Dark door under a light and a pale lintel. */
const entrance = (mid: number): Item => ({
  from: mid - 0.52,
  to: mid + 0.52,
  top: 2.72,
  deep: 0.14,
  paint: (k, o) => {
    const z = -o.deep,
      h = 2.12
    for (const t of [-1, 1])
      k.box(mid + t * 0.49, (o.low + o.top) / 2, z + 0.04, 0.06, o.top - o.low, 0.08, frame)
    for (const y of [o.low + h + 0.03, o.top - 0.03]) k.box(mid, y, z + 0.04, 0.92, 0.06, 0.08, frame)
    sheet(k, mid - 0.46, mid + 0.46, o.low + h + 0.06, o.top - 0.06, z + 0.012, 'glass:#3a444c')
    k.box(mid, o.low + h / 2, z + 0.02, 0.92, h, 0.045, '#33373b')
    for (let i = 1; i < 6; i++)
      sheet(
        k,
        mid - 0.46 + i * 0.153 - 0.005,
        mid - 0.46 + i * 0.153 + 0.005,
        o.low + 0.03,
        o.low + h - 0.03,
        z + 0.0445,
        '#1f2225'
      )
    k.box(mid + 0.36, o.low + 1.05, z + 0.07, 0.03, 0.5, 0.04, '#b9bdbe')
    k.box(mid, o.low - 0.04, 0.03, 1.1, 0.08, 0.34, '#8f8b84')
    k.box(mid, o.top + 0.11, 0.008, 1.36, 0.22, 0.03, stone)
  },
})
function front(k: Kit, s: Site) {
  const upper = [1.6, 3.85, 6.55, 8.8, 11.75, 13.95].map((x) => window(x, 0.94, 3.85, 5.42))
  side(
    k,
    s,
    P([0, 0]),
    P([wide, 0]),
    { tops: eaves, bands, items: [...upper, ...doors.map(entrance)] },
    (w) => {
      // Black board under the slates.
      k.box(w / 2, eaves - 0.12, 0.03, w, 0.3, 0.06, black)
      k.box(w / 2, eaves + 0.02, 0.13, w + 0.1, 0.1, 0.16, '#34373b')
      for (const x of [5.12, 14.95]) {
        pipe(k, x, s.grade(x, 0.1), eaves - 0.2, 0.07, black, 0.045)
        for (const y of [1.4, 3.4, 5.4]) k.box(x, y, 0.04, 0.12, 0.05, 0.08, black)
      }
      for (const x of [2.75, 7.7, 12.8]) {
        k.box(x, 5.6, 0.01, 0.15, 0.13, 0.03, '#b69c63')
        k.box(x, 5.6, 0.026, 0.09, 0.08, 0.01, '#4a4334')
      }
    }
  )
  // Box bays: a bronze frame round glass and a slatted panel on the side of the door.
  bays.forEach(([a, b], i) => {
    const door = doors[i] > (a + b) / 2 ? 1 : -1,
      mid = (a + b) / 2,
      w = b - a,
      [y0, sill, head, top] = [0.36, 0.74, 2.72, 3.02]
    const foot = Math.min(s.grade(a, out), s.grade(b, out)) - 0.12
    k.at(mid, 0, out, 0, () => {
      // Brick foot of the bay.
      for (const [x, d, yaw, long] of [
        [0, 0, 0, w - 0.06],
        [w / 2 - 0.03, -out / 2, Math.PI / 2, out],
        [-w / 2 + 0.03, -out / 2, -Math.PI / 2, out],
      ])
        k.at(x, 0, d - (yaw ? 0 : 0.03), yaw, () => panel(k, -long / 2, long / 2, foot, y0, 0, buff))
      k.box(0, (y0 + sill) / 2, -out / 2, w, sill - y0, out, bronze)
      k.box(0, (head + top) / 2, -out / 2, w, top - head, out, bronze)
      for (const t of [-1, 1])
        k.box(t * (w / 2 - 0.22), (sill + head) / 2, -out / 2, 0.44, head - sill, out, bronze)
      // Joints of the cladding on the two sides.
      for (const t of [-1, 1])
        for (const d of [0.26, 0.5])
          k.box((t * w) / 2 + t * 0.001, (y0 + top) / 2, -d, 0.004, top - y0, 0.008, dim(bronze, 0.7))
      const [l, r] = [-w / 2 + 0.44, w / 2 - 0.44],
        split = door > 0 ? r - 0.52 : l + 0.52,
        [g0, g1] = door > 0 ? [l, split] : [split, r],
        [p0, p1] = door > 0 ? [split, r] : [l, split],
        z = -0.16
      sheet(k, g0, g1, sill, head, z, 'glass:#6d8186')
      for (const x of [g0 + 0.025, g1 - 0.025])
        k.box(x, (sill + head) / 2, z + 0.03, 0.05, head - sill, 0.06, frame)
      for (const y of [sill + 0.025, head - 0.025])
        k.box((g0 + g1) / 2, y, z + 0.03, g1 - g0 - 0.1, 0.05, 0.06, frame)
      sheet(k, p0, p1, sill, head, z - 0.01, dim(slat, 0.45))
      for (let n = 0; n < 26; n++)
        k.box(
          (p0 + p1) / 2,
          sill + 0.04 + n * 0.076,
          z + 0.02,
          p1 - p0,
          0.045,
          0.05,
          n % 3 ? slat : dim(slat, 1.12)
        )
      // Lead cap, wider than the box.
      k.box(0, top + 0.05, -out / 2 + 0.03, w + 0.16, 0.1, out + 0.1, '#373a3f')
      k.box(0, top + 0.13, -out / 2 - 0.05, w - 0.3, 0.07, out - 0.12, '#45494f')
    })
  })
}
function ends(k: Kit, s: Site) {
  const tops: Vec2[] = [
    [0, eaves],
    [crest, ridge],
    [main, eaves],
  ]
  // South gable to Holland Place: X runs from the street.
  const texture: Item = {
    from: 3.2,
    to: 6.62,
    low: 0.5,
    top: 2.42,
    deep: 0.035,
    paint: (k) => {
      // Bricks on end, every other one standing out.
      const [from, to, low, top] = [3.2, 6.62, 0.5, 2.42],
        n = 31,
        w = to - from
      panel(k, from, to, low, top, -0.03, shaded(buff, 0.86))
      for (let i = 0; i < n; i++)
        for (let r = 0; r < 8; r++)
          if ((i + r) % 2 === 0)
            k.box(
              from + ((i + 0.5) * w) / n,
              low + ((r + 0.5) * (top - low)) / 8,
              -0.016,
              w / n - 0.02,
              0.215,
              0.028,
              '#c2b392'
            )
    },
  }
  side(
    k,
    s,
    P([wide, 0]),
    P([wide, main]),
    {
      tops,
      bands,
      items: [
        window(3.95, 0.52, 5.55, 7.72, { ledge: false, head: false }),
        texture,
        window(6.96, 0.66, 0.5, 2.42, { ledge: false, head: false, glass: 'glass:#35575a' }),
      ],
    },
    () => {
      k.box(3.95, 5.52, 0.05, 0.62, 0.05, 0.18, frame)
      for (const [x, y] of [
        [1.15, 2.6],
        [2.6, 2.3],
      ]) {
        k.box(x, y, 0.05, 0.14, 0.15, 0.1, '#b69c63')
        k.box(x, y - 0.02, 0.103, 0.08, 0.08, 0.008, '#59502f')
      }
      // Company plates by the corner, too small to read in the picture.
      k.box(0.36, 1.62, 0.015, 0.3, 0.36, 0.02, '#a59a4e')
      k.box(0.36, 1.52, 0.027, 0.3, 0.13, 0.006, '#d8d6cb')
      k.box(0.5, 0.86, 0.015, 0.48, 0.36, 0.02, '#66688c')
    }
  )
  side(k, s, P([wide, main]), P([wide, deep]), { tops: low, bands })
  // North gable, close to No. 2.
  side(k, s, P([0, deep]), P([0, main]), { tops: low, bands })
  side(k, s, P([0, main]), P([0, 0]), { tops: tops.map(([x, y]): Vec2 => [main - x, y]).reverse(), bands })
}
function back(k: Kit, s: Site) {
  const glazed = (x: number): Item =>
    window(x, 2.7, 0.12, 2.4, { ledge: false, head: false, glass: 'glass:#43545c' })
  side(
    k,
    s,
    P([wide, deep]),
    P([0, deep]),
    { tops: low, bands, items: [2.55, 7.65, 12.75].map(glazed) },
    (w) => {
      for (const x of [2.55, 7.65, 12.75]) k.box(x, 1.26, -0.08, 0.06, 2.2, 0.07, frame)
      k.box(w / 2, low + 0.03, 0.02, w + 0.1, 0.09, 0.1, '#373a3f')
    }
  )
  side(k, s, P([wide, main]), P([0, main]), {
    tops: eaves,
    bands,
    base: low - 0.2,
    items: [1.4, 3.7, 6.5, 8.8, 11.6, 13.9].map((x) => window(x, 0.94, 4, 5.42)),
  })
  const deck = low - 0.06
  plane(
    k,
    s,
    felt,
    deck,
    at([0, main], deck),
    at([wide, main], deck),
    at([wide, deep], deck),
    at([0, deep], deck)
  )
  for (const u of [2.55, 7.65, 12.75]) {
    k.box(u, deck + 0.1, -8.9, 1.3, 0.22, 1.1, '#3f4347')
    k.box(u, deck + 0.225, -8.9, 1.14, 0.03, 0.94, 'glass:#5f7482')
  }
}
function roofs(k: Kit, s: Site) {
  const o = 0.14,
    [l, r] = [-0.04, wide + 0.05]
  const f = (ridge - eaves) / crest,
    b = (ridge - eaves) / (main - crest)
  slates(
    k,
    s,
    slate,
    eaves,
    at([l, -o], eaves - f * o),
    at([r, -o], eaves - f * o),
    at([r, crest], ridge),
    at([l, crest], ridge)
  )
  slates(
    k,
    s,
    slate,
    eaves,
    at([l, main + o], eaves - b * o),
    at([r, main + o], eaves - b * o),
    at([r, crest], ridge),
    at([l, crest], ridge)
  )
  // Thin dark edge along both gables.
  for (const u of [r, l])
    for (const [v, y, V] of [
      [-o, eaves - f * o, crest],
      [main + o, eaves - b * o, crest],
    ])
      k.rod(u, y - 0.03, -v, u, ridge - 0.02, -V, 0.05, '#2f3236', 5)
  k.rod(l, ridge + 0.01, -crest, r, ridge + 0.01, -crest, 0.06, '#3a3d43', 6)
  k.box(wide / 2, eaves - 0.1, -main - 0.08, wide + 0.1, 0.14, 0.18, black)
  // Two roof lights to each house, and a lead box dormer behind.
  const lean = Math.atan(f),
    v = 2.35
  for (const u of [1.8, 4, 6.4, 8.5, 11.3, 13.7]) {
    k.box(u, eaves + f * v + 0.04, -v, 0.72, 0.07, 1, '#2d3033', lean)
    k.box(u, eaves + f * v + 0.075, -v, 0.6, 0.02, 0.86, 'glass:#6f8496', lean)
  }
  for (const u of [2.55, 7.65, 12.75]) {
    const top = 8.62,
      at0 = 5.05,
      at1 = 6.4
    k.box(u, (7.3 + top) / 2, -(at0 + at1) / 2, 2.1, top - 7.3, at1 - at0, '#4a4e54')
    k.box(u, top + 0.04, -(at0 + at1) / 2 + 0.02, 2.24, 0.08, at1 - at0 + 0.16, '#373a3f')
    k.at(u, 0, -at1 - 0.004, Math.PI, () => {
      sheet(k, -0.85, 0.85, 7.62, top - 0.14, 0.004, 'glass:#5b7288')
      for (const x of [-0.85, 0, 0.85]) k.box(x, (7.62 + top - 0.14) / 2, 0.015, 0.06, top - 7.76, 0.04, frame)
    })
  }
}
function yards(k: Kit, s: Site) {
  if (k.scope === 'building') return
  ground(k, 0.02, 'flags:#b0aba1', [0.1, 0.02], [wide, 0.02], [wide, yard + 0.1], [0.1, yard + 0.1])
  // Tarmac of the lane as far as the gable, and paving behind the houses.
  ground(
    k,
    0.014,
    'asphalt:#8d8a87',
    [wide, 0.6],
    [wide + 4.4, 0.6],
    [wide + 4.4, -deep - 0.4],
    [wide, -deep - 0.4]
  )
  ground(k, 0.016, 'pavers:#a39e95', [0.1, -deep], [wide, -deep], [wide, -deep - 2.6], [0.1, -deep - 2.6])
  const high = 0.88
  const wall = (a: Vec2, b: Vec2, half = 0.11) => {
    const foot = Math.max(s.grade(a[0], a[1]), s.grade(b[0], b[1])),
      top = foot + high
    const n = Math.hypot(b[0] - a[0], b[1] - a[1]),
      [x, z] = [((b[0] - a[0]) / n) * half, ((b[1] - a[1]) / n) * half]
    const c: Vec2[] = [
      [a[0] - z, a[1] + x],
      [b[0] - z, b[1] + x],
      [b[0] + z, b[1] - x],
      [a[0] + z, a[1] - x],
    ]
    c.forEach((p, i) => side(k, s, p, c[(i + 1) % 4], { tops: top - 0.1, bands }))
    // Bricks on edge along the top.
    onEdge(k, a, b, (w) => {
      k.box(w / 2, top - 0.05, 0, w + 0.02, 0.1, 2 * half + 0.02, '#c0b190')
      const m = Math.round(w / 0.15)
      for (let i = 1; i < m; i++) k.box((i * w) / m, top - 0.05, 0, 0.008, 0.104, 2 * half + 0.024, '#978b74')
    })
  }
  for (const [a, b] of walls) if (b - a > 0.3) wall([a, yard], [b, yard])
  wall([5.17, 0.12], [5.17, yard - 0.11], 0.1)
  wall([wide - 0.11, 0.02], [wide - 0.11, yard - 0.11])
  terrain(k, () => {
    // Wheeled bins behind the walls.
    for (const [u, tint] of [
      [4.7, '#2a2d30'],
      [7.6, '#26303f'],
      [10.35, '#2a2d30'],
    ] as const) {
      k.box(u, 0.5, 1.5, 0.52, 0.95, 0.6, tint)
      k.box(u, 1.01, 1.5, 0.56, 0.07, 0.66, dim(tint, 1.25))
    }
  })
  // Name of the lane on two posts, beside the gable.
  const [x, z] = [wide + 0.75, -1.9]
  k.at(x, s.grade(x, z), z, Math.PI / 2, () => {
    for (const t of [-0.36, 0.36]) k.box(t, 0.42, -0.02, 0.06, 0.84, 0.04, black)
    k.box(0, 0.9, 0, 1.05, 0.26, 0.03, '#eef0ee')
    board(k, 0, 0.9, 0.018, 1.03, 0.24, (c, w, h) => {
      c.fillStyle = '#f1f3f1'
      c.fillRect(0, 0, w, h)
      c.strokeStyle = '#1c1d1f'
      c.lineWidth = h * 0.03
      c.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h * 0.9)
      c.fillStyle = '#1c1d1f'
      c.font = `600 ${Math.round(h * 0.5)}px Georgia, serif`
      c.fillText('HOLLAND PLACE', w / 2, h * 0.4, w * 0.9)
      c.font = `600 ${Math.round(h * 0.2)}px Georgia, serif`
      c.fillText('NOS 1-5', w / 2, h * 0.79)
    })
  })
  // Lit bollards.
  for (const v of [0.9, 6.3]) {
    const u = wide + 0.75
    k.at(u, s.grade(u, -v), -v, 0, () => {
      k.cyl(0, 0.45, 0, 0.075, 0.075, 0.9, black, 10)
      k.cyl(0, 0.97, 0, 0.07, 0.07, 0.12, '#dcdccf', 10)
      k.cyl(0, 1.06, 0, 0.02, 0.085, 0.09, black, 10)
    })
  }
}
export default {
  id: 'w1093985828',
  name: 'Town houses, Holland Place',
  view: [2024.6, 724.4, 2033.4, 719.3, 3],
  mass: (k, b) => {
    onFront(k, b, plan.edge, (s) => {
      front(k, s)
      ends(k, s)
      back(k, s)
      roofs(k, s)
      yards(k, s)
    })
    return true
  },
} satisfies BuildingDetail
