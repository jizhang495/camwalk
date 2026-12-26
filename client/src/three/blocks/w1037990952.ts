import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { bowedName, sheetSign } from '../regional/kingStreetEast'
import { runEntry as entry, runFront } from '../regional/kingStreetEastPlan'
import {
  backWindows,
  box,
  door,
  house,
  hung,
  iron,
  pipe,
  stack,
  type Face,
  type Hole,
  type Quad,
} from '../regional/kingStreetSouth'
import { plate } from '../regional/magdaleneRiver'
import { pierced } from '../regional/quaysideParts'
import { strip } from '../regional/wallFrame'
import { mix } from './botolphMasonry'
import type { BuildingDetail } from './types'

// The King Street Run, 86 and 88 King Street, once the Horse and Groom. Listed Grade II,
// about 1800 with a Victorian pub front. Stucco, balustrade, joinery and lettering follow
// photographs of 17 October 2015, 30 June 2017 and 1 December 2019.
// https://www.geograph.org.uk/photo/4881841
// https://www.geograph.org.uk/photo/5630613
// https://www.geograph.org.uk/photo/6768061
// The wings behind follow the 2022 surface, their windows are estimates.
const sides = [-1, 1],
  stucco = '#efe3c8',
  trim = '#f4ebd6',
  jet = 'enamel:#1d1b1c',
  sashBlack = '#23252a',
  gold = '#c39a54',
  rearWhite = 'paintedStock:#ebe8dd',
  felt = 'felt:#66686a',
  tile = 'plain:#5e5241'
const base0 = 2.5,
  top = 3.2,
  parapet = 9.4,
  bow = { x: (entry.l + entry.r) / 2, half: 2.15, rise: 0.58 }
/** Upper edge of the fascia. */
const crest = (x: number) => {
  const t = Math.abs(x - bow.x) / bow.half
  return top + (t < 1 ? bow.rise * Math.cos((t * Math.PI) / 2) ** 1.25 : 0)
}

/** Three lights with a round head over the middle one, above panelled boards. */
function barWindow(k: Kit, l: number, r: number, foot: number) {
  const x = (l + r) / 2,
    w = r - l,
    sill = 0.86,
    bar = 1.88,
    half = w * 0.2
  k.box(x, (foot + sill) / 2 - 0.04, -0.06, w, sill - foot + 0.08, 0.16, jet)
  for (const s of [-1, 0, 1]) {
    // A shaped cellar flap below each light.
    k.box(x + s * w * 0.325, foot + 0.2, 0.03, w * 0.29, 0.34, 0.03, jet)
    k.box(x + s * w * 0.325, foot + 0.55, 0.05, w * 0.29, 0.2, 0.05, jet, -0.3)
  }
  k.box(x, sill, 0.02, w + 0.04, 0.07, 0.22, jet)
  k.box(x, (sill + base0) / 2, -0.34, w, base0 - sill, 0.02, 'cafeWindow:#7c6248')
  k.box(x, (sill + base0) / 2, -0.1, w, base0 - sill, 0.012, 'plateGlass:#697c87')
  for (const u of [-w / 2 + 0.05, -half - 0.05, half + 0.05, w / 2 - 0.05])
    k.box(x + u, (sill + base0) / 2, -0.06, 0.1, base0 - sill, 0.12, jet)
  for (const s of sides) {
    k.box(x + (s * (half + w / 2)) / 2, bar, -0.06, w / 2 - half, 0.07, 0.1, jet)
    k.box(x + (s * (half + w / 2)) / 2, bar + 0.06, -0.075, w / 2 - half, 0.02, 0.07, gold)
  }
  // Spandrels round the head of the middle light.
  const arc: Vec2[] = [
    [x - half, base0],
    [x - half, bar],
  ]
  for (let i = 1; i <= 10; i++) {
    const t = Math.PI * (1 - i / 10)
    arc.push([x + half * Math.cos(t), bar + (base0 - bar - 0.05) * Math.sin(t)])
  }
  arc.push([x + half, base0])
  plate(k, arc.reverse(), [], jet, -0.03)
  k.box(x, base0 - 0.03, -0.06, w, 0.06, 0.12, jet)
}

function ground(k: Kit, { w, base, grade }: Face) {
  const foot = grade(0)
  const piers: Vec2[] = [
    [-w / 2 + 0.02, -5.56],
    [-2.52, entry.l],
    [entry.r, 2.22],
    [5.58, w / 2 - 0.02],
  ]
  for (const [l, r] of piers) {
    const x = (l + r) / 2,
      wide = r - l
    k.box(x, (base + base0) / 2, -0.03, wide, base0 - base, 0.24, jet)
    k.box(x, foot + 0.24, 0.02, wide + 0.05, 0.5, 0.22, jet)
    k.box(x, 1.35, 0.095, wide - 0.2, 1.3, 0.02, jet)
    // Gilded volutes of the capital.
    k.box(x, 2.36, 0.11, wide + 0.02, 0.05, 0.08, gold)
    k.box(x, 2.25, 0.11, wide * 0.5, 0.13, 0.05, gold)
    for (const s of sides)
      k.cyl(x + s * (wide / 2 - 0.07), 2.29, 0.12, 0.075, 0.075, 0.06, gold, 10, Math.PI / 2)
    k.box(x, 2.45, 0.1, wide + 0.06, 0.09, 0.14, jet)
  }
  barWindow(k, -5.56, -2.52, foot)
  barWindow(k, 2.22, 5.58, foot)
  // The doors stand back in a dark porch, one wide leaf left of the pair.
  const { l, r, deep } = entry,
    mid = (l + r) / 2
  k.box(mid, (base + base0) / 2, -deep - 0.05, r - l, base0 - base, 0.08, jet)
  for (const [x, s] of [
    [l, 1],
    [r, -1],
  ])
    k.box(x - s * 0.03, (base + base0) / 2, -deep / 2 - 0.07, 0.06, base0 - base, deep - 0.05, jet)
  k.box(mid, base0 + 0.02, -deep / 2, r - l, 0.04, deep, '#4b4238')
  const head = foot + 2.2
  for (const [a, b, glazed] of [
    [l + 0.1, l + 0.98, false],
    [l + 1.14, l + 2.08, true],
    [l + 2.1, l + 3.04, true],
  ] as [number, number, boolean][]) {
    door(k, (a + b) / 2, foot, b - a, head, jet, { glazed, z: -deep + 0.05, flap: false })
    if (glazed)
      k.cyl(
        (a + b) / 2 + (b < l + 2.09 ? 0.36 : -0.36),
        foot + 1.15,
        -deep + 0.13,
        0.016,
        0.016,
        0.4,
        '#b99b59',
        6
      )
  }
  k.box(r - 0.34, foot + 1.5, -deep + 0.03, 0.42, 0.9, 0.03, '#2c2f33')
  if (k.scope === 'district')
    terrain(k, () =>
      k.convexGround(
        [
          [l, 0.12],
          [r, 0.12],
          [r, -deep],
          [l, -deep],
        ],
        -0.036,
        'flags:#a29c90'
      )
    )

  // Fascia with its bowed middle, moulded along the top.
  const n = 16,
    step = (2 * bow.half) / n,
    arch = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const x = bow.x - bow.half + step * i
      return [x, crest(x)]
    })
  k.box(0, (base0 + top) / 2, 0.08, w - 0.02, top - base0, 0.2, jet)
  plate(k, [arch[0], arch[n], ...arch.slice(1, n).reverse()], [], jet, 0.18)
  const line: Vec2[] = [[-w / 2, top], ...arch, [w / 2, top]]
  for (let i = 1; i < line.length; i++) {
    strip(
      k,
      [line[i - 1][0], line[i - 1][1] + 0.03, 0.13],
      [line[i][0], line[i][1] + 0.03, 0.13],
      0.09,
      0.3,
      jet
    )
    strip(
      k,
      [line[i - 1][0], line[i - 1][1] - 0.05, 0.19],
      [line[i][0], line[i][1] - 0.05, 0.19],
      0.04,
      0.04,
      jet
    )
  }
  k.box(0, base0 + 0.03, 0.19, w - 0.02, 0.06, 0.06, jet)
  bowedName(
    k,
    'THE KING STREET RUN',
    [0, base0 + 0.12, 0.186],
    7.7,
    1.08,
    (x) => crest(x) - base0 - 0.3,
    '#1d1b1c'
  )
  for (const s of sides) {
    k.cyl(s * 5.5, 2.87, 0.185, 0.2, 0.2, 0.012, gold, 20, Math.PI / 2)
    k.cyl(s * 5.5, 2.87, 0.187, 0.17, 0.17, 0.014, jet, 20, Math.PI / 2)
    k.box(s * 5.5, 2.9, 0.196, 0.18, 0.025, 0.006, gold)
    k.box(s * 5.5, 2.83, 0.196, 0.14, 0.02, 0.006, gold)
  }
  for (const [x, y] of [
    [-5.0, 3.62],
    [-3.1, 3.42],
    [-1.55, 3.85],
    [1.5, 3.85],
    [3.3, 3.42],
    [5.0, 3.62],
  ])
    k.box(x, y, 0.3, 0.22, 0.17, 0.14, iron, -0.5)
}

/** Four students in gowns after the drinking race, drawn afresh. */
function picture(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.fillStyle = '#7fa9c4'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#d6cfb6'
  ctx.fillRect(0, h * 0.62, w, h * 0.3)
  const blob = (colour: string, x: number, y: number, a: number, b: number, turn = 0) => {
    ctx.fillStyle = colour
    ctx.beginPath()
    ctx.ellipse(x * w, y * h, a * w, b * h, turn, 0, 7)
    ctx.fill()
  }
  for (const [x, y, t] of [
    [0.24, 0.42, 0.3],
    [0.5, 0.36, -0.2],
    [0.76, 0.43, 0.25],
    [0.45, 0.66, 1.3],
  ]) {
    blob('#23262f', x, y + 0.1, 0.12, 0.17, t)
    blob('#3f5f8c', x + 0.02, y + 0.14, 0.05, 0.12, t)
    blob('#dfb48c', x + 0.04, y - 0.08, 0.055, 0.052)
    ctx.fillStyle = '#1c1e24'
    ctx.fillRect((x - 0.05) * w, (y - 0.155) * h, 0.18 * w, 0.03 * h)
    blob('#d9b04a', x + 0.15, y + 0.03, 0.03, 0.035)
  }
  ctx.fillStyle = '#1d1b1c'
  ctx.fillRect(0, h * 0.88, w, h * 0.12)
  ctx.strokeStyle = '#1d1b1c'
  ctx.lineWidth = w * 0.03
  ctx.strokeRect(0, 0, w, h)
  ctx.fillStyle = '#e9e2cf'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 ' + h * 0.075 + 'px Rockwell,Georgia,serif'
  ctx.fillText('THE KING STREET RUN', w / 2, h * 0.94, w * 0.9)
}

function upper(k: Kit, { w }: Face) {
  const first = [-3.15, 0, 3.15].map((x): Hole => ({ x, sill: 3.86, w: 1.12, h: 1.75 })),
    second = [-3.15, 0, 3.15].map((x): Hole => ({ x, sill: 6.42, w: 1.12, h: 1.22 }))
  pierced(
    k,
    [
      [-w / 2, base0],
      [w / 2, base0],
      [w / 2, 8.4],
      [-w / 2, 8.4],
    ],
    [...first, ...second],
    stucco
  )
  for (const o of [...first, ...second]) {
    hung(k, o, 1, 1, { paint: sashBlack, sill: false })
    const { x, sill, h, w: wide } = o
    // Flat raised architrave with small ears.
    for (const s of sides)
      k.box(x + s * (wide / 2 + 0.17), sill + h / 2 + 0.06, 0.015, 0.09, h + 0.1, 0.04, trim)
    k.box(x, sill + h + 0.16, 0.025, wide + 0.52, 0.09, 0.07, trim)
    k.box(x, sill - 0.05, 0.05, wide + 0.44, 0.09, 0.14, trim)
  }
  for (const o of second) {
    // Net curtains.
    if (o.x) k.box(o.x, o.sill + 0.6, -0.074, 0.9, 1, 0.004, '#cfcabd')
  }
  // Ledge over the pub front, rusticated corners, cornice.
  for (const s of sides) {
    k.box(s * 4.2, 3.4, 0.05, w / 2 - 2.4, 0.14, 0.12, trim)
    for (let i = 0; i < 11; i++) {
      const wide = i % 2 ? 0.52 : 0.78
      k.box(s * (w / 2 - wide / 2), 3.72 + i * 0.42, 0.016, wide, 0.38, 0.05, stucco)
    }
  }
  k.box(0, 8.3, 0.06, w + 0.1, 0.12, 0.14, trim)
  k.box(0, 8.42, 0.11, w + 0.2, 0.13, 0.26, trim)
  k.box(0, 8.51, 0.14, w + 0.28, 0.06, 0.32, trim)
  // Balustrades beside a solid middle with a curved top.
  k.box(0, 8.62, -0.15, w, 0.24, 0.3, stucco)
  const half = 2.15
  for (const s of sides) {
    const l = half,
      r = w / 2 - 0.82,
      c = (s * (l + r)) / 2
    k.box(s * (w / 2 - 0.41), 8.98, -0.14, 0.82, 0.86, 0.34, stucco)
    k.box(s * (w / 2 - 0.41), parapet + 0.05, -0.14, 0.92, 0.1, 0.44, trim)
    k.box(c, parapet - 0.07, -0.14, r - l, 0.12, 0.3, trim)
    const n = 12
    for (let i = 0; i < n; i++) {
      const x = s * (l + ((r - l) * (i + 0.5)) / n)
      k.cyl(x, 8.86, -0.14, 0.05, 0.075, 0.24, trim, 7)
      k.cyl(x, 9.06, -0.14, 0.035, 0.05, 0.18, trim, 7)
      k.cyl(x, 9.23, -0.14, 0.06, 0.036, 0.16, trim, 7)
    }
  }
  const n = 14,
    curve = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const t = (2 * i) / n - 1
      return [t * half, parapet + 0.12 + 0.46 * Math.max(0, 1 - (t / 0.86) ** 2)]
    }),
    face: Vec2[] = [[-half, 8.6], [half, 8.6], ...curve.slice().reverse()]
  plate(k, face, [], stucco, 0.01)
  k.at(0, 0, -0.3, Math.PI, () => plate(k, face.map(([x, y]): Vec2 => [-x, y]).reverse(), [], stucco))
  for (const s of sides) k.box(s * (half - 0.01), 9.06, -0.145, 0.02, 0.92, 0.31, stucco)
  for (let i = 1; i <= n; i++)
    strip(k, [curve[i - 1][0], curve[i - 1][1], -0.14], [curve[i][0], curve[i][1], -0.14], 0.09, 0.42, trim)
  // Round iron plates of the tie rods.
  for (const [x, y] of [
    [-4.75, 5.95],
    [-1.6, 5.85],
    [1.65, 5.85],
    [4.75, 5.95],
    [-0.75, 9.2],
    [1.0, 9.2],
  ])
    k.cyl(x, y, 0.02, 0.1, 0.1, 0.05, '#3c3f42', 12, Math.PI / 2)
  // Cream downpipe from a round hopper, stepping aside above the shopfront.
  k.cyl(-5.05, 8.05, 0.16, 0.15, 0.08, 0.22, trim, 12)
  k.cyl(-5.05, 6.0, 0.12, 0.05, 0.05, 4, trim, 8)
  k.rod(-5.05, 4.02, 0.12, -6.0, 3.6, 0.12, 0.05, trim, 8)
  k.cyl(-6.02, 3.45, 0.12, 0.05, 0.05, 0.34, trim, 8)
  // Hanging sign on its scrolled bracket.
  const x = 0.32
  k.box(x, 5.95, 0.68, 0.05, 0.05, 1.3, iron)
  k.rod(-1.35, 6.24, 0.05, x, 5.97, 0.6, 0.012, iron, 5)
  k.rod(1.9, 6.24, 0.05, x, 5.97, 0.6, 0.012, iron, 5)
  k.rod(x, 5.5, 0.04, x, 5.93, 0.55, 0.018, iron, 6)
  k.box(x, 5.27, 0.78, 0.05, 1.22, 0.98, jet)
  k.at(x, 0, 0.78, 0, () =>
    sheetSign(k, [0, 5.27, 0.027], 0.94, 1.18, 420, picture, { yaws: [Math.PI / 2, -Math.PI / 2] })
  )
}

const [a, b] = runFront,
  sw: Vec2 = [521.7, -350.6],
  se: Vec2 = [535.1, -356.3],
  front = 4.6 / 13.6,
  back = mix(b, sw, front),
  left = mix(a, se, 4.6 / 7)

export default {
  id: 'w1037990952',
  name: 'The King Street Run',
  aliases: ['King Street Run', 'Horse and Groom', '86 King Street', '88 King Street'],
  view: [532.6, -374.4, 529.8, -363.7, 5.2],
  wall: stucco,
  roof: 'slate:#6d6a63',
  mass(k, site) {
    const cheek = (end: number) => (f: Face) => {
      plate(k, box(f.w, f.base, parapet), [], stucco)
      k.box(0, (parapet + 8.3) / 2, -0.17, f.w, parapet - 8.1, 0.3, stucco)
      k.box(0, parapet + 0.04, -0.17, f.w + 0.1, 0.09, 0.42, trim)
      k.box(end * (f.w / 2 - 0.5), 8.42, 0.07, 1, 0.16, 0.18, trim)
    }
    house(k, site, {
      quad: [a, b, back, left],
      section: [
        [0, 8.36],
        [4.6, 8.28],
      ],
      roof: [felt],
      wall: stucco,
      over: 0,
      front: (f) => {
        ground(k, f)
        upper(k, f)
        // Cream stack with four red pots over the party wall of No. 84.
        stack(k, f.w / 2 - 0.55, -3.1, 8.2, 10.05, 0.72, 1.7, 4, 'paintedStock:#e6dcc4')
      },
      right: cheek(-1),
      left: cheek(1),
      back: ({ w }) => plate(k, box(w, 4, 8.29), [], rearWhite),
    })
    // Two wings run back from the street with a yard between them.
    const west = mix(back, sw, 0.56)
    for (const [end, quad] of [
      [false, [back, west, [526.7, -354.7], [526.75, -359.4]]],
      [true, [west, sw, [526, -350], [526.7, -354.7]]],
    ] as [boolean, Quad][])
      house(k, site, {
        quad,
        section: [
          [0, 7.4],
          [1.9, 8.25],
          [4.6, 6.1],
        ],
        roof: [tile],
        wall: rearWhite,
        over: 0,
        right:
          end &&
          (({ w, base, grade }, ring) => {
            const holes: Hole[] = [
              { x: -0.6, sill: 5.6, w: 0.85, h: 1.2 },
              { x: -0.6, sill: 3.2, w: 0.9, h: 1.35 },
              { x: -1, sill: 0.9, w: 0.9, h: 1.3 },
              { x: 1.1, sill: base + 0.01, w: 0.95, h: grade(1.1) + 2.1 - base },
            ]
            pierced(k, ring, holes, rearWhite)
            for (const o of holes.slice(0, 3)) hung(k, o, 2, 2)
            door(k, 1.1, grade(1.1), 0.95, grade(1.1) + 2.1, '#2b2b2c')
            pipe(k, w / 2 - 0.1, 0.06, 6)
          }),
        back: ({ w, base }) => {
          plate(k, box(w, base, 6.1), [], rearWhite)
          if (end) backWindows(k, w, [1.2, 3.6], 1)
        },
      })
    house(k, site, {
      quad: [
        [531.2, -359.1],
        [526.75, -359.4],
        [526.7, -354.65],
        [531.4, -354.45],
      ],
      section: [
        [0, 7.7],
        [4.6, 5.5],
      ],
      roof: [tile],
      wall: rearWhite,
      over: 0,
      back: ({ w }) => backWindows(k, w, [1.2, 3.6], 2),
    })
    const eastWing: [quad: Quad, east: number, wide: number][] = [
      [
        [
          [531.2, -360.2],
          [531.3, -356.55],
          [535.1, -356.55],
          [535.2, -360.2],
        ],
        7.6,
        3.9,
      ],
      [
        [
          [531.3, -356.55],
          [531.4, -354.45],
          [536.9, -354.4],
          [536.72, -356.6],
        ],
        6.5,
        5.1,
      ],
      [
        [
          [531.4, -354.45],
          [531.5, -350.5],
          [536.3, -350.4],
          [536.9, -354.4],
        ],
        6.5,
        5.1,
      ],
    ]
    eastWing.forEach(([quad, east, wide], i) =>
      house(k, site, {
        quad,
        section: [
          [0, 7.4],
          [2.1, 9.4],
          [wide, east],
        ],
        roof: [tile],
        wall: rearWhite,
        over: 0,
        // The first part ends in a gable over the flat roof, the second is wider than the first.
        left: i < 2,
        right:
          i === 2 &&
          (({ w }, ring) => {
            const holes: Hole[] = [
              { x: -0.3, sill: 6.2, w: 0.9, h: 1.25 },
              { x: -0.3, sill: 3.3, w: 0.95, h: 1.4 },
              { x: -0.3, sill: 0.95, w: 0.95, h: 1.35 },
            ]
            pierced(k, ring, holes, rearWhite)
            for (const o of holes) hung(k, o, 2, 2)
            pipe(k, w / 2 - 0.12, 0.06, 6.4)
          }),
        front: ({ w, base }) => {
          plate(k, box(w, base, 7.4), [], rearWhite)
          if (i === 2) backWindows(k, w, [1.2, 3.9], 1)
        },
      })
    )
    return true
  },
} satisfies BuildingDetail
