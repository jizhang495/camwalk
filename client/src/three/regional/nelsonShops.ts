import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  archedSash,
  coat,
  dim,
  flat,
  ground,
  lid,
  mullioned,
  on,
  panel,
  rim,
  sides,
  slope,
  splay,
  spread,
  stack,
  wall,
  white,
  type Light,
  type Look,
  type Point,
} from './defrevilleParts'
import { casements, downpipe, leaves } from './tenisonMasonry'
import { black, dormer, glazing, lowRange, showroom, skewRoof } from './trafalgarParts'
import { setBackShop } from './trafalgarPlan'

// The row of old shops on Chesterton Road in front of Nelson Court, and its
// wing along Trafalgar Road. u runs from the pub garden in the east to
// Trafalgar Road, v into the plot. Photographs of 27 July 2017
// (https://www.geograph.org.uk/photo/5478925) and 15 March 2015
// (https://www.geograph.org.uk/photo/4475550) show the fronts. The names over
// the shops may have changed since, so the boards are blank.
const east = (v: number) => 0.3635 * v,
  west = (v: number) => 33.08 + 0.2943 * v
const face = setBackShop.set,
  crown = 4.4,
  back = 8.3
const eaves = 5.4,
  low = 7.55,
  high = 8.25
/** Party walls: the white pair, the roughcast shop, then the dark range. */
const [first, second] = [setBackShop.from, setBackShop.to]
const pale: Look = { brick: coat('painted:#e7e8e6'), red: coat('painted:#e7e8e6'), stone: '#dfe0dd' }
const dash: Look = { brick: coat('dash:#8c8473'), red: coat('dash:#8c8473'), stone: '#bdb7a8' }
export const dark: Look = { brick: coat('gault:#928468'), red: coat('gault:#a08a68'), stone: '#c9c2b0' }
export const slates = coat('slate:#66676a')
const brown = coat('slate:#675f58')
const head = 2.5,
  reveal = 0.07

const upper = (x: number, w: number, sill: number, top: number, panes: Light['panes'] = [2, 1]): Light => ({
  x,
  w,
  low: sill,
  top,
  panes,
  head: 'none',
})
/** White bay of the first floor, on brackets over the shop. */
function oriel(k: Kit, x: number, half: number, sill: number, top: number, lights: number) {
  const line = splay(x, half, half - 0.42, 0.55)
  sides(k, line, (l, i) => {
    panel(k, 0, l, sill - 0.3, sill, 0, flat('#d9d6cc'))
    mullioned(k, l, sill, top, i === 1 ? lights : 1, { transom: 0.7 })
    rim(k, l, sill - 0.05, sill + 0.03, 0.07, white)
    rim(k, l, top, top + 0.12, 0.09, white)
  })
  lid(k, spread(line, 0.1), top + 0.13, '#8b8f91')
  lid(k, line, sill - 0.3, dim(white, 0.7), true)
}
function board(k: Kit, l: number, r: number, tint: string, z = 0.08, base = head, top = 3.12) {
  k.box((l + r) / 2, (base + top) / 2, z, r - l, top - base, 0.14, tint)
  k.box((l + r) / 2, (base + top) / 2, z + 0.074, r - l - 0.16, top - base - 0.16, 0.01, dim(tint, 1.12))
  k.box((l + r) / 2, top + 0.03, z + 0.03, r - l + 0.04, 0.07, 0.24, dim(tint, 0.8))
}
const hole = (l: number, r: number, sill: number, top = head): Light => ({
  x: (l + r) / 2,
  w: r - l,
  low: sill,
  top,
  panes: 'open',
  head: 'none',
  deep: reveal,
})
function display(
  k: Kit,
  l: number,
  r: number,
  sill: number,
  posts: number[],
  frame: string,
  rail = 2.05,
  deep = 1.6
) {
  showroom(k, l, r, sill, head, deep, '#6a6862', reveal)
  glazing(k, l, r, sill, head, -0.06, { posts, rails: [rail], frame, bar: 0.06, glass: 'plateGlass:#a1b7be' })
}
function glassDoor(k: Kit, l: number, r: number, frame: string) {
  showroom(k, l, r, 0.03, head, 1.6, '#6a6862', reveal)
  glazing(k, l, r, 0.03, head, -0.07, { rails: [2.05], frame, bar: 0.09, glass: 'plateGlass:#a1b7be' })
  k.box((l + r) / 2, 0.16, -0.03, r - l - 0.1, 0.2, 0.05, frame)
  k.box(r - 0.16, 1.1, 0.02, 0.03, 0.42, 0.04, 'metal:#b9bcbc')
}

/** Low shops in front of the houses. Each one draws its own front along v = 0. */
function shops(k: Kit) {
  const base = -0.3
  // A panelled blue front under a dark blind box.
  const blue = '#3a5878'
  wall(
    k,
    [0, 0],
    [5.75, 0],
    3.15,
    { ...pale, brick: flat(blue) },
    {
      base,
      lights: [hole(0.35, 4.05, 0.92), hole(4.12, 4.95, 0.03)],
      more: () => {
        // Shallow, because the east end runs back at an angle.
        display(k, 0.35, 4.05, 0.92, [1.58, 2.82], blue, 2.05, 0.9)
        showroom(k, 4.12, 4.95, 0.03, head, 1.6, '#55534e', reveal)
        k.at(4.535, 0, 0, 0, () =>
          leaves(k, 0, 0.04, 0.8, 2.42, -0.06, 1, blue, [
            [0.16, 0.86, false],
            [1.0, 2.25, true],
          ])
        )
        for (const x of [0.97, 2.2, 3.43]) {
          k.box(x, 0.5, 0.004, 1.08, 0.58, 0.02, dim(blue, 0.78))
          k.box(x, 0.5, 0.012, 0.94, 0.44, 0.02, blue)
        }
        board(k, -0.02, 5.72, '#25282d', 0.12)
      },
    }
  )
  // Its east end goes on from the gable of the house.
  on(k, [east(face), face], [0, 0], (w) => panel(k, 0, w, base, 3.24, 0, coat('gault:#a3957a')))
  // White front with a glazed door in the middle.
  wall(k, [5.75, 0], [first, 0], 3.15, pale, {
    base,
    lights: [hole(0.18, 1.62, 0.55), hole(1.7, 2.68, 0.03), hole(2.76, 4.2, 0.55)],
    more: (w) => {
      display(k, 0.18, 1.62, 0.55, [], white)
      display(k, 2.76, 4.2, 0.55, [], white)
      glassDoor(k, 1.7, 2.68, white)
      for (const [a, b] of [
        [0, 1.7],
        [2.68, w],
      ])
        k.box((a + b) / 2, 0.06, 0.012, b - a, 0.36, 0.04, '#26282b')
      board(k, 0.02, w - 0.02, '#33496f')
    },
  })
  // Stock brick between a roller shutter and long windows.
  const grey = '#59626b'
  wall(k, [second, 0], [25.55, 0], 3.15, dark, {
    base,
    lights: [hole(0.7, 2.25, 0.03), hole(2.5, 5.5, 0.35), hole(5.5, 6.45, 0.03), hole(6.45, 9.75, 0.35)],
    more: (w) => {
      k.box(1.475, 1.26, -0.05, 1.55, 2.46, 0.03, '#6a7484')
      for (let i = 0; i < 24; i++) k.box(1.475, 0.08 + i * 0.1, -0.03, 1.53, 0.022, 0.02, '#555e6d')
      display(k, 2.5, 5.5, 0.35, [3.5, 4.5], '#c9cccb')
      glassDoor(k, 5.5, 6.45, '#c9cccb')
      display(k, 6.45, 9.75, 0.35, [7.55, 8.65], '#c9cccb')
      board(k, 0.45, w - 0.02, grey)
    },
  })
  bakery(k)
  // Lead roofs of the shops up to the wall of the houses.
  for (const [a, b] of [
    [0.02, first],
    [second, 31.6],
  ])
    slope(
      k,
      [
        [a, 3.2, 0.02],
        [b, 3.2, 0.02],
        [b, 3.3, -face],
        [a + (a < 1 ? 0.33 : 0), 3.3, -face],
      ],
      flat('#83878a')
    )
  on(k, [first, 0], [first, face + 0.05], (w) => panel(k, 0, w, -0.3, 3.2, 0, pale.brick))
  on(k, [second, face + 0.05], [second, 0], (w) => panel(k, 0, w, -0.3, 3.2, 0, dark.brick))
  // The roughcast house keeps its shop in line with the wall above.
  k.at(first, 0, -face, 0, () => {
    const l = 0.3,
      r = 5
    showroom(k, l, r, 0.03, head, 1.4, '#54504a')
    // Roughcast piers on both sides of the glass and the sill of the door.
    for (const [a, b, top] of [
      [0, l, head],
      [l, 1.35, 0.03],
      [r, second - first, head],
    ])
      panel(k, a, b, base, top, 0, dash.brick)
    glazing(k, 1.35, r, 0.72, head, 0.0, {
      posts: [2.55, 3.8],
      frame: '#3a3634',
      bar: 0.07,
      glass: 'plateGlass:#a1b7be',
    })
    glazing(k, l, 1.35, 0.03, head, -0.12, {
      rails: [2.05],
      frame: '#3a3634',
      bar: 0.1,
      glass: 'plateGlass:#a1b7be',
    })
    k.box((1.35 + r) / 2, 0.36, -0.01, r - 1.35, 0.72, 0.12, '#8a3f35')
    // Glazed red tiles with a row of pale ones.
    for (let i = 0; i < 24; i++) {
      const x = 1.43 + i * 0.152
      k.box(x, 0.56, 0.055, 0.14, 0.14, 0.01, i % 2 ? '#d8cbb4' : '#a04b3d')
      k.box(x, 0.2, 0.053, 0.146, 0.4, 0.01, i % 3 ? '#93453a' : '#84392f')
    }
    board(k, 0.05, 5.15, '#6f3b36', 0.12)
  })
}
/** Shop on the corner: cream boards and dark green panels which bend round into Trafalgar Road. */
function bakery(k: Kit) {
  const from = 25.55
  const [cream, green] = ['#dcd5bd', '#2f4038']
  const bend: Vec2[] = Array.from({ length: 6 }, (_, i): Vec2 => {
    const t = i / 5
    return [
      (1 - t) ** 2 * 31.7 + 2 * t * (1 - t) * 33.12 + t * t * west(1.5),
      2 * t * (1 - t) * 0.02 + t * t * 1.5,
    ]
  })
  const bay = (l: number, r: number, posts: number[]) => {
    display(k, l, r, 0.62, posts, white, 1.95)
    k.box((l + r) / 2, 0.3, 0.02, r - l, 0.62, 0.06, green)
    k.box((l + r) / 2, 0.3, 0.052, r - l - 0.16, 0.4, 0.012, dim(green, 1.2))
    k.box((l + r) / 2, 0.64, 0.05, r - l, 0.06, 0.14, white)
  }
  wall(
    k,
    [from, 0],
    [31.7, 0],
    3.15,
    { ...dark, brick: flat(cream) },
    {
      base: -0.3,
      lights: [hole(0.35, 4.75, 0.62), hole(4.9, 5.85, 0.03)],
      more: (w) => {
        bay(0.35, 4.75, [1.45, 2.55, 3.65])
        glassDoor(k, 4.9, 5.85, white)
        board(k, 0.05, w, cream)
        // Rolled blind in its box.
        k.cyl(2.45, 2.42, 0.2, 0.08, 0.08, 4.4, '#6b2e35', 8, 0, 0, Math.PI / 2)
        for (const x of [0.17, 4.83, 5.98]) k.box(x, 1.25, 0.03, 0.14, 2.5, 0.08, green)
      },
    }
  )
  for (let i = 1; i < bend.length; i++)
    on(k, bend[i - 1], bend[i], (w) => {
      showroom(k, 0, w, 0.62, head, 0.5, '#6a6862')
      glazing(k, 0, w, 0.62, head, -0.05, {
        rails: [1.95],
        frame: white,
        bar: i === 1 || i === 5 ? 0.06 : 0.035,
        glass: 'plateGlass:#a1b7be',
      })
      k.box(w / 2, 0.16, 0, w + 0.03, 0.96, 0.08, green)
      k.box(w / 2, 0.64, 0.04, w + 0.06, 0.06, 0.14, white)
      k.box(w / 2, 2.81, 0.06, w + 0.06, 0.62, 0.14, cream)
      k.box(w / 2, 3.15, 0.09, w + 0.1, 0.07, 0.24, dim(cream, 0.9))
    })
  const P = ([u, v]: Vec2): Point => [u, 3.18, -v]
  for (let i = 1; i < bend.length; i++) slope(k, [P([31.5, 1.5]), P(bend[i - 1]), P(bend[i])], flat('#83878a'))
  slope(k, [P([31.5, 1.5]), P([31.5, 0]), P(bend[0])], flat('#83878a'))
}

function fronts(k: Kit) {
  const base = 3.1
  const l = east(face),
    r = west(face)
  wall(k, [l, face], [first, face], eaves, pale, {
    base,
    lights: [
      upper(1.0 - l, 0.86, 3.5, 5.02),
      upper(3.36 - l, 0.86, 3.5, 5.02),
      upper(5.85 - l, 0.86, 3.45, 4.9, [1, 1]),
      upper(8.05 - l, 0.86, 3.45, 4.9),
    ],
    more: () => {
      downpipe(k, 4.75 - l, eaves - 0.2, 3.3, '#d9d8d2')
      k.box(6.75 - l, 4.5, 0.05, 0.2, 0.26, 0.1, '#dfe2e2')
    },
  })
  wall(k, [first, face], [second, face], eaves, dash, {
    base: 2.4,
    lights: [upper(0.68, 0.9, 3.45, 4.75)],
    more: (w) => {
      oriel(k, 2.65, 1.12, 3.45, 4.9, 3)
      downpipe(k, w - 0.12, eaves - 0.2, 3.2)
    },
  })
  const small = [15.95, 17.8, 19.9, 21.8].map((x) => upper(x - second, 0.84, 3.88, 5.05))
  wall(k, [second, face], [r, face], eaves, dark, {
    base,
    lights: small,
    more: () => {
      oriel(k, 27.6 - second, 1.75, 3.5, 5.0, 3)
      downpipe(k, 23.6 - second, eaves - 0.2, 3.2)
      k.box(32.3 - second, 3.52, 0.02, 1.5, 0.22, 0.03, '#e9e8e2')
      k.sign(32.3 - second, 3.52, 0.037, 1.46, 0.19, 'TRAFALGAR ROAD', '#eceae3', '#1e1f21', 0, {
        weight: 600,
        height: 0.62,
        border: false,
        pixelsPerMetre: 420,
        tracking: 0.06,
      })
    },
  })
}

function roofs(k: Kit) {
  const party = () => second
  skewRoof(k, {
    left: (v) => east(v) - 0.06,
    right: party,
    v: [face, crown, back],
    eaves: [eaves, eaves],
    ridge: low,
    cover: brown,
  })
  skewRoof(k, {
    left: party,
    right: (v) => (v > crown + 0.01 ? 29 : west(v) + 0.06),
    v: [face, crown, back],
    eaves: [eaves, eaves],
    ridge: high,
    cover: slates,
  })
  // The taller roof shows a strip of its end over the lower one.
  on(k, [second, back], [second, face], () => {
    const at = (v: number) => back - v
    k.tri([at(back), eaves, 0], [at(crown), high, 0], [at(crown), low, 0], slates.tint)
    k.tri([at(crown), low, 0], [at(crown), high, 0], [at(face), eaves, 0], slates.tint)
  })
  // Gable toward the pub garden.
  wall(
    k,
    [east(back), back],
    [east(face), face],
    [
      [0, eaves],
      [(back - crown) * 1.064, low],
      [(back - face) * 1.064, eaves],
    ],
    { ...dark, brick: coat('gault:#a3957a') },
    {
      base: -0.3,
      lights: [upper(2.6, 0.8, 3.4, 4.6)],
    }
  )
  const pitch = (high - eaves) / (crown - face)
  k.at(0, 0, -face, 0, () => {
    for (const [x, main] of [
      [11.95, low],
      [19.9, high],
      [24.1, high],
    ])
      dormer(
        k,
        {
          x,
          half: 0.62,
          back: 0.75,
          eaves,
          pitch: main === low ? (low - eaves) / (crown - face) : pitch,
          top: main === low ? 6.95 : 7.2,
          apex: main === low ? 7.42 : 7.72,
          cover: main === low ? brown : slates,
          cheek: coat('slate:#777a7c'),
          front: flat('#d9d7cf'),
          over: 0.15,
          verge: 0.2,
        },
        () => {
          const s = main === low ? 6.02 : 6.2
          k.box(x, s + 0.44, 0.01, 1.0, 0.98, 0.05, white)
          casements(k, { x, w: 0.92, sill: s, head: s + 0.88 }, 0.04, 2, 1, main === low ? 1 : 2, white)
        }
      )
  })
  const stacks = { brick: coat('gault:#8b7d62'), flare: 0.07, tint: '#b8a789', high: 0.5 }
  stack(k, {
    ...stacks,
    u: [second - 0.32, second + 0.26],
    v: [crown - 0.6, crown + 0.5],
    foot: low - 1,
    top: 9.15,
    pots: 1,
  })
  stack(k, {
    ...stacks,
    u: [21.75, 22.35],
    v: [crown - 0.85, crown + 0.95],
    foot: high - 1,
    top: 9.45,
    pots: 4,
  })
}

/** Rooms behind the shops: wide flat dormer, closets and stores, as the survey shows them. */
function rear(k: Kit) {
  const flatTop = 8.1
  const box = [15.7, 25.8, 7.75]
  const zinc = coat('zinc:#6b6f71')
  on(k, [box[1], box[2]], [box[0], box[2]], (w) => {
    panel(k, 0, w, eaves, flatTop, 0, zinc)
    for (const x of [1.4, 3.9, 6.3, 8.7]) {
      k.box(x, 7.0, 0.01, 1.3, 1.3, 0.05, '#e4e2da')
      casements(k, { x, w: 1.2, sill: 6.42, head: 7.58 }, 0.04, 2, 1, 1, '#e4e2da')
    }
    k.box(w / 2, flatTop + 0.02, 0.05, w + 0.1, 0.16, 0.14, '#3f4244')
  })
  for (const u of box.slice(0, 2))
    for (const flip of [0, 1]) {
      const p: Point[] = [
        [u, eaves, -box[2]],
        [u, flatTop, -box[2]],
        [u, flatTop, -crown],
      ]
      k.tri(p[0], p[flip ? 2 : 1], p[flip ? 1 : 2], '#5d6163')
    }
  slope(
    k,
    [
      [box[0], flatTop, -box[2]],
      [box[1], flatTop, -box[2]],
      [box[1], high - 0.02, -crown],
      [box[0], high - 0.02, -crown],
    ],
    flat('#77797a')
  )
  // The rear wall of the row, and lower rooms against it.
  const plain: Look = { ...dark, brick: coat('gault:#a3957a') }
  wall(k, [28.9, back], [east(back), back], eaves, plain, {
    lights: [upper(28.9 - 11, 0.9, 3.7, 4.9), upper(28.9 - 19, 0.9, 3.7, 4.9), upper(28.9 - 23, 0.9, 3.7, 4.9)],
  })
  const add = (ring: Vec2[], top: number, walls: number[], sashes: [number, number][] = []) => {
    lowRange(k, ring, top, { brick: plain.brick, walls, roof: '#737576' })
    for (const [i, x] of sashes)
      on(k, ring[i], ring[(i + 1) % ring.length], () => {
        for (const y of top > 4 ? [0.95, 3.5] : [0.95]) {
          k.box(x, y + 0.6, 0.01, 1.0, 1.26, 0.04, white)
          casements(k, { x, w: 0.92, sill: y, head: y + 1.2 }, 0.045, 2, 1, 1, white)
        }
      })
  }
  add(
    [
      [east(back), back],
      [9.6, back],
      [9.6, 12.85],
      [east(12.95), 12.95],
    ],
    5.2,
    [1, 2, 3],
    [
      [2, 1.6],
      [2, 3.6],
      [3, 2.2],
    ]
  )
  add(
    [
      [9.6, back],
      [12, back],
      [12, 12.8],
      [9.6, 12.8],
    ],
    2.9,
    [2]
  )
  add(
    [
      [12, back],
      [16.8, back],
      [16.8, 11.2],
      [12, 11.2],
    ],
    5.2,
    [1, 2, 3],
    [[3, 1.4]]
  )
  add(
    [
      [16.8, back],
      [27.5, back],
      [27.5, 11.2],
      [16.8, 11.2],
    ],
    3.4,
    [1]
  )
  add(
    [
      [12, 11.2],
      [17.2, 11.2],
      [16.6, 22.4],
      [11.4, 22.35],
      [11, 12.8],
      [12, 12.8],
    ],
    3.05,
    [1, 2, 3, 4],
    [
      [2, 1.6],
      [3, 3],
      [3, 6.5],
    ]
  )
}

/** The wing along Trafalgar Road, with the gable of the corner shop beside it. */
function wing(k: Kit) {
  const [foot, end] = [6.2, 11.6]
  const turn = Math.hypot(1, 0.2943)
  const at = (v: number) => (v - face) * turn
  const join = 7.4
  const plain = (v: number, sill: number, w = 0.62, h = 1.05): Light => ({
    x: at(v),
    w,
    low: sill,
    top: sill + h,
    panes: 'open',
    head: 'brick',
    deep: 0.09,
  })
  const openings = [plain(9.75, 1.0), plain(9.75, 3.7, 0.72, 1.2), plain(5.6, 1.0), plain(5.6, 3.7)]
  wall(
    k,
    [west(face), face],
    [west(end), end],
    [
      [0, eaves],
      [at(crown), high],
      [at(join), foot],
      [at(end), foot],
    ],
    dark,
    {
      base: -0.3,
      lights: [...openings, { ...plain(crown, 6.35, 0.72, 1.05), rise: 0.3, deep: 0.08 }],
      more: () => {
        for (const { x, w, low: sill, top } of openings)
          casements(k, { x, w, sill, head: top }, -0.08, w > 0.7 ? 2 : 1, 1, 1, white)
        archedSash(k, { x: at(crown), w: 0.72, sill: 6.35, head: 7.4, rise: 0.3 }, -0.07, white, 2)
        downpipe(k, at(end) - 0.12, foot - 0.2, 0.05)
        k.box(at(4.1), 0.62, 0.06, 0.32, 0.46, 0.12, '#e4e3dd')
      },
    }
  )
  const P = (u: number, v: number, y: number): Point => [u, y, -v]
  const deep = 1.4
  slope(
    k,
    [
      P(west(end), end, foot),
      P(west(join), join, foot),
      P(west(crown) - deep, crown, high),
      P(west(end) - deep, end, high),
    ],
    slates
  )
  slope(k, [P(west(crown), crown, high), P(west(join), join, foot), P(west(crown) - deep, crown, high)], slates)
  slope(
    k,
    [
      P(west(crown) - deep, crown, high),
      P(west(end) - deep, end, high),
      P(28.9, end, high),
      P(28.9, crown, high),
    ],
    flat('#77797a')
  )
  // Gutter over the street, and the dark edges of the roof.
  on(k, [west(join), join], [west(end), end], (w) => {
    k.box(w / 2, foot - 0.02, 0.1, w, 0.12, 0.13, black)
    k.box(w / 2, foot - 0.12, 0.05, w, 0.1, 0.1, black)
  })
  k.rod(...P(west(join) + 0.03, join, foot), ...P(west(crown) + 0.03, crown, high), 0.05, '#4a4745', 4)
  // End toward the gate: brick on the street side, dark metal ribs over the rest.
  on(k, [west(end), end], [29.45, 11.72], (w) => {
    panel(k, 0, w, -0.3, foot, 0, dark.brick)
    const tops: Vec2[] = [
      [0, foot],
      [w, foot],
      [w, high],
      [deep, high],
    ]
    for (let i = 2; i < 4; i++) k.tri([...tops[0], 0], [...tops[i - 1], 0], [...tops[i], 0], dark.brick.tint)
    const [l, sill] = [3.1, 4.7]
    k.box((l + w) / 2, (sill + high) / 2, 0.03, w - l, high - sill, 0.05, '#34383b')
    for (let x = l + 0.06; x < w; x += 0.13)
      k.box(x, (sill + high) / 2, 0.075, 0.05, high - sill, 0.05, '#41464a')
    // Wide window in a timber frame, looking over the court.
    k.box(w - 1.15, 6.55, 0.09, 1.9, 2.1, 0.08, '#8a5a3a')
    k.box(w - 1.15, 6.55, 0.125, 1.72, 1.92, 0.03, 'glass:#354153')
    k.box(w / 2 + deep / 2, high + 0.05, 0.05, w - deep + 0.1, 0.14, 0.16, '#34383b')
  })
  // Walls toward the court.
  for (const [a, b, top] of [
    [[29.45, 11.72], [29.3, 8.94], high],
    [[29.3, 8.94], [27.5, 8.92], eaves],
    [[27.5, 8.92], [27.5, back], eaves],
  ] as [Vec2, Vec2, number][])
    on(k, a, b, (w) => {
      panel(k, 0, w, -0.3, Math.min(top, 4.7), 0, coat('gault:#a3957a'))
      if (top > 4.7) panel(k, 0, w, 4.7, top, 0, coat('zinc:#454a4d'))
    })
  // The step between that end and the attic behind it.
  on(k, [29.3, 8.94], [28.95, 8.94], (w) => panel(k, 0, w, eaves, high, 0, coat('zinc:#454a4d')))
  on(k, [28.95, 8.94], [28.95, crown], (w) => panel(k, 0, w, eaves - 0.4, high, 0, coat('zinc:#454a4d')))
  slope(
    k,
    [P(27.5, back, eaves), P(29.3, back, eaves), P(29.3, 8.94, eaves), P(27.5, 8.94, eaves)],
    flat('#77797a')
  )
  // Tall metal dormer over the street.
  const v = 8.75,
    out = west(v) - 0.28
  k.at(out, 0, -v, Math.PI / 2 - Math.atan(0.2943), () => {
    k.box(0, 7.55, -0.75, 1.5, 2.3, 1.5, 'metal:#8b9196')
    k.box(0, 7.62, 0.02, 1.34, 2.0, 0.06, '#2f3336')
    k.box(0, 7.62, 0.055, 1.1, 1.76, 0.02, 'glass:#354153')
  })
}

/** Everything along the street. */
export function nelsonShops(k: Kit) {
  // Slabs from the shops to the pavement of the map.
  if (k.scope !== 'building')
    ground(
      k,
      [
        [-0.4, 0.95],
        [33.2, 0.95],
        [33.2, -3.2],
        [25, -4.1],
        [20, -4.7],
        [2, -6.3],
        [-0.4, -6.4],
      ],
      'flags:#c6c1b7'
    )
  shops(k)
  fronts(k)
  roofs(k)
  rear(k)
  wing(k)
}
