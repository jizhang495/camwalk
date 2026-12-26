import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  backWindows,
  black,
  box,
  cream,
  door,
  fascia,
  frontHole,
  gault,
  gutter,
  house,
  hung,
  iron,
  pierced,
  pipe,
  shopfront,
  stack,
  type Face,
  type Hole,
  type Part,
} from '../regional/kingStreetSouth'
import { mix } from './botolphMasonry'
import type { BuildingDetail } from './types'

// 54 to 60 King Street: four fronts on one outline. Nos 54, 56 and 58 are listed Grade II.
// No. 60 was the Earl Grey public house. Read from photographs of 29 August 2018,
// 16 September 2022, 1 June 2023 and 16 July 2023.
// https://www.geograph.org.uk/photo/6027767
// https://www.geograph.org.uk/photo/7284261
// https://www.geograph.org.uk/photo/7662526
// https://www.geograph.org.uk/photo/7807534
// The party lines are estimates from the photographs, the backs from the 2022 surface.
const sides = [-1, 1],
  shell = '#ddd3bf',
  sage = '#9caa9c',
  pale = '#d3dccb',
  blue = 'enamel:#34508c',
  grey = '#94948f',
  slate = 'slate:#6f747b',
  felt = 'felt:#66686a'

// Corners of the street wall, east to west, and the backs of the party walls.
const e: Vec2 = [444.7, -374.6],
  bend: Vec2 = [435, -374.2],
  w: Vec2 = [415.1, -371.3],
  p58 = mix(bend, w, 0.286),
  p54 = mix(bend, w, 0.602),
  eb: Vec2 = [444.3, -363.5],
  bendBack: Vec2 = [435.2, -362.9],
  back58: Vec2 = [429.6, -362.5],
  back54: Vec2 = [424.2, -362.2],
  south: Vec2 = [424.2, -363.8],
  wb: Vec2 = [416, -362.8]

/** No. 60: segmental sashes over the long cream front of the old pub. */
function raja(k: Kit, f: Face) {
  const { w, base, grade } = f
  const parts: Part[] = [
      { to: -4.66, kind: 'pier' },
      { to: -3.84, kind: 'door' },
      { to: -3.6, kind: 'pier' },
      { to: -1.05, kind: 'glass', lights: 2, sill: 1, bar: 2.12 },
      { to: -0.6, kind: 'pier' },
      { to: 0.08, kind: 'glass', sill: 1, bar: 2.12 },
      { to: 0.52, kind: 'pier' },
      { to: 2.95, kind: 'glass', lights: 2, sill: 1, bar: 2.12 },
      { to: 3.5, kind: 'pier' },
      { to: 4.42, kind: 'door' },
      { to: 4.74, kind: 'pier' },
    ],
    shop = {
      l: -4.82,
      foot: grade(0),
      head: 2.45,
      paint: shell,
      frame: '#4a453c',
      parts,
      backdrop: 'restaurantWindow:#8a6551',
    }
  const upper = [-3.8, -1.35, 1.15, 3.65].map((x): Hole => ({ x, sill: 3.62, w: 0.88, h: 1.62, arch: 0.14 }))
  pierced(k, box(w, base, 6.2), [...upper, frontHole(shop, base)], gault)
  shopfront(k, shop)
  // Black skirting under the cream.
  for (const [l, r] of [
    [-3.8, 3.45],
    [4.45, 4.84],
  ])
    k.box((l + r) / 2, (base + 0.2) / 2, 0.06, r - l, 0.2 - base, 0.14, black)
  fascia(k, -w / 2, w / 2, 2.45, 3.05, shell, 0.16)
  for (let i = 0; i < 40; i++) k.box(-w / 2 + (w * (i + 0.5)) / 40, 3.02, 0.2, 0.1, 0.07, 0.08, shell)
  k.sign(0.3, 2.74, 0.165, 1.05, 0.34, '· RAJA ·', 'transparent', '#4a3a2c', 0, {
    border: false,
    weight: 600,
    height: 0.8,
    pixelsPerMetre: 320,
  })
  for (const o of upper) {
    hung(k, o, 1, 1, { sill: '#eceae3' })
    // Flat arch of cut brick on edge.
    for (let i = 0; i < 9; i++) {
      const t = (i - 4) / 4,
        x = o.x + t * 0.5
      k.box(
        x,
        5.34 - 0.11 * t * t,
        0.006,
        0.108,
        0.24,
        0.02,
        i % 2 ? 'stock:#d8d6cc' : 'stock:#e4e0d2',
        0,
        0,
        -t * 0.22
      )
    }
  }
  // Two oversailing courses with dentils under the gutter.
  k.box(0, 5.72, 0.03, w, 0.07, 0.08, gault)
  for (let i = 0; i < 44; i++) k.box(-w / 2 + (w * (i + 0.5)) / 44, 5.82, 0.04, 0.11, 0.1, 0.1, gault)
  k.box(0, 5.93, 0.06, w, 0.1, 0.14, gault)
  k.box(0, 6.05, 0.05, w, 0.14, 0.12, gault)
  gutter(k, w, 6.28)
  pipe(k, -w / 2 + 0.12, 3.2, 6.1)
  pipe(k, -w / 2 + 0.05, 0.1, 2.5, '#d6cbb6')
  for (const x of [-3.72, 3.2]) {
    k.rod(x, 2.3, 0.08, x, 2.4, 0.26, 0.014, 'metal:#b08c42', 6)
    k.cyl(x, 2.22, 0.26, 0.09, 0.06, 0.2, '#efe2b8', 6)
  }
  // The great stack stands on the party wall of No. 58.
  stack(k, w / 2 - 0.35, -2.4, 6.4, 9.9, 0.8, 1.0, 2, 'stock:#c6c4bd')
}

const georgian = (xs: number[]): Hole[] =>
  xs.flatMap((x) => [
    { x, sill: 3.75, w: 0.9, h: 1.7 },
    { x, sill: 6.6, w: 0.9, h: 1.35 },
  ])
function lintels(k: Kit, holes: Hole[]) {
  for (const { x, sill, w, h } of holes) k.box(x, sill + h + 0.13, 0.004, w + 0.3, 0.26, 0.016, 'stock:#e4e0d2')
}
/** Band and coping along a parapet. */
function crown(k: Kit, w: number, y: number, tint: string) {
  k.box(0, y - 0.62, 0.03, w, 0.08, 0.07, tint)
  k.box(0, y + 0.03, -0.14, w + 0.04, 0.09, 0.42, 'portland:#aaa494')
}

/** No. 58: white sashes over a small Victorian shopfront in sage green. */
function fiftyEight(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2
  const parts: Part[] = [
      { to: l + 0.3, kind: 'pier' },
      { to: l + 2.95, kind: 'glass', lights: 3, sill: 0.85, paint: pale },
      { to: l + 3.1, kind: 'pier' },
      { to: l + 4.05, kind: 'door' },
      { to: l + 4.3, kind: 'pier' },
    ],
    shop = { l: l + 0.05, foot: grade(-1), head: 2.75, paint: sage, parts }
  const upper = georgian([l + 1.4, l + 4.1])
  pierced(k, box(w, base, 9.3), [...upper, frontHole(shop, base)], gault)
  lintels(k, upper)
  for (const o of upper) hung(k, o, 3, 2)
  shopfront(k, shop)
  // Arched heads to the three lights.
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 6; j++) {
      const at = (n: number): Vec2 => {
        const t = (Math.PI * n) / 6
        return [l + 0.3 + 0.03 + 0.863 * (i + 0.5) - 0.4 * Math.cos(t), 2.3 + 0.34 * Math.sin(t)]
      }
      const [p, q] = [at(j), at(j + 1)]
      k.box(
        (p[0] + q[0]) / 2,
        (p[1] + q[1]) / 2,
        -0.06,
        Math.hypot(q[0] - p[0], q[1] - p[1]) + 0.02,
        0.045,
        0.06,
        sage,
        0,
        0,
        Math.atan2(q[1] - p[1], q[0] - p[0])
      )
    }
  fascia(k, l + 0.05, l + 4.35, 2.75, 3.2, sage)
  // Pale pier with a dark board on it.
  k.box(l + 5.05, 1.35, 0.02, 1.3, 2.9, 0.08, pale)
  k.box(l + 5.05, 1.5, 0.07, 0.5, 1.5, 0.03, '#2d332f')
  k.box((l + l + 5.7) / 2, (base + 0.22) / 2, 0.05, 5.6, 0.22 - base, 0.1, black)
  crown(k, w, 9.3, gault)
}
/** No. 56: black reveals, a dark door and a modern shopfront in bright blue. */
function fiftySix(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2
  const parts: Part[] = [
      { to: l + 1.62, kind: 'pier' },
      { to: l + 2.55, kind: 'door' },
      { to: l + 2.8, kind: 'pier' },
      { to: l + 5.35, kind: 'glass', sill: 0.8 },
      { to: l + 5.75, kind: 'pier' },
    ],
    shop = { l: l + 1.4, foot: grade(0.5), head: 2.7, paint: blue, parts }
  const upper = georgian([l + 1.6, l + 4.7]),
    entry: Hole = { x: l + 0.65, sill: base + 0.01, w: 0.95, h: grade(l + 0.65) + 2.3 - base }
  pierced(k, box(w, base, 9.3), [...upper, entry, frontHole(shop, base)], gault, 0.12, black)
  lintels(k, upper)
  for (const o of upper) hung(k, o, 3, 2, { sill: black })
  door(k, entry.x, grade(entry.x), 0.95, grade(entry.x) + 2.3, black, { panels: 3 })
  shopfront(k, shop)
  fascia(k, l + 1.35, l + 5.8, 2.7, 3.1, blue, 0.12)
  // The wall beside the shop is painted black to the first floor.
  for (const [p, q] of [
    [l, l + 0.17],
    [l + 1.13, l + 1.4],
    [l + 5.75, w / 2],
  ])
    k.box((p + q) / 2, (base + 2.95) / 2, 0.006, q - p, 2.95 - base, 0.02, '#2b2a28')
  crown(k, w, 9.3, gault)
  pipe(k, l + 0.05, 0.1, 8.6)
  // Stack with four pots over the wall of No. 54.
  stack(k, w / 2 - 0.1, -3.2, 8.4, 10.2, 0.75, 1.7, 4, 'stock:#c6c4bd')
}
/** No. 54, The Locker: cream paint with black shouldered heads over a grey shopfront. */
function locker(k: Kit, f: Face) {
  const { w, base, grade } = f,
    l = -w / 2
  const parts: Part[] = [
      { to: l + 0.42, kind: 'pier' },
      { to: l + 1.4, kind: 'door' },
      { to: l + 1.86, kind: 'pier' },
      { to: l + 2.98, kind: 'door' },
      { to: l + 3.08, kind: 'pier' },
      { to: l + 7.5, kind: 'glass', lights: 2, sill: 0.82, panelled: true },
      { to: l + 7.94, kind: 'pier' },
    ],
    shop = {
      l: l + 0.08,
      foot: grade(0),
      head: 2.55,
      paint: grey,
      parts,
      backdrop: 'cafeWindow:#977c5c',
    }
  const upper = [l + 2.3, l + 5.85].flatMap((x): Hole[] => [
    { x, sill: 3.6, w: 0.92, h: 1.62, arch: 0.1 },
    { x, sill: 6.2, w: 0.88, h: 1.42, arch: 0.1 },
  ])
  pierced(k, box(w, base, 8.7), [...upper, frontHole(shop, base)], cream, 0.12, black)
  for (const o of upper) {
    const { x, w, sill, h } = o
    hung(k, o, 1, 1, { paint: '#2a2927', sill: '#2a2927' })
    // Black head with a square shoulder at each end.
    k.box(x, sill + h + 0.12, 0.02, w + 0.3, 0.2, 0.08, '#2a2927')
    for (const s of sides) k.box(x + s * (w / 2 + 0.05), sill + h - 0.04, 0.02, 0.2, 0.24, 0.08, '#2a2927')
    k.box(x, sill + h + 0.24, 0.035, w + 0.36, 0.05, 0.11, '#2a2927')
  }
  k.box(0.1, 5.82, 0.05, 6.6, 0.42, 0.08, '#2a2927')
  k.sign(0.1, 5.82, 0.093, 2.5, 0.36, 'CAFE - BAR', 'transparent', '#ece6cf', 0, {
    border: false,
    font: 'Futura,"Century Gothic",sans-serif',
    weight: 500,
    height: 0.86,
    tracking: 0.08,
    pixelsPerMetre: 260,
  })
  shopfront(k, shop)
  fascia(k, l + 0.04, w / 2 - 0.04, 2.55, 3.05, grey)
  k.sign(1.25, 2.8, 0.144, 1.9, 0.42, 'THE LOCKER', 'transparent', '#23211f', 0, {
    border: false,
    font: 'Futura,"Century Gothic",sans-serif',
    weight: 500,
    height: 0.72,
    pixelsPerMetre: 320,
  })
  // Dentils under the parapet.
  for (let i = 0; i < 46; i++) k.box(-w / 2 + (w * (i + 0.5)) / 46, 8.28, 0.04, 0.09, 0.1, 0.1, cream)
  k.box(0, 8.37, 0.05, w, 0.08, 0.14, cream)
  k.box(0, 8.19, 0.02, w, 0.06, 0.06, cream)
  k.box(0, 8.73, -0.13, w + 0.04, 0.09, 0.42, cream)
  k.box(l + 0.75, 4.3, 0.3, 0.04, 0.04, 0.6, iron)
  k.box(l + 0.75, 3.95, 0.36, 0.04, 0.5, 0.5, grey)
}

export default {
  id: 'w1038025915',
  name: '54 to 60 King Street',
  aliases: ['The Locker', 'Raja', '54 King Street', '56 King Street', '58 King Street', '60 King Street'],
  view: [427.6, -380, 426.6, -373.1, 4.4],
  wall: gault,
  roof: slate,
  mass(k, site) {
    // No. 60, with a low addition behind the pub.
    const cut = 0.66
    house(k, site, {
      quad: [e, bend, mix(bend, bendBack, cut), mix(e, eb, cut)],
      section: [
        [0, 6.2],
        [3.7, 8.1],
        [7.4, 6.2],
      ],
      roof: ['slate:#5d6166'],
      wall: gault,
      front: (f) => raja(k, f),
      left: true,
      right: true,
      back: ({ w }) => backWindows(k, w, [4.6], 3),
    })
    house(k, site, {
      quad: [mix(e, eb, cut), mix(bend, bendBack, cut), bendBack, eb],
      section: [
        [0, 3.4],
        [3.7, 2.8],
      ],
      roof: [felt],
      wall: gault,
      over: 0,
      left: true,
      right: true,
      back: ({ w, grade }) => {
        backWindows(k, w, [1.5], 2)
        door(k, 0, grade(0), 0.85, grade(0) + 2, black, { z: 0.03 })
      },
    })
    for (const [a, b, c, d, front, east] of [
      [bend, p58, back58, bendBack, fiftyEight, true],
      [p58, p54, back54, back58, fiftySix, false],
    ] as const) {
      const part = 0.7
      house(k, site, {
        quad: [a, b, mix(b, c, part), mix(a, d, part)],
        section: [
          [0, 8.65],
          [7.8, 8.45],
        ],
        roof: [felt],
        wall: gault,
        parapet: 9.3,
        front: (f) => front(k, f),
        left: east,
        right: true,
        back: ({ w }) => backWindows(k, w, [4.4, 7.1], 2),
      })
      house(k, site, {
        quad: [mix(a, d, part), mix(b, c, part), c, d],
        section: [
          [0, 5.4],
          [3.4, 4.6],
        ],
        roof: [slate],
        wall: gault,
        over: 0,
        left: true,
        right: true,
        back: ({ w }) => backWindows(k, w, [1.5, 3.7], 2),
      })
    }
    // No. 54. Its roof sits well below the front.
    house(k, site, {
      quad: [p54, w, wb, south],
      section: [
        [0, 7.7],
        [8.4, 7.1],
      ],
      roof: [felt],
      wall: cream,
      parapet: 8.7,
      front: (f) => locker(k, f),
      left: true,
      // Bare brick above the roof of No. 52.
      right: (_, ring) => pierced(k, ring, [], 'stock:#d2d3d0'),
      back: ({ w }) => backWindows(k, w, [1.5, 4.3, 6.4], 2),
    })
    return true
  },
} satisfies BuildingDetail
