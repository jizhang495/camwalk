import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { board as lettering, onEdge, pitch, pipe, ridge, verge, type Site } from '../regional/gwydirParts'
import { coat, dim, panel, sheet } from '../regional/homeFinish'
import {
  black,
  block,
  brick,
  copper,
  edging,
  flatRoof,
  glazing,
  hungTile,
  inCourt,
  stain,
  white,
  windowed,
} from '../regional/stMartinParts'
import { court, garage, house, low, store } from '../regional/stMartinPlan'
import { front, run, type Item } from '../regional/sturtonYardParts'
import type { BuildingDetail } from './types'

// Former vicarage of St Martin's on the south side of the court, built with the
// church in 1960 to 1961 and let since. Three equal bays between brick piers,
// with one white window each over hung tiles, below a roof of big brown tiles.
// Seen on: the court and snow views in the case study named in stMartinParts.ts.
// The survey gives the eaves at 5.0 m, the ridge at 7.6 m and the flat hood over
// the ground floor at 3.1 m. The garden front and the south gable are estimates.
// The garage closes the court towards the road. The map leaves it out, together
// with a lower flat store behind it, of which only the height is known.
const tile = coat('concrete:#4a403b'),
  pale = 'glass:#8c979a',
  frosted = 'glass:#a9b8b6',
  piers = [1.04, 4.46, 7.88, 11.3],
  rise = 0.531
/** Clear width between two piers. */
const bays = piers.slice(1).map((b, i): Vec2 => [piers[i] + (i ? 0.18 : 0.36), b - (i < 2 ? 0.18 : 0.36)])

const upper = ([from, to]: Vec2): Item => ({
  from,
  to,
  low: 3.12,
  top: 4.93,
  deep: 0.07,
  paint: (k, o) => {
    const sill = 3.86
    panel(k, o.x - o.w / 2, o.x + o.w / 2, o.low, sill, -0.035, hungTile)
    glazing(
      k,
      { ...o, low: sill },
      [
        { wide: 1.95, glass: 'glass:#c6c1ae' },
        { wide: 1.05, glass: 'glass:#adaea0', bars: [0.62], hinged: white },
      ],
      { frame: white, f: 0.065 }
    )
    k.box(o.x, sill - 0.01, -0.01, o.w, 0.05, 0.12, white)
  },
})
const lights = (from: number, to: number): Item =>
  windowed(
    from,
    to,
    2.3,
    2.62,
    [
      { wide: 1, glass: pale },
      { wide: 1, glass: pale },
      { wide: 1, glass: pale },
    ],
    {
      deep: 0.07,
      f: 0.045,
    }
  )
const under = (from: number, to: number): Item =>
  windowed(from, to, 1.08, 2.3, [{ wide: 1, glass: frosted, bars: [0.36, 0.68], hinged: white }], {
    deep: 0.07,
    f: 0.045,
    sill: white,
  })
/** White front of the middle bay: door between two windows over panels. */
const entrance = ([from, to]: Vec2): Item => ({
  from,
  to,
  top: 2.7,
  deep: 0.09,
  paint: (k, o) => {
    const z = -0.05,
      head = 2.08,
      [l, r] = [o.x - o.w / 2, o.x + o.w / 2],
      [a, b] = [l + 0.36 * o.w, l + 0.36 * o.w + 0.86]
    k.box(o.x, (head + o.top) / 2, z, o.w, o.top - head, 0.06, white)
    k.box(o.x, 2.42, 0.03, 0.17, 0.12, 0.1, '#f3e6bd')
    for (const [p, q] of [
      [l, a],
      [b, r],
    ] as Vec2[]) {
      glazing(k, { x: (p + q) / 2, w: q - p, low: o.low + 0.95, top: head, deep: 0.09 }, [
        { wide: 1, glass: frosted, bars: [0.8] },
      ])
      k.box((p + q) / 2, o.low + 0.475, z, q - p, 0.95, 0.06, white)
      k.box((p + q) / 2, o.low + 0.95, z + 0.05, q - p, 0.04, 0.06, '#dcdedb')
    }
    for (const e of [a, b]) k.box(e, (o.low + head) / 2, z + 0.02, 0.07, head - o.low, 0.1, white)
    k.box((a + b) / 2, (o.low + head) / 2, z, b - a - 0.07, head - o.low - 0.03, 0.05, '#e4e6e4')
    sheet(k, a + 0.16, b - 0.16, o.low + 1.02, head - 0.14, z + 0.03, frosted)
    k.box(a + 0.12, o.low + 1.02, z + 0.05, 0.03, 0.17, 0.05, '#b9b6a6')
    k.box(l + 0.4 * (a - l) + 0.15, o.low + 0.62, z + 0.035, 0.26, 0.05, 0.02, '#8b8c88')
    k.box(o.x, o.low - 0.03, 0.05, o.w, 0.08, 0.2, '#b8b3a6')
  },
})

function walls(k: Kit, s: Site) {
  const { u, v, top } = house
  front(
    k,
    s,
    run('west', u[0], ...v),
    {
      eaves: top,
      coats: [brick],
      items: [
        ...bays.map(upper),
        lights(bays[0][0], bays[0][1]),
        under(bays[0][0] + 1.02, bays[0][0] + 1.92),
        entrance(bays[1]),
        lights(bays[2][0], bays[2][1]),
        under(bays[2][0] + 1.12, bays[2][0] + 2.02),
      ],
    },
    (x) => {
      // Lead aprons at the foot of the piers, over the hood.
      for (const p of piers.slice(1, 3)) k.box(x(p), low + 0.07, 0.03, 0.36, 0.13, 0.08, copper)
      // Blue notice board beside the first window. Its text cannot be read.
      const at = x(bays[0][0] + 0.52)
      k.box(at, 1.62, 0.03, 0.72, 0.98, 0.05, '#1e2f74')
      lettering(
        k,
        at,
        1.62,
        0.058,
        0.64,
        0.9,
        (c, w, h) => {
          c.fillStyle = '#24398a'
          c.fillRect(0, 0, w, h)
          c.fillStyle = '#e8c93e'
          c.beginPath()
          c.arc(w / 2, h * 0.4, w * 0.24, 0, 7)
          c.fill()
          c.fillRect(w * 0.12, h * 0.07, w * 0.76, h * 0.07)
          c.fillStyle = '#dfe4f2'
          for (const y of [0.7, 0.78, 0.86]) c.fillRect(w * 0.16, h * y, w * 0.68, h * 0.035)
        },
        { scale: 220 }
      )
      // Two hanging baskets by the door.
      for (const p of piers.slice(1, 3)) {
        k.rod(x(p), 1.98, 0.02, x(p), 1.98, 0.22, 0.012, black, 4)
        k.ball(x(p), 1.72, 0.2, 0.14, 0.16, 0.14, 'foliage:#5e6f42')
      }
      pipe(k, x(v[0]) + 0.2, low, top - 0.1, 0.07, '#4b4644', 0.035)
    }
  )
  // Blank gables, as far as the photographs show them.
  const peak = top + rise * ((u[1] - u[0]) / 2),
    ends: Vec2[] = [
      [u[0], top],
      [(u[0] + u[1]) / 2, peak],
      [u[1], top],
    ]
  front(k, s, run('north', v[0], ...u), { eaves: top, coats: [brick], tops: ends })
  const small = (from: number, to: number, sill: number): Item =>
    windowed(from, to, sill, sill + 1.1, [{ wide: 1, glass: pale, bars: [0.7], hinged: white }], {
      sill: '#c9c4b5',
    })
  front(k, s, run('south', v[1], ...u), {
    eaves: top,
    coats: [brick],
    tops: ends,
    items: [small(19, 20, 1.05), small(19, 20, 3.75)],
  })
  const wide = (from: number, to: number, sill: number, h: number): Item =>
    windowed(
      from,
      to,
      sill,
      sill + h,
      [
        { wide: 1.4, glass: pale },
        { wide: 1, glass: pale, bars: [0.66], hinged: white },
      ],
      { sill: '#c9c4b5' }
    )
  front(k, s, run('east', u[1], ...v), {
    eaves: top,
    coats: [brick],
    items: [
      wide(1.9, 3.9, 3.72, 1.15),
      wide(5.3, 7.05, 3.72, 1.15),
      wide(8.5, 10.5, 3.72, 1.15),
      wide(1.9, 3.9, 1, 1.25),
      {
        from: 5.5,
        to: 6.9,
        top: 2.2,
        deep: 0.09,
        paint: (k, o) =>
          glazing(k, o, [
            { wide: 1, glass: pale, bars: [0.4], hinged: white },
            { wide: 0.6, glass: pale },
          ]),
      },
      wide(8.5, 10.5, 1, 1.25),
    ],
  })
}

function roof(k: Kit, s: Site) {
  const { u, v, top } = house,
    run = (u[1] - u[0]) / 2,
    out = 0.34,
    over = 0.16,
    side = {
      eaves: top + 0.03,
      run,
      rise: rise * run,
      out,
      ends: [over, over] as Vec2,
      paint: tile,
      trim: '#2f2926',
      gutter: '#2a2827',
    }
  pitch(k, s, [u[0], v[0]], [u[0], v[1]], side)
  pitch(k, s, [u[1], v[1]], [u[1], v[0]], side)
  const mid = (u[0] + u[1]) / 2,
    peak = top + 0.03 + rise * run
  ridge(k, [mid, peak, v[0] - over], [mid, peak, v[1] + over], '#4a403b', 0.1)
  for (const [p, q] of [
    [
      [u[1], v[0]],
      [u[0], v[0]],
    ],
    [
      [u[0], v[1]],
      [u[1], v[1]],
    ],
  ] as [Vec2, Vec2][])
    onEdge(k, p, q, (w) =>
      verge(
        k,
        [
          [-out, top + 0.02 - out * rise],
          [w / 2, peak],
          [w + out, top + 0.02 - out * rise],
        ],
        over - 0.02,
        '#3a302c',
        0.17,
        0.05
      )
    )
  // Stack in two steps just in front of the ridge.
  const c = mid - 0.35
  block(k, { u: [c - 0.24, c + 0.24], v: [6.95, 7.36], top: 8.05 }, peak - 0.6, brick)
  block(k, { u: [c - 0.26, c + 0.26], v: [7.36, 7.86], top: 8.3 }, peak - 0.6, brick)
  k.box(c, 7.33, 7.4, 0.66, 0.12, 1.02, '#7b7d7b', 0, 0, 0.24)
  k.cyl(c, 8.52, 7.62, 0.085, 0.105, 0.42, '#8c5a45', 9)
  k.cyl(c, 8.14, 7.15, 0.09, 0.1, 0.16, '#8c5a45', 9)
}

/** The hood along the front carries on the copper edge of the church roof. */
function hood(k: Kit, s: Site) {
  const { u, v } = house,
    edge = 14.75
  edging(k, [edge, 0.15], [edge, v[1] + 0.05], low, { soffit: u[0] - edge })
  edging(k, [edge, v[1] + 0.05], [u[0], v[1] + 0.05], low)
  flatRoof(k, s, [edge, u[0]], [0.15, v[1] + 0.05], low)
}

function yard(k: Kit, s: Site) {
  const { u, v, top } = garage,
    g = s.grade(u[0], (v[0] + v[1]) / 2)
  // The 2021 Suez Road photograph shows narrow horizontal boards above
  // a dark door, the metal head rail and an oval plate on the left.
  front(k, s, run('west', u[0], ...v), {
    eaves: top - 0.05,
    coats: [brick],
    items: [
      {
        from: v[0] + 0.29,
        to: v[1] - 0.2,
        low: g + 0.03,
        top: top - 0.05,
        deep: 0.12,
        paint: (k, o) => {
          const door = 2.1 + g,
            z = -o.deep,
            left = o.x - o.w / 2
          k.box(o.x, (o.low + o.top) / 2, z + 0.02, o.w, o.top - o.low, 0.04, '#181513')
          const boards = (a: number, b: number, count: number, paint: string) => {
            const h = (b - a) / count
            for (let i = 0; i < count; i++)
              k.box(
                o.x,
                a + h * (i + 0.5),
                z + 0.058,
                o.w - 0.02,
                h - 0.012,
                0.04,
                dim(paint, 1 + (i % 3) * 0.035)
              )
          }
          boards(door, o.top, 7, '#352e2b')
          boards(o.low, door, 5, '#34251f')
          k.box(o.x, door, z + 0.096, o.w, 0.046, 0.04, 'metal:#938e86')
          k.box(o.x, o.low + 0.95, z + 0.1, 0.16, 0.04, 0.04, 'metal:#a5a5a0')
          // The plate's lettering is cut off by the edge of the photograph.
          k.ball(left + 0.4, o.low + 1.52, z + 0.081, 0.164, 0.065, 0.01, 'metal:#bb9561')
          k.ball(left + 0.4, o.low + 1.52, z + 0.092, 0.153, 0.055, 0.006, '#36271e')
        },
      },
    ],
  })
  for (const [side, line, span] of [
    ['north', v[0], u],
    ['south', v[1], u],
    ['east', u[1], v],
  ] as const)
    front(k, s, run(side, line, ...span), { eaves: top - 0.05, coats: [brick] })
  const cap = (box: typeof garage, tint: string) => {
    const e = 0.06,
      ring: Vec2[] = [
        [box.u[0] - e, box.v[1] + e],
        [box.u[1] + e, box.v[1] + e],
        [box.u[1] + e, box.v[0] - e],
        [box.u[0] - e, box.v[0] - e],
      ]
    ring.forEach((p, i) => edging(k, p, ring[(i + 1) % 4], box.top, { high: 0.16, tint, metal: '#5b5d5a' }))
    flatRoof(k, s, [box.u[0] - e, box.u[1] + e], [box.v[0] - e, box.v[1] + e], box.top)
  }
  cap(garage, stain)
  // Lower flat store. Doors and brick are estimates.
  const h = s.grade(store.u[0], 15.5)
  front(k, s, run('west', store.u[0], ...store.v), {
    eaves: store.top - 0.04,
    coats: [brick],
    items: [13.2, 16.25].map(
      (from): Item => ({
        from,
        to: from + 2.3,
        low: h + 0.03,
        top: store.top - 0.18,
        deep: 0.1,
        paint: (k, o) => {
          k.box(o.x, (o.low + o.top) / 2, -0.07, o.w, o.top - o.low, 0.05, '#5b5a55')
          for (let i = 1; i < 9; i++)
            k.box(
              o.x - o.w / 2 + (i * o.w) / 9,
              (o.low + o.top) / 2,
              -0.043,
              0.02,
              o.top - o.low - 0.08,
              0.012,
              '#474641'
            )
          k.box(o.x, o.low + 0.9, -0.03, 0.12, 0.04, 0.04, '#a5a5a0')
        },
      })
    ),
  })
  for (const [side, line, span] of [
    ['north', store.v[0], store.u],
    ['south', store.v[1], store.u],
    ['east', store.u[1], store.v],
  ] as const)
    front(k, s, run(side, line, ...span), { eaves: store.top - 0.04, coats: [brick] })
  cap(store, dim(stain, 1.1))
}

export default {
  id: 'w172640764',
  name: 'Former vicarage of St Martin’s',
  partOf: 'w165213144',
  view: [...court(3.6, 5.6), ...court(15.4, 6.2), 3.1],
  mass: (k, site) => {
    inCourt(k, site, (s) => {
      walls(k, s)
      roof(k, s)
      hood(k, s)
      yard(k, s)
    })
    return true
  },
} satisfies BuildingDetail
