import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { block, coat, flat, on, panel, slope, wall, type Light, type Look, type Point } from '../regional/defrevilleParts'
import { apron, casement, chimney, climb, dark, eavesOn, gabledDormer, lead, onFront, oriel, pitched, shopfront } from '../regional/mitchamsParts'
import { arch, downpipe, leaves } from '../regional/tenisonMasonry'
import type { BuildingDetail } from './types'

// 8 to 18 Victoria Avenue. The brick flats at 14 to 18 face Trafalgar Street with
// two broad gables and two small ones under a dark slate roof. Number 12 is an
// older house with a white shop, and 8 to 10 is one storey with a flat roof.
// Flats from Trafalgar Street, 15 July 2015: https://www.geograph.org.uk/photo/4577980
// South side from the bridge, 26 December 2010: https://www.geograph.org.uk/photo/2210735
// Number 12 at the edge of the view of 28 July 2022: https://www.geograph.org.uk/photo/7239997
// Storeys and materials of each number: Cambridge Historic Core Appraisal, Victoria Avenue,
// https://www.greatercambridgeplanning.org/media/2c5oefwk/victoria-avenue.pdf
const gault = coat('gault:#b9a479'),
  red = coat('brick:#a8543b'),
  slate = coat('slate:#4a4e56')
const look: Look = { brick: gault, red, stone: '#c8bfaa', frame: '#eceae4' }
const wide = 11.7,
  back = 10.4,
  set = 0.3
const eaves = 6.4,
  crown = 9.1,
  pitch = 1.15
const small = { w: 0.86, panes: [2, 1] as [number, number], head: 'brick' as const }

/** A sash with a narrow light on each side under a low arch of red brick. */
function triple(k: Kit, x: number, low: number, top: number) {
  const w = 1.76
  arch(k, { x, w, sill: low, head: top + 0.13, rise: 0.13 }, 0.215, red.tint)
  k.box(x, low - 0.045, 0.03, w + 0.2, 0.09, 0.17, look.stone)
  k.box(x, (low + top) / 2 + 0.05, -0.1, w, top - low + 0.16, 0.02, '#e2e0d8')
  casement(k, x, low, w, top, { lights: 1, frame: '#eceae4' })
  for (const s of [-1, 1]) k.box(x + s * 0.48, (low + top) / 2, -0.05, 0.1, top - low - 0.1, 0.075, '#eceae4')
  k.box(x, (low + top) / 2, -0.055, w - 0.1, 0.06, 0.06, '#eceae4')
  k.box(x, (low + top) / 2, -0.06, 0.03, top - low - 0.1, 0.05, '#eceae4')
  for (const s of [-1, 1]) k.box(x + s * 0.69, (low + top) / 2 + (top - low) / 4, -0.06, 0.34, 0.03, 0.05, '#eceae4')
}
const broad = (x: number, low: number, top: number): Light => ({ x, w: 1.76, low, top: top + 0.13, rise: 0.13, panes: 'open', head: 'none' })

function flats(k: Kit) {
  const half = 1.77,
    apex = 8.5
  // The two broad gables stand forward of the wall between them.
  for (const [l, r, door] of [
    [0, 2 * half, false],
    [wide - 2 * half, wide, true],
  ] as [number, number, boolean][]) {
    wall(k, [l, 0], [r, 0], [[0, eaves], [half, apex], [2 * half, eaves]], look, {
      base: -0.3,
      lights: [
        { x: half, low: 5.73, top: 7.05, ...small },
        broad(half, 3.28, 4.5),
        door ? { x: half, w: 1.95, low: 0.03, top: 2.45, rise: 0.22, panes: 'open', head: 'none', deep: 0.16 } : broad(half, 0.8, 2),
      ],
      more: (w) => {
        triple(k, half, 3.28, 4.5)
        if (door) {
          arch(k, { x: half, w: 1.95, sill: 0.03, head: 2.45, rise: 0.22 }, 0.23, red.tint)
          k.box(half, 2.32, -0.13, 1.95, 0.4, 0.03, '#d9d7cf')
          leaves(k, half, 0.05, 1.86, 2.12, -0.1, 2, '#e9e8e3', [
            [0.12, 0.62, false],
            [0.7, 1.12, false],
            [1.22, 2.02, true],
          ])
          for (const s of [-1, 1]) {
            for (const i of [-1, 1]) k.box(half + s * 0.465 + i * 0.12, 1.67, -0.066, 0.022, 0.8, 0.02, '#e9e8e3')
            for (const y of [1.49, 1.76]) k.box(half + s * 0.465, y, -0.066, 0.7, 0.022, 0.02, '#e9e8e3')
          }
          k.box(half - 1.2, 1.35, 0.04, 0.16, 0.34, 0.07, '#8a8f90')
          k.box(half, 0, 0.1, 2.05, 0.08, 0.4, '#a9a398')
        } else triple(k, half, 0.8, 2)
        // A course of raised brick between the floors, stone copings on the gable.
        k.box(w / 2, 2.98, 0.015, w, 0.07, 0.04, '#94815c')
        const long = Math.hypot(half, apex - eaves)
        for (const s of [-1, 1]) k.box(half + (s * half) / 2, (eaves + apex) / 2 + 0.05, -0.02, long + 0.12, 0.07, 0.2, '#8c8069', 0, 0, -s * Math.atan2(apex - eaves, half))
      },
    })
    on(k, [l, set + 0.02], [l, 0], (w) => panel(k, 0, w, -0.3, eaves, 0, gault))
    on(k, [r, 0], [r, set + 0.02], (w) => panel(k, 0, w, -0.3, eaves, 0, gault))
    // Slates of the gable run back into the main slope.
    const deep = set + (apex - eaves) / pitch
    for (const s of [-1, 1])
      slope(
        k,
        [
          [l + half, apex, 0.02],
          [l + half + s * (half + 0.1), eaves - 0.12, 0.02],
          [l + half + s * (half + 0.1), eaves - 0.12, -set - 0.05],
          [l + half + s * half, eaves, -set],
          [l + half, apex, -deep],
        ],
        slate
      )
  }
  // Wall between, with the two small gables over its windows.
  const from = 2 * half
  const upper: Light[] = [
    { x: 0, low: 5.73, top: 7.05, ...small },
    { x: 0, low: 3.28, top: 4.55, ...small },
    { x: 0, low: 0.8, top: 2.07, ...small },
  ]
  const bits: [number, number, number | Vec2[], boolean][] = []
  const h = 0.89,
    peak = 8.02,
    foot = 6.92
  let u = from
  for (const c of [4.84, 6.86]) {
    bits.push([u, c - h, eaves, false], [c - h, c + h, [[0, foot], [h, peak], [2 * h, foot]], true])
    u = c + h
  }
  bits.push([u, wide - from, eaves, false])
  for (const [a, b, tops, lit] of bits)
    wall(k, [a, set], [b, set], tops, look, {
      base: -0.3,
      lights: lit ? upper.map((o) => ({ ...o, x: h })) : [],
      more: (w) => {
        k.box(w / 2, 2.98, 0.015, w, 0.07, 0.04, '#94815c')
        if (!lit) return
        const long = Math.hypot(h, peak - foot)
        for (const s of [-1, 1]) k.box(h + (s * h) / 2, (foot + peak) / 2 + 0.05, -0.02, long + 0.1, 0.06, 0.2, '#8c8069', 0, 0, -s * Math.atan2(peak - foot, h))
      },
    })
  const at = (y: number) => set + (y - eaves) / pitch
  for (const c of [4.84, 6.86])
    for (const s of [-1, 1]) {
      const side = c + s * h
      slope(
        k,
        [
          [c, peak, -set + 0.05],
          [side + s * 0.06, foot - 0.07, -set + 0.05],
          [side + s * 0.06, foot - 0.07, -at(foot)],
          [c, peak, -at(peak)],
        ],
        slate
      )
      const cheek: Point[] = [
        [side, eaves, -set],
        [side, foot, -at(foot)],
        [side, foot, -set],
      ]
      if (s > 0) k.tri(cheek[0], cheek[1], cheek[2], lead)
      else k.tri(cheek[2], cheek[1], cheek[0], lead)
    }
  // Black gutters and pipes, and the dishes on the wall.
  for (const [a, b] of [
    [from, 3.95],
    [5.73, 5.97],
    [7.75, 8.16],
  ])
    eavesOn(k, [a, set], [b, set], eaves - 0.06, 0.1)
  for (const x of [from + 0.07, 5.85, 8.09]) {
    k.at(x, 0, -set, 0, () => downpipe(k, 0, eaves - 0.05, 0.02, dark, 0.07))
    k.box(x, eaves - 0.16, -set + 0.1, 0.24, 0.2, 0.18, dark)
  }
  const dish = (y: number) => {
    k.rod(7.72, y, -set, 7.72, y - 0.05, -set + 0.3, 0.018, dark, 5)
    k.cyl(7.72, y, -set + 0.34, 0.27, 0.2, 0.05, '#4d5154', 12, Math.PI / 2 - 0.4)
  }
  dish(5.35)
  dish(3.15)

  // South wall, one window wide in each flat, and the rear.
  wall(k, [0, back], [0, set], eaves, look, {
    base: -0.3,
    lights: [
      { x: 6.4, low: 3.28, top: 4.55, ...small },
      { x: 6.4, low: 0.8, top: 2.07, ...small },
      { x: 2.6, low: 3.28, top: 4.55, ...small },
    ],
    more: (w) => {
      k.box(w / 2, 2.98, 0.015, w, 0.07, 0.04, '#94815c')
      for (const x of [w - 1.6, w - 5]) downpipe(k, x, eaves - 0.1, 0.02, dark, 0.09)
      for (const [x, y] of [
        [w - 2.4, 5.3],
        [w - 2.3, 2.75],
        [w - 0.35, 4.7],
      ]) {
        k.rod(x, y, 0, x, y - 0.05, 0.3, 0.018, dark, 5)
        k.cyl(x, y, 0.33, 0.29, 0.2, 0.05, '#4a4e51', 12, Math.PI / 2 - 0.35)
      }
    },
  })
  wall(k, [wide, set], [wide, back], [[0, eaves], [(crown - eaves) / pitch, crown], [back - set - (crown - eaves) / pitch, crown], [back - set, eaves]], look, { base: 3 })
  const rear = [0.9, 3.2]
  wall(k, [5.6, back], [0, back], eaves, look, {
    base: -0.3,
    lights: rear.flatMap((x): Light[] => [
      { x: 5.6 - x - 0.5, low: 3.28, top: 4.55, ...small },
      { x: 5.6 - x - 0.5, low: 0.8, top: 2.07, ...small },
    ]),
  })
  pitched(
    k,
    [[-0.12, set - 0.12], [wide + 0.02, set - 0.12], [wide + 0.02, back + 0.15], [-0.12, back + 0.15]],
    [climb([0, set], [1, set], eaves, pitch), climb([1, back], [0, back], eaves, pitch), climb([0, 1], [0, 0], eaves, pitch), [0, 0, crown]],
    slate
  )
  eavesOn(k, [0, back], [0, set], eaves - 0.12, 0.12)
  eavesOn(k, [5.6, back], [0, back], eaves - 0.12, 0.12)
  const inset = (crown - eaves) / pitch
  for (const v of [set + inset, back - inset]) k.rod(inset, crown + 0.03, -v, wide, crown + 0.03, -v, 0.06, '#7e868a', 6)
  k.rod(inset, crown + 0.03, -set - inset, inset, crown + 0.03, -back + inset, 0.06, '#7e868a', 6)

  // Rear block with its own ridge along the street.
  const [b0, b1, low, top] = [back + 0.9, 18.2, 6.7, 9.6]
  const mid = (b0 + b1) / 2
  wall(k, [5.6, b1], [5.6, b0], [[0, low], [b1 - mid, top], [b1 - b0, low]], look, {
    base: -0.3,
    lights: [
      { x: 2, low: 5.73, top: 7.05, ...small },
      { x: 5, low: 5.73, top: 7.05, ...small },
      { x: 2, low: 3.28, top: 4.55, ...small },
      { x: 5, low: 3.28, top: 4.55, ...small },
      { x: 2, low: 0.8, top: 2.07, ...small },
      { x: 5, w: 1, low: 0.03, top: 2.1, panes: 'open', head: 'brick' },
    ],
    more: () => leaves(k, 5, 0.05, 0.96, 2.02, -0.06, 1, '#e4e2dc', [[0.15, 0.85, false], [1, 1.9, true]]),
  })
  wall(k, [wide, b0], [wide, b1], [[0, low], [mid - b0, top], [b1 - b0, low]], look, { base: 2.6 })
  wall(k, [wide, b1], [5.6, b1], low, look, {
    base: -0.3,
    lights: [1.6, 4.4].flatMap((x): Light[] => [
      { x, low: 3.28, top: 4.55, ...small },
      { x, low: 0.8, top: 2.07, ...small },
    ]),
  })
  wall(k, [5.6, b0], [5.6, back], 6.7, look, { base: -0.3 })
  // The end of the strip between the two roofs.
  wall(k, [wide, back], [wide, b0], 6.7, look, { base: 2.6 })
  slope(k, [[5.6, 6.68, -back + 0.35], [wide, 6.68, -back + 0.35], [wide, 6.68, -b0 - 0.1], [5.6, 6.68, -b0 - 0.1]], flat(lead))
  const lean = (top - low) / (mid - b0)
  pitched(k, [[5.45, b0 - 0.1], [wide + 0.02, b0 - 0.1], [wide + 0.02, b1 + 0.15], [5.45, b1 + 0.15]], [climb([0, b0], [1, b0], low, lean), climb([1, b1], [0, b1], low, lean)], slate)
  k.rod(5.45, top + 0.02, -mid, wide, top + 0.02, -mid, 0.06, '#7e868a', 6)
}

/** Number 12: a white shop with two small timber bays and gabled attic windows. */
function twelve(k: Kit) {
  const [l, r] = [wide + 0.02, 22],
    top = 5.5,
    ridge = 8.25,
    deep = 8.3,
    mid = 4.3
  const old: Look = { brick: coat('gault:#a89468'), red: coat('gault:#a89468'), stone: '#e3e0d6', frame: '#eceae4' }
  const tiles = coat('tile:#5c4a41')
  const paint = '#e2e1da'
  k.at(l, 0, 0, 0, () => {
    const w = r - l,
      m = w / 2
    for (const [a, b, seed] of [
      [0, m, 4],
      [m, w, 7],
    ])
      shopfront(k, { at: [a, b], head: 2.55, board: 0.5, paint, fascia: '#d7d8d2', stall: 0.5, lights: 3, transom: 2.05, door: { at: a ? a + 0.8 : m - 0.8, tint: paint, deep: 0.5 }, seed })
    // Tall white board on the pier beside the flats, left without words.
    k.box(0.32, 1.7, 0.1, 0.55, 2.5, 0.06, '#dcdcd4')
  })
  wall(k, [l, 0], [r, 0], top, old, {
    base: 2.95,
    lights: [],
    more: (w) => {
      for (const x of [2.55, w - 2.55]) {
        oriel(k, { x, half: 1.25, front: 0.85, out: 0.45, low: 3.55, top: 5.05, lights: [1, 2, 1], transom: 0.7 })
        panel(k, x - 1.25, x + 1.25, 3.2, 3.5, 0.03, flat('#e3e0d6'))
      }
      for (const x of [w / 2]) {
        k.box(x, 4.3, 0.01, 0.9, 1.5, 0.05, '#e3e0d6')
        casement(k, x, 3.65, 0.76, 4.98, { lights: 1, z: 0.01 })
      }
      downpipe(k, 0.12, top - 0.1, 3.1, dark, 0.09)
    },
  })
  wall(k, [r, 0], [r, deep], [[0, top], [mid, ridge], [deep, top]], old, { base: 3.4 })
  wall(k, [r, deep], [l, deep], top, old, {
    base: -0.2,
    lights: [2, 5.2, 8.2].map((x): Light => ({ x, w: 0.95, low: 3.7, top: 5, panes: [1, 1], head: 'brick' })),
  })
  const slant = (ridge - top) / mid
  pitched(k, [[l - 0.02, -0.25], [r + 0.08, -0.25], [r + 0.08, deep + 0.25], [l - 0.02, deep + 0.25]], [climb([0, 0], [1, 0], top, slant), climb([1, deep], [0, deep], top, (ridge - top) / (deep - mid))], tiles)
  eavesOn(k, [l, 0], [r, 0], top - 0.14, 0.24)
  eavesOn(k, [r, deep], [l, deep], top - 0.16, 0.24)
  k.rod(l, ridge + 0.02, -mid, r + 0.05, ridge + 0.02, -mid, 0.08, '#6b4a3c', 6)
  for (const u of [l + 2.9, r - 2.9])
    gabledDormer(k, { u, v: 0.55, w: 1.5, sill: top + 0.55 * slant, eaves: 7.05, ridge: 7.95, pitch: slant, cheek: '#8b8272', cover: tiles, lights: 2, board: '#e6e3da' })
  chimney(k, { u: [r - 0.75, r - 0.05], v: [3.7, 4.9], foot: 7.4, top: 9.4, brick: old.brick, red, pots: 3, tint: '#a0573f', high: 0.4 })
}

/** Numbers 8 and 10, a brown brick shop with a flat roof. */
function low(k: Kit) {
  const [l, r] = [22.02, 30.8],
    top = 3.62
  const brown: Look = { brick: coat('brick:#765844'), red: coat('brick:#765844'), stone: '#b9b0a0', frame: '#3b3d3f' }
  const sideWall = (a: Vec2, b: Vec2, lights: Light[] = [], more?: (w: number) => void) => wall(k, a, b, top, brown, { base: -0.25, lights, more })
  k.at(l, 0, 0, 0, () => {
    for (const [a, b, seed] of [
      [0.25, 4.3, 2],
      [4.55, r - l - 0.25, 6],
    ])
      shopfront(k, { at: [a, b], head: 2.6, board: 0.55, paint: '#5a5f62', fascia: '#cfd0cb', stall: 0.4, riser: '#765844', lights: 3, door: { at: a + 0.75, tint: '#4a4e51', deep: 0.4 }, seed })
    for (const x of [0.12, 4.42, r - l - 0.12]) on(k, [x - 0.13, 0], [x + 0.13, 0], (w) => panel(k, 0, w, -0.25, top, 0.01, brown.brick))
    on(k, [0, 0], [r - l, 0], (w) => {
      panel(k, 0, w, 3.2, top, 0, brown.brick)
      k.box(w / 2, top + 0.02, -0.06, w + 0.06, 0.1, 0.32, '#c9c6bb')
    })
  })
  sideWall([r, 0], [30.48, 5.7])
  sideWall([30.48, 5.7], [23.18, 5.9], [{ x: 2, w: 1.1, low: 1.1, top: 2.2, panes: [1, 1], head: 'none' }, { x: 5, w: 1, low: 0.03, top: 2.1, panes: 'open', head: 'none' }], () =>
    leaves(k, 5, 0.05, 0.96, 2, -0.05, 1, '#4b5558', [[0.2, 1.9, false]])
  )
  const flatRoof = (ring: Vec2[], y: number, tint = '#6f6e6a') => slope(k, ring.map(([u, v]): Point => [u, y, -v]), flat(tint))
  flatRoof([[l, 0.05], [r, 0.05], [30.48, 5.7], [l, 5.9]], top - 0.04)
  block(k, [25, 26], [3, 3.9], [3.55, 4.1], flat('#a7abac'))
  // Low rooms and stores behind, as the survey shows them.
  const plain: Look = { brick: coat('brick:#9a7f62'), red, stone: '#b9b0a0', frame: '#e3e1da' }
  wall(k, [23.18, 5.9], [22.98, 13.9], 3, plain, { base: -0.25, lights: [{ x: 2.4, w: 1.2, low: 1, top: 2.1, panes: [2, 1], head: 'none' }, { x: 5.6, w: 1.2, low: 1, top: 2.1, panes: [2, 1], head: 'none' }] })
  flatRoof([[wide, 8.2], [22, 8.2], [22, 5.9], [23.18, 5.9], [22.98, 13.95], [wide, 13.95]], 2.97)
  const barn = (a: Vec2, b: Vec2, c: Vec2, d: Vec2, low: number, high: number) => {
    // A single slope which climbs from the side a to b up to the back wall.
    const l = Math.hypot(c[0] - b[0], c[1] - b[1]),
      m = Math.hypot(a[0] - d[0], a[1] - d[1])
    const doors: Light[] = [{ x: 2, w: 2.2, low: 0.03, top: 2.3, panes: 'open', head: 'none' }]
    wall(k, a, b, low, plain, { base: -0.25, lights: doors, more: () => leaves(k, 2, 0.05, 2.1, 2.2, -0.06, 2, '#5a6660', [[0.2, 2, false]]) })
    wall(k, b, c, [[0, low], [l, high]], plain, { base: -0.25 })
    wall(k, c, d, high, plain, { base: -0.25 })
    wall(k, d, a, [[0, high], [m, low]], plain, { base: -0.25 })
    slope(k, [[a[0], low, -a[1]], [b[0], low, -b[1]], [c[0], high, -c[1]], [d[0], high, -d[1]]], coat('slate:#5e6166'))
  }
  barn([14.3, 13.95], [23.4, 13.95], [23.4, 20.6], [14.36, 19.92], 3.3, 5.7)
  barn([23.42, 13.95], [33.4, 15.07], [33.38, 21.47], [23.42, 20.62], 3.1, 3.95)
  wall(k, [wide, 13.95], [wide + 2.6, 13.95], 2.97, plain, { base: -0.25 })
  // Wall round the yard of the flats.
  const yard: Look = { ...look, stone: '#9a8c6e' }
  const rim = (a: Vec2, b: Vec2) =>
    wall(k, a, b, 1.75, yard, {
      base: -0.3,
      more: (w) => {
        k.box(w / 2, 1.79, -0.11, w, 0.07, 0.28, '#9d8a63')
        on(k, [w, 0.22], [0, 0.22], (l) => panel(k, 0, l, -0.3, 1.75, 0, gault))
      },
    })
  rim([0.36, 19.8], [0.02, back])
  rim([14.36, 19.92], [0.36, 19.8])
}

const model: BuildingDetail = {
  id: 'w166374929',
  name: '8 to 18 Victoria Avenue',
  view: [568.5, -1095.4, 555.2, -1095.2, 4],
  wall: gault.tint,
  roof: 'slate:#5d6168',
  eaves,
  mass(k) {
    onFront(k, [554.9, -1088.8], 1.5838, () => {
      flats(k)
      twelve(k)
      low(k)
      apron(k, [[-0.1, 0.35], [-0.1, -2.8], [31, -2.8], [31, 0.05], [wide, 0.05], [wide, 0.35]].map(([u, v]): Vec2 => [u, Math.min(v, 0.32)]), 'flags:#b3ada1')
      apron(k, [[0.3, back - 0.05], [5.65, back - 0.05], [5.65, 18.2], [0.35, 19.7]], 'asphalt:#6c6b68')
      apron(k, [[0.35, 18.15], [wide + 2.6, 18.15], [14.36, 19.9], [0.36, 19.75]], 'asphalt:#6c6b68')
      apron(k, [[wide - 0.05, 13.9], [14.35, 13.9], [14.35, 18.2], [wide - 0.05, 18.2]], 'asphalt:#6c6b68')
    })
    return true
  },
}
export default model
