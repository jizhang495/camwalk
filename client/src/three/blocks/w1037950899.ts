import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { awning, bulkhead, felt, flat, pipe, raise, shopHole } from '../regional/eastRoadParts'
import { splay, splayEnds } from '../regional/eastRoadPlan'
import type { Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { box, doors, eachWall, scanOf, sides, slopes, walling, type Light } from '../regional/tramYardParts'
import { along } from '../regional/wallFrame'
import { giovannis } from './burleighCafes'
import type { BuildingDetail } from './types'

// 44–45 Burleigh Street, at the corner of Adam and Eve Street: flats over a café.
// A tower of pale yellow brick holds a panel of grey-brown brick with two large
// corner windows, over a doorway that cuts the corner. Lower wings on both sides
// carry dark zinc dormers on the line of the wall. The corner and the first bay of
// each wing are scaled from N Chadwick’s view of 16 July 2023:
// https://www.geograph.org.uk/photo/7826233
// The name on the glass then is left out, because the tenant may have changed.
// The rest of the long side, the back and the ends are estimates. The roofs at
// 8.8 and 10 m follow the Environment Agency survey of 2019.
const yellow = 'gault:#c2a76f',
  dark = 'clay:#7c6c66',
  frame = 'enamel:#25282b',
  zinc = 'metal:#4a4e52',
  seam = 'metal:#3a3e41',
  glass = 'glass:#4c5a64',
  sky = 'glass:#7d8d97',
  cafeGlass = 'plateGlass:#b6cccb',
  brow = 6.55,
  roof = 8.8,
  back = 1,
  // The tower: along Adam and Eve Street, along Burleigh Street, and its heights.
  long = 4.4,
  short = 3.2,
  head = 2.65,
  top = 10

/** Window of plate glass in a dark frame, with posts and rails where they are given. */
function plate(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  posts: number[],
  rails: [number, number, number][],
  z = -0.1,
  pane = glass
) {
  const [x, y, w, h] = [(l + r) / 2, (low + high) / 2, r - l, high - low]
  k.box(x, y, z - 0.03, w, h, 0.03, pane)
  for (const u of [l + 0.035, r - 0.035]) k.box(u, y, z + 0.03, 0.07, h, 0.1, frame)
  for (const v of [low + 0.035, high - 0.035]) k.box(x, v, z + 0.03, w - 0.14, 0.07, 0.1, frame)
  for (const u of posts) k.box(u, y, z + 0.025, 0.075, h - 0.14, 0.09, frame)
  for (const [a, b, v] of rails) k.box((a + b) / 2, v, z + 0.02, b - a, 0.06, 0.08, frame)
}

const tall = (x: number, sill: number, w = 1.7, h = 2.5): Light => ({
  x,
  sill,
  w,
  h,
  deep: 0.12,
  ledge: frame,
  fill: (k) => {
    const [l, r] = [x - w / 2, x + w / 2],
      post = l + w * 0.62
    plate(
      k,
      l,
      r,
      sill,
      sill + h,
      [post],
      [
        [l, post, sill + h * 0.5],
        [post, r, sill + h * 0.5],
      ]
    )
  },
})

/** Zinc-clad dormer flush with the brick below, deep enough to meet the roof. */
function dormer(k: Kit, x: number, w = 2.1) {
  const [low, high, deep] = [brow - 0.02, 9.05, 1.6],
    y = (low + high) / 2,
    z = 0.03 - deep / 2
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.13), y, z, 0.26, high - low, deep, zinc)
    for (const d of [-0.5, -1]) k.box(x + s * (w / 2 + 0.006), y, d, 0.014, high - low - 0.1, 0.03, seam)
  }
  k.box(x, high - 0.12, z, w - 0.5, 0.24, deep, zinc)
  k.box(x, high + 0.02, z + 0.02, w + 0.1, 0.06, deep + 0.08, seam)
  k.box(x, y - 0.1, -0.24, w - 0.5, high - low - 0.2, 0.03, sky)
  const [l, r] = [x - w / 2 + 0.26, x + w / 2 - 0.26]
  plate(
    k,
    l,
    r,
    low + 0.04,
    high - 0.22,
    [l + (r - l) * 0.6],
    [
      [l, r, low + 0.75],
      [l, r, high - 0.95],
    ],
    -0.16,
    sky
  )
}

/** One face of the tower. The corner is at X = 0 and the wall runs to X = s · w. */
function tower(k: Kit, s: 1 | -1, w: number, window: number, panel: number) {
  const at = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
  const piece = (a: number, b: number, low: number, high: number, tint: string) => {
    const [l, r] = at(a, b)
    walling(k, box(l, low, r, high), tint)
  }
  const [a, b, c, d] = [3.5, 6.2, 6.6, 9.68]
  piece(0, panel, head, a, dark)
  piece(window, panel, a, b, dark)
  piece(0, panel, b, c, dark)
  piece(window, panel, c, d, dark)
  piece(panel, w, head, d, yellow)
  piece(0, w, d, top, yellow)
  // A wide pane next to the corner and a narrow one behind it.
  const post = window * 0.6
  for (const [low, high] of [
    [a, b],
    [c, d],
  ]) {
    const [l, r] = at(0.02, window),
      upper = low === c,
      rail = low + (high - low) * (upper ? 0.36 : 0.5)
    const rails: [number, number, number][] = [[l, r, rail]]
    if (upper) rails.push([...at(post, window), low + (high - low) * 0.78])
    plate(k, l, r, low, high, [s * post], rails, -0.1, upper ? sky : glass)
    k.box((l + r) / 2, low - 0.02, 0.01, r - l, 0.05, 0.12, frame)
    // Reveal of the brick beside the glass.
    const u = s * window
    k.box(u - s * 0.012, (low + high) / 2, -0.03, 0.024, high - low, 0.1, frame)
  }
  // Fine shadow round the panel.
  const [l, r] = at(panel - 0.012, panel + 0.012)
  k.box((l + r) / 2, (head + d) / 2, 0, r - l, d - head, 0.012, 'matte:#4d4642')
}

const model: BuildingDetail = {
  id: 'w1037950899',
  name: '44–45 Burleigh Street',
  view: [1083.2, -187, 1088.6, -174.6, 5],
  wall: scanOf(yellow),
  roof: 'matte:#5b5d5f',
  roofRise: 0,
  eaves: roof,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[4], p[5]),
      q = p.map(f.local)
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 3) {
        // Burleigh Street. The tower is at the right end.
        const wing = w - short,
          n = ground(w - 2)
        walling(k, box(0, base, wing, brow), yellow, [
          tall(2.45, 3.65, 1.75),
          tall(5.75, 3.65, 1.75),
          {
            x: 0.95,
            sill: ground(1) + 0.03,
            w: 1,
            h: 2.45,
            fill: (kit, o) => doors(kit, o, { paint: frame, glass: 0.2, cols: 1, rows: 1 }),
          },
          shopHole({
            l: 2.15,
            foot: ground(4) + 0.03,
            top: ground(4) + 2.75,
            paint: frame,
            glass: cafeGlass,
            stall: 'enamel:#7d2a2e',
            bays: [
              { w: 2.2, stall: 0.75, lights: 2 },
              { w: 1.1, kind: 'door' },
              { w: 2.2, stall: 0.75, lights: 2 },
            ],
          }),
        ])
        walling(k, box(wing, base, w - splay.burleigh, head), yellow)
        k.at(w, 0, 0, 0, () => {
          tower(k, -1, short, 1.62, 2.5)
          bulkhead(k, -splay.burleigh - 0.55, n + 2.05)
        })
        for (const x of [2.45, 5.75]) dormer(k, x)
        awning(k, [1.9, 7.9], g + 2.95, 1.5, 0.5, 'matte:#24262a', 0.18)
        k.box(wing - 0.02, (ground(wing) + brow) / 2, 0.06, 0.13, brow - ground(wing), 0.12, frame)
        k.box(wing / 2, brow - 0.02, 0.015, wing, 0.06, 0.09, seam)
      } else if (i === 4) {
        // Adam and Eve Street, away from the corner.
        const n = ground(3),
          bays = [6.75, 11.6, 16.4, 21.2, 26]
        walling(k, box(splay.adam, base, long, head), yellow)
        tower(k, 1, long, 1.85, 2.75)
        walling(k, box(long, base, w, brow), yellow, [
          ...bays.map((x) => tall(x, 3.5, 1.9, 2.5)),
          ...[6.75, 11.2, 26].map(
            (x): Light => ({
              x,
              sill: ground(x) + 0.45,
              w: 2.1,
              h: 2.25,
              ledge: frame,
              fill: (kit) =>
                plate(
                  kit,
                  x - 1.05,
                  x + 1.05,
                  ground(x) + 0.45,
                  ground(x) + 2.7,
                  [x + 0.72],
                  [],
                  -0.1,
                  x < 13 ? cafeGlass : 'shopWindow:#5d584f'
                ),
            })
          ),
          {
            x: 14.9,
            sill: ground(14.9) + 0.03,
            w: 2.6,
            h: 2.6,
            deep: 0.2,
            fill: (kit, o) => {
              // Slatted doors of the store.
              kit.box(o.x, o.sill + o.h / 2, -0.19, o.w, o.h, 0.03, frame)
              for (let j = 0; j < 24; j++)
                if (j !== 12)
                  kit.box(
                    o.x - o.w / 2 + 0.055 + j * 0.1083,
                    o.sill + o.h / 2,
                    -0.15,
                    0.07,
                    o.h - 0.1,
                    0.03,
                    'metal:#3d4144'
                  )
            },
          },
          {
            x: 21.2,
            sill: ground(21.2) + 0.03,
            w: 1.15,
            h: 2.5,
            fill: (kit, o) => doors(kit, o, { paint: frame, glass: 0.2, cols: 1, rows: 1 }),
          },
        ])
        for (const x of bays) dormer(k, x)
        for (const x of [9.15, 18.8]) pipe(k, x, ground(x), brow - 0.1, frame)
        k.box((long + w) / 2, brow - 0.02, 0.015, w - long, 0.06, 0.09, seam)
        // Number, lamp and street plate by the door.
        k.sign(2.15, n + 2.36, 0.03, 0.86, 0.2, '44-45', 'transparent', '#1f2224', 0, {
          border: false,
          font: 'Arial,sans-serif',
          height: 0.95,
          tracking: 0.06,
          pixelsPerMetre: 480,
        })
        bulkhead(k, 2.1, n + 1.95)
        // The July 2023 photograph shows a pizza board under the number.
        // Retain the slice motif without the earlier operator's name.
        k.box(2.104, n + 1.275, 0.026, 0.881, 1.04, 0.053, frame)
        k.sign(2.104, n + 1.59, 0.056, 0.722, 0.198, 'PIZZA', 'transparent', '#eee4cf', 0, {
          border: false,
          weight: 800,
        })
        k.tri([1.776, n + 1.395, 0.057], [2.104, n + 0.873, 0.057], [2.432, n + 1.395, 0.057], '#eee4cf')
        k.box(2.104, n + 1.421, 0.059, 0.68, 0.038, 0.014, '#eee4cf')
        for (const [dx, y] of [
          [-0.13, 1.302],
          [0.086, 1.264],
          [-0.021, 1.099],
        ])
          k.cyl(2.104 + dx, n + y, 0.064, 0.043, 0.043, 0.009, frame, 8, Math.PI / 2)
        k.box(1.0, 2.96, 0.015, 1.42, 0.2, 0.03, '#2b2c2c')
        k.sign(1.0, 2.96, 0.032, 1.38, 0.165, 'ADAM & EVE STREET', '#e8e5dc', '#1e1f20', 0, {
          border: false,
          height: 0.74,
          pixelsPerMetre: 480,
        })
      } else if (i === 5) {
        // South-west end, towards the parking court. Adam and Eve Street is on the left.
        const ring: Vec2[] = [
          [0, base],
          [w, base],
          [w, roof + 0.06],
          [back + 0.1, roof + 0.06],
          [0, brow],
        ]
        walling(k, ring, yellow, [
          ...[3.6, 8.6, 13.4, 17.4].map((x) => tall(x, 3.6, 1.3, 2)),
          ...[3.6, 8.6, 13.4, 17.4].map((x) => tall(x, 6.5, 1.3, 1.75)),
          {
            x: 8.6,
            sill: g + 0.03,
            w: 1.1,
            h: 2.3,
            fill: (kit, o) => doors(kit, o, { paint: frame, glass: 0.85 }),
          },
        ])
      } else if (i === 2) {
        const ring: Vec2[] = [
          [0, base],
          [w, base],
          [w, brow],
          [w - back - 0.1, roof + 0.06],
          [0, roof + 0.06],
        ]
        walling(k, ring, yellow, [tall(4, 5.9, 1.1, 1.9), tall(9, 5.9, 1.1, 1.9)])
      } else
        walling(
          k,
          box(0, base, w, roof + 0.06),
          yellow,
          i === 1
            ? [tall(3, 3.6, 1.1, 1.9), tall(3, 6.4, 1.1, 1.9), tall(7, 3.6, 1.1, 1.9), tall(7, 6.4, 1.1, 1.9)]
            : []
        )
    })
    // Doorway across the corner, below the overhang of the tower.
    const [a, b] = splayEnds(p)
    along(k, p[4], p[5], () => {
      k.at(0, 0.063, 0, 0, () => giovannis(k, f.local(a), f.local(b), q[3]))
    })
    along(k, a, b, (w) => {
      const g = 0.02
      k.box(w / 2, head + 0.054, -0.056, w, 0.109, 0.112, frame)
      k.box(w / 2, (g + head) / 2, -0.1, w, head - g, 0.008, cafeGlass)
      for (const x of [0.06, w / 2, w - 0.06])
        k.box(x, (g + head) / 2, -0.03, x === w / 2 ? 0.08 : 0.12, head - g, 0.12, frame)
      k.box(w / 2, head - 0.06, -0.03, w, 0.12, 0.12, frame)
      k.box(w / 2, g + 2.12, -0.03, w, 0.09, 0.11, frame)
      k.box(w / 2, g + 0.09, -0.03, w, 0.14, 0.1, frame)
      for (const s of sides)
        k.rod(w / 2 + s * 0.13, g + 0.75, 0.07, w / 2 + s * 0.13, g + 1.65, 0.07, 0.016, 'metal:#c2c4c2', 6)
      k.box(w / 2, g - 0.03, 0.02, w, 0.08, 0.3, 'stone:#a8a092')
    })
    const tri = [p[4], a, b].map(([x, z]): [number, number, number] => [x, head, z])
    k.tri(tri[0], tri[1], tri[2], 'matte:#5a4f4a')
    k.tri(tri[0], tri[2], tri[1], 'matte:#5a4f4a')
    // Inner walls of the tower and its thin oversailing roof.
    const t = q[3][0] / q[3][1],
      far = short * Math.cos(Math.atan(t)),
      left = far * t
    raise(
      k,
      f,
      [
        [long, 0],
        [long, far],
        [left, far],
      ],
      [brow, top],
      yellow
    )
    const o = 0.5
    for (const [y, tint] of [
      [top + 0.2, seam],
      [top, 'matte:#33373a'],
    ] as const) {
      const ring = [
        [-o, -o],
        [long + o, -o],
        [long + o, far + o],
        [left - o, far + o],
      ].map(([s, d]) => f.map([s, d]))
      const v = ring.map(([x, z]): [number, number, number] => [x, y, z])
      for (const [i, j] of [
        [1, 2],
        [2, 3],
      ])
        if (y > top) k.tri(v[0], v[i], v[j], tint)
        else k.tri(v[0], v[j], v[i], tint)
    }
    const eave = [
      [-o, -o],
      [long + o, -o],
      [long + o, far + o],
      [left - o, far + o],
    ].map(([s, d]) => f.map([s, d]))
    eave.forEach((c, i) =>
      along(k, c, eave[(i + 1) % 4], (w) => k.box(w / 2, top + 0.1, -0.02, w, 0.22, 0.05, seam))
    )
    // Steep zinc between the dormers, and the level roof behind it.
    const inner = q[3][0] + back,
      end = (d: number) => q[5][0] + ((q[0][0] - q[5][0]) * d) / q[0][1]
    slopes(
      k,
      f,
      [
        [
          [long, 0, brow],
          [q[5][0], 0, brow],
          [end(back), back, roof],
          [long, back, roof],
        ],
        [
          [left, far, brow],
          [left + back, far, roof],
          [inner, q[3][1] - 0.08, roof],
          [q[3][0], q[3][1], brow],
        ],
      ] as Point[][],
      zinc
    )
    for (let s = long + 0.6; s < q[5][0]; s += 0.6) {
      const [x, z] = f.map([s, 0]),
        [u, v] = f.map([s, back])
      k.rod(x, brow, z, u, roof, v, 0.018, seam, 4)
    }
    flat(k, f, [[back, back], [end(back), back], q[0], q[1], q[2], [inner, q[3][1] - 0.08]], roof, felt)
    return true
  },
}
export default model
