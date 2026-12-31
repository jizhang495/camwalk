import type { Feature, Vec2 } from '../../geo'
import { foldingTable } from '../blocks/burleighClothes'
import { counter, lining } from '../blocks/displayJoinery'
import { clothesRail } from '../blocks/paradeDisplays'
import { mannequin } from '../blocks/shopDisplays'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'
import { bar, box4, facade, lights, pane, sash, type Opening } from './kingstonTerraces'
import {
  apron,
  gutter,
  inRow,
  letters,
  lid,
  pavement,
  pipe,
  roof,
  run,
  shopfront,
  slates,
  stack,
  wallTo,
  type Front,
} from './romseyShopParts'
import { pave, sheet, type P3 } from './placeParts'
import {
  as,
  band,
  black,
  blind,
  cooler,
  dentils,
  gable,
  lead,
  ledge,
  lit,
  slopeWall,
  white,
} from './philipsMillParts'
import { cyprusEast, cyprusWest, lowShop, side298, wings300, yard298 } from './philipsMillPlan'

// 296, 298 and 300 Mill Road, on both sides of the mouth of Cyprus Road.
// All three on 30 August 2021: https://capturingcambridge.org/mill-road-area/mill-road/294-mill-road/
// https://capturingcambridge.org/mill-road-area/mill-road/298-mill-road/
// https://capturingcambridge.org/mill-road-area/mill-road/300-mill-road/
// Heights come from the 2019 survey. The shops are drawn without their names, and the hoarding on
// 298 with a plain landscape in place of an advertisement. The yard sides are estimates.
const foot = (k: Kit) => (k.scope === 'building' ? -0.12 : -0.45)
const lime = as('painted:#e9e8e2'),
  stock = as('gault:#a08d70'),
  felt = '#5f6162',
  tar = '#2b2b2b'

/** 296, a shop of one storey between two taller neighbours. */
export function chineseShop(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, lowShop, () => {
    const f = foot(k),
      base = pavement(k, lowShop, 2.7),
      deep = 24.2,
      end = 24.95,
      east = (d: number): Vec2 => [0.128 * d, d],
      west = (d: number): Vec2 => [5.49 + 0.1384 * d, d]
    const top = 3.45,
      [low, high] = [3.24, 3.86],
      crest = 4.12
    wallTo(k, east(end), east(0.05), [f, top], stock)
    wallTo(k, west(0.05), west(deep), [f, top], stock)
    wallTo(k, west(deep), east(end), [f, top], stock, [
      { x: 1.5, y: 0.05, w: 0.95, h: 2.1, kind: 'door', look: 'boards', paint: '#4c524f' },
      { x: 3.9, y: 1, w: 1.5, h: 1.1, kind: 'lights', cols: 2 },
    ])
    const back = 1.15
    lid(k, [east(back), west(back), west(deep), east(end)], top - 0.05, felt)
    for (const [a, b] of [
      [east(end), east(back)],
      [west(back), west(deep)],
      [west(deep), east(end)],
    ])
      run(k, a, b, (w) => bar(k, [0, w], [top - 0.06, top + 0.06], [-0.2, 0.05], '#8d897f', 'lrtb'))
    for (const d of [6, 12, 18]) k.box(3.1 + 0.13 * d, top + 0.06, -d, 1.1, 0.22, 1.5, '#c9ccca')

    // The front rises to a deep fascia, and the felt falls back from its edge to the flat roof.
    roof(
      k,
      felt,
      [-0.02, -0.2, crest],
      [5.51, -0.2, crest],
      [...west(back), top] as P3,
      [...east(back), top] as P3
    )
    for (const [[u, d], s] of [
      [east(back), 0],
      [west(back), 1],
    ] as [Vec2, number][]) {
      const e = s ? 5.49 : 0
      roof(k, stock, [e, 0.02, top - 0.4], [u, d, top - 0.4], [u, d, top], [e, 0.02, crest - 0.08])
    }
    const front: Vec2[] = [
      [0, 0],
      [5.49, 0],
    ]
    run(k, front[0], front[1], (w) => {
      k.box(w / 2, crest - 0.06, 0.1, w, 0.15, 0.3, tar)
      k.box(w / 2, crest - 0.2, 0.13, w - 0.1, 0.1, 0.13, '#d3d4d0')
      panel(k, w / 2, (low + crest) / 2, 0.012, w, crest - low, '#4a4743')
      k.box(2.7, (low + high) / 2, 0.1, 4.95, high - low, 0.12, '#e7e7e4')
      k.box(2.7, low + 0.01, 0.1, 5, 0.05, 0.16, '#9b9d9e')
      // Grey roughcast at the east end, blue joinery, then the white front of the house door.
      facade(k, box4([0, 0.92], [f, low]), as('dash:#8d8b84'))
      const door = base + 0.05
      facade(k, box4([4.2, w], [f, low]), as('painted:#e4e3dc'), [
        {
          x: 4.88,
          y: door,
          w: 0.86,
          h: 2.95 - door,
          kind: 'door',
          leaf: 2.06,
          paint: '#232326',
          frame: white,
          depth: 0.1,
          glass: ['glass:#b3b5b0', 'glass:#b3b5b0'],
        },
      ])
      k.box(4.88, door - 0.05, 0.08, 0.96, 0.1, 0.24, 'stone:#8c867b')
      // A small fan of glass in the door.
      for (const s of [-0.2, -0.07, 0.07, 0.2])
        k.box(
          4.88 + s,
          door + 1.74 - Math.abs(s) * 0.35,
          -0.045,
          0.085,
          0.2,
          0.02,
          'glass:#8a959b',
          0,
          0,
          -s * 1.6
        )
      pipe(k, 5.38, f, crest - 0.2, '#3f5f55')
    })
    const blue = '#2b3c66'
    shopfront(k, {
      span: [0.92, 4.2],
      floor: base,
      foot: f,
      head: low - 0.02,
      top: low + 0.02,
      frame: blue,
      fascia: blue,
      riser: as('gault:#7f745c'),
      sill: 0.3,
      transom: base + 2.4,
      room: '#b7ab8d',
      stock: 'none',
      out: 0.02,
      units: [
        { w: 1.72, kind: 'glass', lights: 2 },
        { w: 1.08, kind: 'door', back: 0.12 },
        { w: 0.48, kind: 'glass', lights: 1 },
      ],
    })
    run(k, front[0], front[1], () => {
      panel(k, 3.2, base + 2.36, -0.03, 0.9, 0.26, blue)
      letters(k, '296', [3.2, base + 2.36, -0.02], [0.4, 0.15], ['transparent', '#e6e5df'], { height: 0.84 })
      // Sheets of paper in the window, without words.
      for (const [x, y, w, h, t] of [
        [1.35, 1.72, 0.5, 0.3, '#dfe3dc'],
        [1.35, 1.28, 0.5, 0.34, '#d5e0d3'],
        [2.2, 1.35, 0.48, 1.25, '#e4e2da'],
      ] as [number, number, number, number, string][])
        k.box(x, base + y, -0.09, w, h, 0.01, t)
      // A cabinet of small drawers at the back of the window.
      k.box(1.78, base + 1.2, -0.92, 1.05, 1.6, 0.2, '#8a5f3d')
      for (let i = 0; i < 5; i++)
        for (let j = 0; j < 6; j++)
          k.box(
            1.36 + i * 0.21,
            base + 0.55 + j * 0.25,
            -0.81,
            0.18,
            0.21,
            0.02,
            (i + j) % 2 ? '#a47449' : '#9a6b43'
          )
    })
    apron(k, [-0.3, 5.6], 2.5)
    // Party wall to 294, carried up over both flat roofs, with bricks on edge along its top.
    k.at(5.42, 0, -0.98, -0.137, () => {
      k.box(0, (top - 0.3 + 4.02) / 2, 0, 0.26, 4.02 - top + 0.3, 1.94, as('render:#6f6252'))
      for (let i = 0; i < 17; i++) k.box(0, 4.09, -0.92 + i * 0.115, 0.3, 0.14, 0.1, as('brick:#5b4b41'))
    })
  })
  return true
}

/** Landscape on the hoarding in flat colours: sky, two ridges of hills and a field. */
function hoarding(k: Kit, x: number, [low, high]: Vec2, w: number) {
  const h = high - low,
    z = 0.3
  k.box(x, (low + high) / 2, 0.13, w, h, 0.24, '#5a5c5c')
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.06), (low + high) / 2, 0.2, 0.14, h, 0.32, white)
  k.box(x, high - 0.05, 0.2, w, 0.12, 0.32, white)
  k.box(x, low + 0.07, 0.2, w, 0.16, 0.34, white)
  const [l, r, b, t] = [x - w / 2 + 0.13, x + w / 2 - 0.13, low + 0.15, high - 0.11],
    [W, H] = [r - l, t - b]
  const part = (tint: string, ...p: Vec2[]) =>
    sheet(
      k,
      p.map(([u, v]): P3 => [l + u * W, b + v * H, z]),
      tint
    )
  // Bands of sky that grow paler towards the hills.
  const sky = ['#7f9fcb', '#93b0d4', '#a9c1dc', '#c0d2e2', '#d3dee4']
  sky.forEach((tint, i) => {
    const [a, c] = [1 - i * 0.13, i < 4 ? 1 - (i + 1) * 0.13 : 0.3]
    part(tint, [0, c], [1, c], [1, a], [0, a])
  })
  const hills = (tint: string, line: Vec2[], floor: number, up: number) => {
    for (let i = 1; i < line.length; i++) {
      const [p, q] = [line[i - 1], line[i]]
      sheet(
        k,
        [
          [l + p[0] * W, b + floor * H, z + up],
          [l + q[0] * W, b + floor * H, z + up],
          [l + q[0] * W, b + q[1] * H, z + up],
          [l + p[0] * W, b + p[1] * H, z + up],
        ],
        tint
      )
    }
  }
  hills(
    '#7c8f86',
    [
      [0, 0.42],
      [0.2, 0.47],
      [0.38, 0.45],
      [0.6, 0.56],
      [0.82, 0.68],
      [1, 0.72],
    ],
    0.3,
    0.004
  )
  hills(
    '#6d8450',
    [
      [0, 0.36],
      [0.25, 0.38],
      [0.5, 0.41],
      [0.75, 0.5],
      [1, 0.52],
    ],
    0.2,
    0.008
  )
  hills(
    '#83934f',
    [
      [0, 0.24],
      [0.3, 0.27],
      [0.65, 0.3],
      [1, 0.34],
    ],
    0,
    0.012
  )
  hills(
    '#59703c',
    [
      [0, 0.14],
      [0.4, 0.12],
      [0.7, 0.17],
      [1, 0.13],
    ],
    0,
    0.016
  )
}

/** 298: a white house with an oriel, a hoarding on its gable and its wings along Cyprus Road. */
export function whiteShop(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  inRow(k, site, cyprusWest, () => {
    const f = foot(k),
      base = pavement(k, cyprusWest, 2.6),
      E = (d: number): Vec2 => [side298.east(d), d],
      W = (d: number): Vec2 => [side298.west(d), d]
    const wide = 5.22,
      eaves = 5.8,
      ridge = 8.62,
      mid = 4.2,
      deep = 8.4,
      shop = 3.07
    wallTo(k, [0, 0], [wide, 0], [shop - 0.02, eaves], lime, [
      { x: 2.05, y: 3.95, w: 1.7, h: 1.4, kind: 'open', depth: 0.02 },
      { x: 4.28, y: 3.82, w: 0.86, h: 1.5, arch: 0.07, depth: 0.12, frame: '#efefec', sill: lime, cols: 1 },
    ])
    oriel(k, 2.05, 3.84, 5.36)
    run(k, [0, 0], [wide, 0], (w) => {
      dentils(k, w, eaves - 0.31, '#e3e2dc')
      k.box(w / 2, eaves - 0.36, 0.03, w, 0.05, 0.07, '#e3e2dc')
      cooler(k, 0.62, 4.15)
      k.box(3.35, 5.15, 0.07, 0.24, 0.3, 0.1, '#dcd6bd')
      pipe(k, w - 0.06, f, eaves - 0.1, black)
      k.rod(0.62, 3.8, 0.05, 0.62, shop + 0.1, 0.05, 0.02, tar, 5)
    })
    gutter(k, [-0.05, -0.17], [wide + 0.05, -0.17], eaves - 0.04, black)
    const o = 0.1
    roof(
      k,
      slates,
      [-o, -0.24, eaves - 0.12],
      [wide + o, -0.24, eaves - 0.12],
      [wide + o, mid, ridge],
      [-o, mid, ridge]
    )
    roof(
      k,
      slates,
      [wide + 0.15 + o, deep + 0.22, eaves - 0.12],
      [0.14 - o, deep + 0.22, eaves - 0.12],
      [0.07 - o, mid, ridge],
      [wide + 0.08 + o, mid, ridge]
    )
    gutter(k, [wide + 0.2, deep + 0.17], [0.1, deep + 0.17], eaves - 0.04, black)
    // Crested ridge tiles.
    k.box(wide / 2, ridge + 0.03, -mid, wide + 0.2, 0.1, 0.18, '#7a4b38')
    for (let i = 0; i < 19; i++)
      k.cyl(0.62 + i * 0.25, ridge + 0.09, -mid, 0.11, 0.11, 0.05, '#86523c', 8, Math.PI / 2)
    // Chimney in the gable, white towards the street.
    const top = 9.05
    k.box(0.355, (8 + top) / 2, -mid + 0.08, 0.55, top - 8, 1.55, stock)
    k.box(0.345, top + 0.03, -mid + 0.08, 0.62, 0.07, 1.62, '#8b8577')
    run(k, [0.06, mid + 0.7], [0.05, mid - 0.86], (w) => {
      facade(k, box4([0, w], [7.6, top]), lime)
    })

    // Side on Cyprus Road, read from its south end.
    run(k, E(deep), E(0), (w) => {
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [w - mid, ridge - 0.03],
          [0, eaves],
        ],
        lime
      )
      hoarding(k, w - 3.5, [1.98, 5.32], 6.7)
      k.box(w - 3.4, 1.55, 0.04, 6.4, 0.5, 0.05, '#e9e9e6')
      k.box(w - 3.4, 1.55, 0.03, 6.5, 0.6, 0.04, '#b9bab6')
      k.at(w - 7.75, 0, 0, 0, () => cooler(k, 0, 2.95))
      k.box(w - 7.7, 4.85, 0.07, 0.2, 0.26, 0.1, '#dcdacb')
      k.box(w - 0.25, 0.55, 0.02, 0.16, 0.3, 0.03, '#5f7590')
      plinth(k, w, f)
      // Aerial on the gable.
      k.box(w - 5.6, 6.65, 0.1, 0.3, 0.3, 0.2, '#6d6a66')
      k.rod(w - 5.6, 6.5, 0.18, w - 5.6, 8.9, 0.18, 0.02, 'metal:#8c8e8e', 5)
      k.rod(w - 6.1, 8.75, 0.18, w - 5, 8.75, 0.18, 0.012, 'metal:#8c8e8e', 5)
      for (let i = 0; i < 6; i++)
        k.rod(w - 6 + i * 0.18, 8.55, 0.18, w - 6 + i * 0.18, 8.95, 0.18, 0.008, 'metal:#8c8e8e', 4)
    })
    // The gable over the low shop is rendered.
    run(k, W(0), W(deep), (w) => {
      const beige = as('render:#b3a48f')
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [mid, ridge - 0.03],
          [0, eaves],
        ],
        beige
      )
    })
    wallTo(k, W(deep), E(deep), [f, eaves], lime)
    shopfront(k, front298(f, base))
    run(k, [0, 0], [wide, 0], (w) => {
      plinth(k, w, f, [2.93, 4])
      letters(k, '298', [3.46, base + 1.86, -0.05], [0.3, 0.13], ['#1d1f22', '#eceae4'], { height: 0.8 })
      k.box(w / 2, shop + 0.02, 0.1, w, 0.05, 0.26, '#3a4a78')
      for (const x of [0.03, w - 0.03]) k.box(x, 2.82, 0.075, 0.06, 0.5, 0.2, '#3a4a78')
    })
    rear298(k, f, E, W)
    apron(k, [-0.6, wide + 0.3], 2.1)
    const { from, to } = yard298
    if (k.scope !== 'building')
      pave(
        k,
        [E(from - 0.05), W(from - 0.05), W(to + 0.05), E(to + 0.05)].map(([u, d]): Vec2 => [u, -d]),
        0.012,
        'asphalt:#98938c'
      )
  })
  return true
}
const plinth = (k: Kit, w: number, f: number, gap?: Vec2) => {
  for (const [l, r] of gap
    ? [
        [0, gap[0]],
        [gap[1], w],
      ]
    : [[0, w]])
    k.box((l + r) / 2, (f + 0.26) / 2, 0.03, r - l, 0.26 - f, 0.09, '#26272a')
}
const front298 = (f: number, base: number): Front => ({
  span: [0.01, 5.21],
  floor: base,
  foot: f,
  head: 2.55,
  top: 3.05,
  frame: 'metal:#a3a6a8',
  fascia: '#e4e6ea',
  riser: lime,
  sill: 0.84,
  room: modest,
  units: [
    { w: 0.26, kind: 'solid', paint: lime },
    { w: 2.66, kind: 'glass', lights: 2, plain: true },
    { w: 1.06, kind: 'door', back: 0.1 },
    { w: 0.98, kind: 'glass', lights: 1, plain: true },
    { w: 0.24, kind: 'solid', paint: lime },
  ],
})

// Long gowns in the two broad lights of 298, folded scarves in the
// narrow one. Plinths, stock and rail positions are inferred.
function modest(k: Kit, w: number, h: number) {
  const palette = ['#394f4b', '#944556', '#d3a275', '#8b777d', '#2c2d39', '#a4947c']
  const gold = 'metal:#c49751'
  k.at(w / 2, 0, 0, 0, () => lining(k, w - 0.24, h, 4.76, '#e5d7c5', '#92725a'))
  k.at(1.62, 0, -4.36, 0, () => clothesRail(k, 2.54, palette, 0.15))
  k.at(w - 0.52, 0, -2.79, -Math.PI / 2, () => clothesRail(k, 2.11, palette, 0.28))
  k.at(1.8, 0, -2.65, 0, () => counter(k, 1.86, '#6b584a', '#dbc8a5'))
  k.at(4.45, 0, -0.54, 0, () => foldingTable(k, 0.92, palette, '#ae875d'))
  for (const [i, x] of [0.89, 2.24].entries()) {
    const base = 0.43 + i * 0.085,
      fabric = palette[i],
      scarf = palette[i + 2]
    k.at(x, 0, -0.6, i ? -0.19 : 0.13, () => {
      k.cyl(0, base / 2, 0, 0.362, 0.365, base, '#d7c2a0', 12)
      k.cyl(0, base - 0.045, 0, 0.37, 0.37, 0.02, gold, 12)
      k.at(0, base, -0.215, 0, () => mannequin(k, 0, fabric, true, 0))
      k.cyl(0, base + 0.554, 0, 0.151, 0.289, 0.973, fabric, 10)
      k.cyl(0, base + 0.561, 0, 0.251, 0.257, 0.036, gold, 10)
      k.cyl(0, base + 1.47, 0, 0.113, 0.187, 0.169, scarf, 9)
      k.ball(0, base + 1.659, -0.032, 0.125, 0.151, 0.112, scarf)
      k.box(0.065, base + 1.227, 0.149, 0.107, 0.419, 0.036, scarf, -0.03, 0, 0.164)
      k.cyl(0.01, base + 1.377, 0.175, 0.024, 0.024, 0.02, gold, 6, Math.PI / 2)
    })
  }
}

/** Canted window over the shop, on a moulded foot. */
function oriel(k: Kit, x: number, low: number, high: number) {
  const plan: Vec2[] = [
    [x - 1.05, 0],
    [x - 0.62, -0.46],
    [x + 0.62, -0.46],
    [x + 1.05, 0],
  ]
  for (let i = 0; i < 3; i++)
    run(k, plan[i], plan[i + 1], (w) => {
      panel(k, w / 2, (low + high) / 2, 0, w, high - low, white)
      k.at(w / 2, low + 0.06, 0.004, 0, () =>
        sash(k, w - 0.12, high - low - 0.14, '#f1f1ee', 1, ['glass:#6f7a80', 'glass:#7d8890'])
      )
    })
  // Hood, sill and the belly below it.
  ledge(k, plan, [high, high + 0.1], [0, 0.06], white)
  ledge(k, plan, [high + 0.1, high + 0.2], [0, 0.14], '#d9d8d2', lead)
  lid(k, plan, high + 0.199, lead)
  ledge(k, plan, [low - 0.09, low], [0, 0.07], white)
  const shrink = (by: number): Vec2[] => plan.map(([u, d]) => [x + (u - x) * by, d * by])
  const steps: [number, number][] = [
    [1.02, low - 0.09],
    [0.98, low - 0.26],
    [0.82, low - 0.42],
    [0.62, low - 0.52],
  ]
  for (let j = 1; j < steps.length; j++) {
    const [p, q] = [shrink(steps[j - 1][0]), shrink(steps[j][0])]
    for (let i = 1; i < 4; i++)
      roof(
        k,
        '#dddcd6',
        [...q[i - 1], steps[j][1]] as P3,
        [...q[i], steps[j][1]] as P3,
        [...p[i], steps[j - 1][1]] as P3,
        [...p[i - 1], steps[j - 1][1]] as P3
      )
  }
  lid(k, shrink(0.62).reverse(), low - 0.52, '#cfcec8')
}

/** Rear wing, lean-to, open yard and the brick block at the far end of the plot. */
function rear298(k: Kit, f: number, E: (d: number) => Vec2, W: (d: number) => Vec2) {
  const start = 8.4,
    end = yard298.from,
    lean = 1.5,
    L = (d: number): Vec2 => [side298.east(d) + lean, d],
    [low, high] = [5.45, 6.2]
  // Two storeys under one slope.
  run(k, L(end), L(start), (w) => {
    facade(k, box4([0, w], [2.1, low]), lime)
    pipe(k, w - 1.25, 2.6, low - 0.1, black)
  })
  slopeWall(k, W(end), L(end), f, [high, low], lime, [
    { x: 1.9, y: 3.6, w: 1, h: 1.2, kind: 'lights', cols: 2, frame: white },
    { x: 1.9, y: 0.1, w: 0.95, h: 2.1, kind: 'door', look: 'half', paint: '#dedcd4', frame: white },
  ])
  wallTo(k, W(start), W(end), [f, high], stock)
  const [a, b, c, d] = [L(end + 0.12), L(start), W(start), W(end + 0.12)]
  roof(
    k,
    slates,
    [a[0] - 0.2, a[1], low - 0.09],
    [b[0] - 0.2, b[1], low - 0.09],
    [c[0] + 0.06, c[1], high + 0.02],
    [d[0] + 0.06, d[1], high + 0.02]
  )
  gutter(k, [a[0] - 0.17, a[1]], [b[0] - 0.17, b[1]], low - 0.02, black)

  // Lean-to on the pavement. Its roof falls away from the house.
  const [up, down] = [2.95, 2.22]
  const door = pavement(k, cyprusWest, 0, -11) + 0.04
  slopeWall(k, E(end), E(start), f, [down, up], lime, [
    {
      x: end - 11.05,
      y: door,
      w: 0.98,
      h: 2.02,
      kind: 'door',
      look: 'boards',
      paint: '#1f2022',
      frame: '#1f2022',
    },
    { x: end - 13, y: 1.5, w: 0.8, h: 0.55, kind: 'lights', cols: 1, frame: '#55585a' },
  ])
  run(k, E(end), E(start), (w) => plinth(k, w, f, [end - 11.56, end - 10.54]))
  wallTo(k, L(end), E(end), [f, down], lime)
  const o = -0.06
  roof(
    k,
    felt,
    [L(end)[0], end + 0.1, down + 0.02],
    [E(end)[0] + o, end + 0.1, down + 0.02],
    [E(start)[0] + o, start, up + 0.05],
    [L(start)[0], start, up + 0.05]
  )
  // Verge board along the slope.
  run(k, E(end), E(start), (w) =>
    k.box(
      w / 2,
      (up + down) / 2 - 0.03,
      0.04,
      Math.hypot(w, up - down) + 0.1,
      0.1,
      0.09,
      '#3a3b3b',
      0,
      0,
      Math.atan2(up - down, w)
    )
  )

  // Block at the end in orange brick under a slope to the east.
  const orange = as('gault:#a9866f'),
    [from, to] = [yard298.to, 26.9],
    [side, tall] = [5.55, 6.5]
  const window = (x: number, y: number, w = 1.15, h = 1.15): Opening => ({
    x,
    y,
    w,
    h,
    kind: 'lights',
    cols: 2,
    frame: '#e7e6e0',
    sill: 'stone:#b9b1a0',
  })
  const entry = pavement(k, cyprusWest, 0.4, -22) + 0.05
  run(k, E(to), E(from), (w) =>
    facade(k, box4([0, w], [f, side]), orange, [
      window(1.5, 0.95),
      { x: 4.4, y: entry, w: 0.98, h: 2.12, kind: 'door', look: 'half', paint: '#54605c', frame: '#e7e6e0' },
      window(7.6, 0.95),
      window(1.5, 3.45),
      window(4.4, 3.45, 0.75, 1.15),
      window(7.6, 3.45),
    ])
  )
  slopeWall(k, E(from), W(from), f, [side, tall], orange, [window(3.6, 3.5, 0.9, 1)])
  slopeWall(k, W(to), E(to), f, [tall, side], orange, [window(2.6, 3.5)])
  wallTo(k, W(from), W(to), [f, tall], orange)
  const [p, q, r, s] = [E(to + 0.1), E(from - 0.1), W(from - 0.1), W(to + 0.1)]
  roof(
    k,
    as('concrete:#5b5450'),
    [p[0] - 0.22, p[1], side - 0.04],
    [q[0] - 0.22, q[1], side - 0.04],
    [r[0] + 0.05, r[1], tall + 0.02],
    [s[0] + 0.05, s[1], tall + 0.02]
  )
  gutter(k, [p[0] - 0.2, p[1]], [q[0] - 0.2, q[1]], side + 0.02, black)
  for (const [v, yaw] of [
    [from, 0],
    [to, 1],
  ])
    run(k, yaw ? W(v) : E(v), yaw ? E(v) : W(v), (w) =>
      k.box(
        w / 2,
        (side + tall) / 2 - 0.03,
        0.03,
        Math.hypot(w, tall - side),
        0.16,
        0.07,
        '#c7bca6',
        0,
        0,
        (yaw ? -1 : 1) * Math.atan2(tall - side, w)
      )
    )
}

const weathered = as('gault:#aaa07f'),
  redBrick = as('brick:#804b30'),
  graphite = '#565c59'
/** 300: a broad gault house above one long shop front. */
export function gaultShop(k: Kit, site: Feature) {
  if (site.points.length !== 4) return false
  const paint = () => {
    const f = foot(k),
      base = pavement(k, cyprusEast, 5),
      wide = 11.33,
      eaves = 5.95,
      ridge = 9.25,
      mid = 5.2,
      deep = 10.4,
      [low, high] = [2.72, 3.6]
    const upper = (x: number): Opening => ({
      x,
      y: 3.86,
      w: 0.94,
      h: 1.48,
      arch: 0.08,
      depth: 0.09,
      frame: '#f0f0ed',
      glass: ['glass:#9aa19f', 'glass:#a6acaa'],
      cols: 1,
      sill: '#3f4344',
    })
    const xs = [1.73, 4.56, 6.62, 9.45]
    wallTo(k, [0, 0], [wide, 0], [high - 0.05, eaves], weathered, xs.map(upper))
    run(k, [0, 0], [wide, 0], (w) => {
      // Red heads, a red course over the shop and a red band under two rows of dentils.
      for (const x of xs) head(k, x, 5.36, 0.94)
      k.box(w / 2, 3.7, 0.008, w, 0.075, 0.03, redBrick)
      k.box(w / 2, eaves - 0.36, 0.008, w, 0.075, 0.03, redBrick)
      dentils(k, w, eaves - 0.3, weathered)
      k.box(5.6, 4.86, 0.01, 0.46, 0.27, 0.03, 'stone:#cdb893')
      k.box(2.78, 4.16, 0.05, 0.16, 0.26, 0.09, '#e3e1d8')
      pipe(k, 0.07, f, eaves - 0.1, black)
    })
    const o = 0.09
    roof(
      k,
      slates,
      [-o, -0.26, eaves - 0.13],
      [wide + o, -0.26, eaves - 0.13],
      [wide + o, mid, ridge],
      [-o, mid, ridge]
    )
    roof(
      k,
      slates,
      [wide + o, deep + 0.24, eaves - 0.13],
      [-o, deep + 0.24, eaves - 0.13],
      [-o, mid, ridge],
      [wide + o, mid, ridge]
    )
    k.box(wide / 2, ridge + 0.03, -mid, wide + 0.2, 0.11, 0.2, '#55565a')
    gutter(k, [-0.05, -0.19], [wide + 0.05, -0.19], eaves - 0.05, black)
    gutter(k, [wide + 0.05, deep + 0.19], [-0.05, deep + 0.19], eaves - 0.05, black)
    // Broad chimney with stepped courses.
    const [cu, cd] = [7.75, mid + 0.15]
    stack(k, [cu, cd], [8.4, 10.6], [1.05, 0.9], 2, weathered, '#c8a878', 2)
    k.box(cu, 10.12, -cd, 1.2, 0.09, 1.05, weathered)
    k.rod(8.45, 9.2, -mid, 8.45, 11.3, -mid, 0.018, 'metal:#7d7f80', 5)
    k.rod(8.1, 11.2, -mid, 9.2, 11.25, -mid, 0.012, 'metal:#7d7f80', 5)

    // Gable on Cyprus Road, read from Mill Road.
    const side: Vec2[] = [
        [wide, 0],
        [wide + 0.04, deep],
      ],
      dark: [string, string] = ['glass:#4a5254', 'glass:#565f61']
    run(k, side[0], side[1], (w) => {
      const entry = pavement(k, cyprusEast, wide, -8.9) + 0.05
      facade(
        k,
        [
          [0, f],
          [w, f],
          [w, eaves],
          [mid, ridge - 0.03],
          [0, eaves],
        ],
        weathered,
        [
          { x: 0.62, y: base + 0.42, w: 0.86, h: 2.24 - base, kind: 'open', depth: 0.06 },
          ...[2.05, 5.4, 8.1].map((x): Opening => ({ ...upper(x), w: 0.86, glass: dark })),
          { x: 5.5, y: 6.75, w: 0.8, h: 1.1, kind: 'lights', cols: 2, frame: '#f0f0ed', sill: '#3f4344' },
          { x: 4.3, y: 1.35, w: 0.8, h: 0.95, arch: 0.07, frame: '#f0f0ed', glass: dark, sill: '#3f4344' },
          { x: 8.9, y: entry, w: 0.95, h: 2.42, kind: 'door', leaf: 2.02, paint: '#3a4144', frame: '#d9d8d2' },
        ]
      )
      for (const x of [2.05, 5.4, 8.1]) head(k, x, 5.36, 0.86)
      head(k, 4.3, 2.33, 0.8)
      head(k, 8.9, entry + 2.43, 0.95)
      k.box(w / 2 + 0.55, 3.7, 0.008, w - 1.1, 0.075, 0.03, redBrick)
      k.box(w / 2, eaves - 0.36, 0.008, w, 0.075, 0.03, redBrick)
      pipe(k, 1.55, f, 3.4, black)
      pipe(k, 7.1, f, 5.5, black)
      letters(k, 'CYPRUS ROAD', [1.0, 4.55, 0.035], [1.05, 0.2], ['#e8e6de', '#1f1f1f'], {
        height: 0.62,
        font: 'Arial,Helvetica,sans-serif',
        border: true,
      })
    })
    gable(k, [-0.02, deep], [0, 0], [f, eaves, eaves], [mid, ridge - 0.03], weathered)
    wallTo(k, [wide + 0.04, deep], [0, deep], [f, eaves], weathered)
    wings(k, f)
    funeral(k, f, base, [low, high])
    apron(k, [-0.4, wide + 0.6], 1.5, 'asphalt:#a29c95')
  }
  inRow(k, site, cyprusEast, () => lit(k, weathered, 1.25, paint))
  return true
}
/** Flat head of red bricks on end. */
function head(k: Kit, x: number, y: number, w: number) {
  const n = 9
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n - 0.5
    k.box(
      x + t * (w + 0.18),
      y + 0.16 - t * t * 0.16,
      0.012,
      (w + 0.16) / n - 0.012,
      0.28,
      0.03,
      redBrick,
      0,
      0,
      -t * 0.3
    )
  }
}

/** Two flat wings behind the main roof with a low link between them. */
function wings(k: Kit, f: number) {
  const { back, near, far } = wings300,
    top = 5.3,
    start = 10.38
  for (const [l, r] of [near, far]) {
    wallTo(k, [r, start], [r, back], [f, top], weathered)
    wallTo(k, [r, back], [l, back], [f, top], weathered, [
      { x: (r - l) / 2, y: 3.4, w: 1, h: 1.25, frame: '#f0f0ed' },
      { x: (r - l) / 2, y: 0.9, w: 1.05, h: 1.3, frame: '#f0f0ed' },
    ])
    wallTo(k, [l, back], [l, start], [f, top], weathered)
    lid(
      k,
      [
        [l, start],
        [r, start],
        [r, back],
        [l, back],
      ],
      top,
      felt
    )
    ledge(
      k,
      [
        [r, start],
        [r, back],
        [l, back],
        [l, start],
      ],
      [top - 0.12, top + 0.06],
      [-0.05, 0.08],
      '#4b4c4c'
    )
  }
  run(k, [far[1], start], [far[1], back], () => pane(k, 1.45, 3.45, 0.9, 1.25))
  wallTo(k, [far[0], 12.4], [near[1], 12.4], [f, 3.5], weathered, [
    { x: 0.7, y: 0.08, w: 0.9, h: 2.1, kind: 'door', look: 'half', paint: '#4a5153' },
  ])
  lid(
    k,
    [
      [near[1], start],
      [far[0], start],
      [far[0], 12.45],
      [near[1], 12.45],
    ],
    3.5,
    felt
  )
}

/** Grey shop front with blinds, a recessed door and a glazed return on Cyprus Road. */
function funeral(k: Kit, f: number, base: number, [low, high]: Vec2) {
  const line: Vec2[] = [
    [0, 0],
    [11.33, 0],
    [11.334, 1.18],
  ]
  band(k, line, [low, high], 0.12, graphite)
  ledge(k, line, [low - 0.05, low + 0.02], [-0.1, 0.13], '#34393b')
  ledge(k, line, [high - 0.02, high + 0.05], [-0.04, 0.16], '#33383a')
  run(k, line[1], line[2], (w) => {
    k.box(w + 0.02, (low + high) / 2, 0.06, 0.06, high - low, 0.13, '#d4d6d4')
    panel(k, 0.62, (low + high) / 2, 0.132, 0.98, high - low - 0.12, '#dcdedb')
  })
  k.box(-0.0, (low + high) / 2, 0.06, 0.04, high - low, 0.12, graphite)
  shopfront(k, {
    span: [0.005, 11.325],
    floor: base,
    foot: f,
    head: low,
    top: low + 0.02,
    frame: graphite,
    fascia: graphite,
    sill: 0.42,
    room: '#777a74',
    stock: 'none',
    out: 0.02,
    units: [
      { w: 0.33, kind: 'solid' },
      { w: 2.7, kind: 'glass', lights: 1, plain: true },
      { w: 0.57, kind: 'solid' },
      { w: 0.85, kind: 'glass', back: 0.95, sill: 2.25, lights: 1, plain: true },
      { w: 1.03, kind: 'door', back: 0.95 },
      { w: 0.2, kind: 'solid' },
      { w: 2.84, kind: 'glass', lights: 1, plain: true },
      { w: 2.6, kind: 'glass', lights: 1, plain: true },
      { w: 0.21, kind: 'solid' },
    ],
  })
  run(k, [0, 0], [11.33, 0], () => {
    const y = base + 0.5
    for (const [l, r] of [
      [0.42, 2.94],
      [5.78, 8.42],
      [8.62, 11.05],
    ])
      blind(k, [l, r], [y, low - 0.05], -0.17)
    k.box(7.9, (y + low) / 2, -0.09, 0.14, low - y, 0.1, '#dfe2df')
    for (const [x, tint] of [
      [1.0, '#7f8f6d'],
      [2.2, '#6d8a92'],
      [6.25, '#8fa05f'],
      [7.2, '#c9b94b'],
      [9.6, '#a9854f'],
      [10.6, '#7da06b'],
    ] as [number, string][]) {
      k.box(x, base + 1.62, -0.07, 0.42, 0.95, 0.008, '#e3e6e4')
      k.box(x, base + 1.85, -0.065, 0.42, 0.45, 0.008, tint)
    }
  })
  // Glass round the corner.
  run(k, line[1], line[2], (w) => {
    k.box(w / 2, (f + base + 0.42) / 2, 0.02, w, base + 0.42 - f, 0.1, graphite)
    for (const x of [0.06, w - 0.06]) k.box(x, (base + low) / 2, 0.02, 0.13, low - base, 0.1, graphite)
    k.at(0.62, base + 0.42, -0.06, 0, () => lights(k, 0.86, low - base - 0.42, graphite, 1, 'glass:#8f9693'))
  })
}
