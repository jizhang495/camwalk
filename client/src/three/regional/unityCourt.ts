import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { rng } from '../../art/pixel'
import { spray } from '../XuGarden'
import { strip } from './barnabasChurch'
import { coat } from './homeFinish'
import { ellipse } from './millPanels'
import {
  block,
  chimney,
  doors,
  hipped,
  inFront,
  panes,
  pave,
  ridge,
  saddle,
  slope,
  wall,
  type Gap,
} from './romseyLandmarkParts'
import type { P3 } from './placeParts'
import { coopBins, coopStands, planters, unity } from './romseyLandmarksPlan'
import { millRoadPharmacy, romseyCoop } from './unityCourtDisplays'
import { gutter, letters, lid, pipe, run, shopfront } from './romseyShopParts'

// Unity Court on Mill Road, from Catharine Street to St Philip's: white and beige houses over the
// Co-op and the Well pharmacy. Sources are in blocks/w133637628.ts.
const painted = coat('painted:#e3e4e2'),
  beige = coat('render:#c9b093'),
  gault = coat('gault:#a69877'),
  slates = coat('slate:#7a7570'),
  white = '#ecebe6',
  grey = '#3a3e42',
  ribbed = '#4d5156',
  black = '#232528',
  iron = '#222427',
  blue = '#00a1dd',
  felt = 'matte:#74736f'
const foot = -0.25,
  end = 33.24,
  east = 23.3,
  step = 10.3,
  back = 8.7,
  low = 5.7,
  high = 6.6

/** White window with a low opening light. */
const window = (x: number, w = 0.98, y = 3.98, h = 1.42): Gap => ({
  x,
  y,
  w,
  h,
  deep: 0.11,
  sill: white,
  fit: panes({ rails: [0.42], frame: white, wide: 0.07 }),
})

/** The name of the shop in four round letters, SIZE high. */
function coop(k: Kit, x: number, y: number, size: number, z: number) {
  const r = size * 0.17,
    thick = size * 0.068,
    gap = size * 0.255
  const curve = (cx: number, cy: number, from: number, to: number) =>
    strip(
      k,
      Array.from({ length: 13 }, (_, i): Vec2 => {
        const a = from + ((to - from) * i) / 12
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
      }),
      thick,
      z,
      0.05,
      blue
    )
  const [l, right, t, b] = [x - gap, x + gap, y + gap, y - gap]
  curve(l, t, Math.PI * 0.24, Math.PI * 1.76)
  curve(right, t, 0, 2 * Math.PI)
  curve(l, b, 0, 2 * Math.PI)
  curve(right, b, 0, 2 * Math.PI)
  k.box(right - r, b - r * 0.9, z + 0.025, thick * 2, r * 2.2, 0.05, blue)
}
/** Upright ribs of the metal fascia. */
function ribs(k: Kit, l: number, r: number, y: number, h: number, z: number) {
  const n = Math.round((r - l) / 0.3)
  for (let i = 1; i < n; i++) k.box(l + ((r - l) * i) / n, y, z, 0.018, h, 0.02, '#3f4347')
}

function shops(k: Kit) {
  const head = 2.72,
    top = 3.62
  run(k, [0, 0], [east, 0], (w) => {
    shopfront(k, {
      span: [0, w],
      floor: 0.03,
      foot,
      head,
      top,
      frame: grey,
      fascia: ribbed,
      sill: 0.16,
      transom: 2.36,
      room: romseyCoop,
      units: [
        { w: 0.5, kind: 'solid' },
        { w: 3.7, kind: 'glass', lights: 3 },
        { w: 0.25, kind: 'solid' },
        { w: 3.7, kind: 'glass', lights: 3 },
        { w: 0.3, kind: 'solid' },
        { w: 1.9, kind: 'door', double: true },
        { w: 2.3, kind: 'glass', lights: 2 },
        { w: 0.3, kind: 'solid' },
        { w: 3.2, kind: 'glass', lights: 3 },
        { w: 1.15, kind: 'door' },
        { w: 1.4, kind: 'glass' },
        { w: 0.3, kind: 'solid' },
        { w: 3.9, kind: 'glass', lights: 2 },
        { w: 0.35, kind: 'solid' },
      ],
    })
    ribs(k, 0, w, (head + top) / 2 + 0.05, 0.78, 0.145)
    // Flat canopy over the doors and a printed picture of green leaves in the last window.
    k.box(9.4, 2.78, 0.42, 3.4, 0.2, 0.62, grey)
    k.box(9.4, 2.89, 0.42, 3.5, 0.04, 0.7, '#2f3336')
    const [a, b] = [w - 4.1, w - 0.4]
    k.box((a + b) / 2, 1.1, -0.09, b - a, 1.75, 0.02, '#1d2a1c')
    for (let i = 0; i < 44; i++) {
      const x = a + 0.2 + ((i * 0.618) % 1) * (b - a - 0.4),
        y = 0.4 + ((i * 0.377) % 1) * 1.38
      ellipse(
        k,
        x,
        y,
        -0.078 + 0.0004 * i,
        0.19 + 0.04 * (i % 3),
        0.09 + 0.03 * (i % 4),
        ['#3c5f2a', '#527838', '#2c4a24', '#678a46'][i % 4]
      )
    }
    k.box(16.1, 1.35, -0.06, 0.6, 0.85, 0.01, '#e7e6e0')
    k.box(16.1, 1.5, -0.052, 0.52, 0.4, 0.01, blue)
    // The sign of the shop stands on a plate at the end.
    k.at(w - 0.55, 0, 0, 0, () => {
      coop(k, 0, 3.42, 0.86, 0.2)
      k.box(0, 3.42, 0.17, 0.1, 0.7, 0.05, grey)
    })
    letters(k, 'Car park at rear', [w - 1.95, 3.0, 0.147], [1.5, 0.2], [ribbed, '#e9e9e7'], {
      weight: 400,
      height: 0.8,
    })
  })
  run(k, [east, 0], [end, 0], (w) => {
    shopfront(k, {
      span: [0, w],
      floor: 0.03,
      foot,
      head: 2.66,
      top: 3.52,
      frame: white,
      fascia: '#edefef',
      sill: 0.55,
      transom: 2.6,
      riser: '#262a33',
      room: millRoadPharmacy,
      units: [
        { w: 0.5, kind: 'solid' },
        { w: 2.9, kind: 'glass', lights: 2, plain: true },
        { w: 1.15, kind: 'door' },
        { w: 2.35, kind: 'glass', lights: 1, plain: true },
        { w: 2.45, kind: 'glass', lights: 1, plain: true },
        { w: 0.5, kind: 'solid' },
      ],
    })
    letters(k, 'well', [4.6, 3.06, 0.145], [1.5, 0.66], ['#edefef', '#1c2b5e'], { weight: 800, height: 0.98 })
    for (const [x, y, tint] of [
      [3.75, 3.24, '#56a63a'],
      [3.68, 3.13, '#1c2b5e'],
      [3.84, 3.13, '#56a63a'],
    ] as const)
      k.box(x, y, 0.15, 0.1, 0.1, 0.02, tint)
    letters(k, 'Pharmacy', [6.35, 3.1, 0.145], [1.2, 0.24], ['#edefef', '#3f8f2b'], {
      weight: 700,
      height: 0.85,
    })
    letters(k, 'NHS', [1.55, 3.24, 0.145], [0.42, 0.19], ['#2a4fa2', '#f4f4f2'], { weight: 800, height: 0.95 })
    letters(k, 'Providing NHS services', [1.45, 2.98, 0.145], [1.65, 0.15], ['#edefef', '#4a5072'], {
      weight: 500,
      height: 0.85,
    })
    // White tiles on the first pier.
    for (let i = 0; i < 9; i++) k.box(0.25, 0.7 + i * 0.22, 0.12, 0.34, 0.17, 0.02, '#f4f4f1')
  })
}

function upper(k: Kit) {
  wall(
    k,
    [0, 0],
    [step, 0],
    {
      foot: 3.3,
      top: high,
      coat: painted,
      gaps: [1.3, 3.75, 6.2, 8.65].map((x) => window(x, 0.98, 4.35, 1.6)),
    },
    (w) => {
      pipe(k, w - 0.1, 3.65, high - 0.2, iron)
      pipe(k, 0.12, 3.65, high - 0.2, iron)
    }
  )
  wall(
    k,
    [step, 0],
    [east, 0],
    {
      foot: 3.3,
      top: low,
      coat: painted,
      gaps: [10.95, 13.4, 15.9, 18.4, 20.9].map((u) => window(u - step + 0.35)),
    },
    (w) => pipe(k, w + 0.12, 3.6, low - 0.15, iron)
  )
  wall(
    k,
    [east, 0],
    [end, 0],
    { foot: 3.3, top: low, coat: beige, gaps: [24.75, 27.45, 29.05, 31.9].map((u) => window(u - east, 1.02)) },
    (w) => {
      pipe(k, w - 0.14, 3.6, low - 0.15, iron)
      k.box(0.55, 3.9, 0.02, 0.34, 0.42, 0.03, '#1f6fb3')
    }
  )
}

/** Side to Catharine Street, with its cut corner. X runs from the yard to the corner. */
function side(k: Kit) {
  const at = (d: number) => 21.87 - d
  const slot = (d: number, y: number, w = 0.62, h = 0.36): Gap => ({
    x: at(d),
    y,
    w,
    h,
    deep: 0.08,
    fit: panes({ frame: white, wide: 0.05 }),
  })
  const plinth = (k: Kit, l: number, r: number) =>
    block(k, [l, r], [foot, 0.42], [0, 0.03], coat('render:#26282a'))
  const tall = (d: number) => window(at(d), 0.86, 4.15, 1.75)
  wall(
    k,
    [-1.97, 21.87],
    [-2.01, 1.77],
    {
      foot,
      top: (w) => [
        [w, high],
        [at(11.8), high],
        [at(11.8), 5.3],
        [at(17.5), 5.3],
        [at(17.5), 3.95],
        [0, 3.95],
      ],
      coat: painted,
      gaps: [
        tall(3.2),
        tall(6.4),
        tall(9.4),
        slot(8.5, 2.55),
        slot(9.6, 2.55),
        slot(10.7, 2.55),
        window(at(13.6), 0.72, 3.55, 1.05),
        window(at(15.9), 0.72, 3.55, 1.05),
        slot(14.6, 1.35, 0.8, 0.9),
      ],
    },
    (w) => {
      plinth(k, 0, w)
      // The fascia comes round the corner.
      k.box(w - 2.55, 3.17, 0.03, 5.1, 0.9, 0.12, ribbed)
      k.box(w - 2.55, 3.64, 0.04, 5.16, 0.06, 0.2, '#383b3f')
      ribs(k, w - 5.1, w, 3.17, 0.84, 0.092)
      coop(k, w - 4.35, 3.18, 0.72, 0.1)
      // Posters and two blocked windows.
      k.box(at(5), 1.62, 0.03, 2.3, 1.15, 0.05, '#e9e9e6')
      k.box(at(5), 1.62, 0.058, 2.2, 1.05, 0.02, '#5a3f8f')
      k.box(at(5) + 0.6, 1.62, 0.07, 0.7, 0.8, 0.01, '#7a63ad')
      k.box(at(5) - 0.45, 1.8, 0.07, 0.9, 0.1, 0.01, '#e7e3f0')
      k.box(at(5) - 0.45, 1.6, 0.07, 0.9, 0.06, 0.01, '#cfc6e2')
      k.box(at(3.2), 1.75, 0.03, 0.8, 0.85, 0.04, blue)
      k.box(at(12.6), 1.5, 0.03, 1.5, 1.05, 0.04, '#2f8fc9')
      k.cyl(at(12.6) - 0.2, 1.6, 0.05, 0.3, 0.3, 0.02, '#c33a3a', 16, Math.PI / 2)
      for (const d of [18.7, 20.2]) k.box(at(d), 2.35, 0.012, 1.05, 1.35, 0.03, '#dcdddb')
      for (const [d, top] of [
        [2.3, 3.0],
        [7.4, high - 0.2],
        [11.9, high - 0.2],
        [17.6, 5.1],
      ])
        pipe(k, at(d), foot, top, iron)
      gutter(k, [at(17.5), 0], [at(12), 0], 5.25, iron)
    }
  )
  wall(k, [-2.01, 1.77], [0, 0], { foot, top: high, coat: painted }, (w) => {
    plinth(k, 0, w)
    k.box(w / 2, 3.17, 0.03, w + 0.08, 0.9, 0.12, ribbed)
    k.box(w / 2, 3.64, 0.04, w + 0.1, 0.06, 0.2, '#383b3f')
    ribs(k, 0, w, 3.17, 0.84, 0.092)
    // Case with notices.
    k.box(w / 2 + 0.2, 1.55, 0.04, 1.15, 1.6, 0.07, '#3a3d40')
    k.box(w / 2 + 0.2, 1.55, 0.08, 1.02, 1.46, 0.01, '#d9dcda')
    for (let i = 0; i < 6; i++)
      k.box(
        w / 2 - 0.06 + (i % 2) * 0.5,
        1.05 + Math.floor(i / 2) * 0.48,
        0.09,
        0.4,
        0.36,
        0.01,
        ['#3f7fae', '#a9794a', '#5f8f5b', '#c9a63f', '#7b5a8a', '#4b6f8f'][i]
      )
  })
}

function roofs(k: Kit) {
  const top = 8.85,
    fall = 6.42,
    [w, e, n] = [-2.35, 5.05, 12.15],
    [r, m] = [1.35, 4.4]
  // The roof is cut off over the splayed corner, like the wall below it.
  const [cut, away] = [1.75, 0.02]
  slope(k, slates, [w, n, fall], [w, cut, fall], [r, m, top], [r, 9.2, top])
  slope(k, slates, [w, cut, fall], [away, -0.35, fall], [r, m, top])
  slope(k, slates, [away, -0.35, fall], [step + 0.12, -0.35, fall], [step + 0.12, m, top], [r, m, top])
  slope(k, slates, [step + 0.12, 9.15, fall], [e, 9.15, fall], [r, m, top], [step + 0.12, m, top])
  slope(k, slates, [e, 9.15, fall], [e, n, fall], [r, 9.2, top], [r, m, top])
  slope(k, slates, [e, n, fall], [w, n, fall], [r, 9.2, top])
  const tile = '#6b6660'
  for (const [a, b] of [
    [
      [r, m, top],
      [step + 0.1, m, top],
    ],
    [
      [r, m, top],
      [r, 9.2, top],
    ],
    [
      [r, m, top],
      [w, cut, fall],
    ],
    [
      [r, m, top],
      [away, -0.35, fall],
    ],
    [
      [r, 9.2, top],
      [w, n, fall],
    ],
    [
      [r, 9.2, top],
      [e, n, fall],
    ],
  ] as [P3, P3][])
    ridge(k, a, b, tile, 0.08)
  // Lower houses to the east with their stacks.
  saddle(k, slates, [step, back / 2], [end, back / 2], {
    half: back / 2,
    eaves: low,
    top: 7.85,
    over: 0.3,
    ends: [0, 0.1],
  })
  ridge(k, [step, back / 2, 7.85], [end + 0.1, back / 2, 7.85], tile, 0.08)
  wall(k, [step, 0], [step, back], {
    foot: 5.4,
    top: (n) => [
      [n, high],
      [n / 2, top],
      [0, high],
    ],
    coat: painted,
  })
  for (const u of [16.6, 25.1])
    chimney(k, [u, back / 2], [7, 9.55], [0.72, 1.75], { shaft: gault, pots: 5, pot: '#c39a68', head: 0.45 })
  chimney(k, [9.7, back / 2], [8, 10.2], [0.7, 1.4], { shaft: gault, pots: 4, pot: '#c39a68', head: 0.45 })
  gutter(k, [0.02, -0.33], [step, -0.33], fall + 0.02, iron)
  gutter(k, [-2.33, 1.75], [0.02, -0.33], fall + 0.02, iron)
  gutter(k, [step, -0.3], [end, -0.3], 5.57, iron)
  gutter(k, [-2.33, n - 0.4], [-2.33, 1.75], fall + 0.02, iron)
  gutter(k, [end, back + 0.3], [5.4, back + 0.3], 5.57, iron)
  hipped(k, slates, [-2, 5.2], [11.7, 17.5], {
    eaves: 5.3,
    top: 6.4,
    hips: [0, 0],
    deep: true,
    over: 0.15,
    tint: tile,
  })
}

function rear(k: Kit) {
  const plain = (
    a: Vec2,
    b: Vec2,
    from: number,
    to: number | ((w: number) => Vec2[]),
    gaps: Gap[] = [],
    finish = painted
  ) => wall(k, a, b, { foot: from, top: to, coat: finish, gaps })
  const gable = (w: number): Vec2[] => [
    [w, low],
    [w - back / 2, 7.85],
    [w - back, low],
    [w - back, 3.05],
    [0, 3.05],
  ]
  // East end beside the rooms of St Philip's.
  wall(k, [end, 0], [end + 0.09, 21.84], {
    foot,
    top: (w) =>
      gable(w)
        .map(([x, y]): Vec2 => [w - x, y])
        .reverse(),
    coat: gault,
  })
  const row = (list: number[]) => list.map((x) => window(x, 0.95, 3.75, 1.35))
  plain([end, back], [step, back], 2.8, low, row([2, 5, 8, 11.5, 15, 18.5, 21.4]), gault)
  plain([step, back], [4.7, back], 2.8, high, row([1.6, 4]), painted)
  plain([4.7, back], [4.7, 11.8], 2.8, high, row([1.6]))
  plain([4.7, 11.8], [-2, 11.8], 4.6, high)
  plain([5.2, 11.7], [5.2, 17.5], 2.8, 5.3, [window(2, 0.8, 3.95, 1), window(4.2, 0.8, 3.95, 1)])
  plain(
    [5.2, 17.5],
    [-1.98, 17.5],
    3.5,
    (w) => [
      [w, 5.3],
      [w / 2, 6.4],
      [0, 5.3],
    ],
    [window(3.6, 0.9, 3.95, 1.3)]
  )
  // Flat store behind, with a yard door and a shutter.
  plain(
    [end + 0.09, 21.84],
    [14.6, 21.86],
    foot,
    3.05,
    [
      { x: 5, y: 0, w: 1, h: 2.1, deep: 0.08, fit: doors({ paint: '#5a6065', high: 2.08, frame: '#4b5054' }) },
      {
        x: 11.5,
        y: 0,
        w: 2.6,
        h: 2.5,
        deep: 0.1,
        fit: (kit, o) => {
          kit.box(o.x, o.y + o.h / 2, -0.07, o.w, o.h, 0.04, 'metal:#9da2a4')
          for (let i = 1; i < 14; i++) kit.box(o.x, o.y + (i * o.h) / 14, -0.045, o.w, 0.02, 0.02, '#83888b')
        },
      },
    ],
    gault
  )
  plain([14.6, 21.86], [5.1, 21.87], foot, 3.65, [], gault)
  plain([5.1, 21.87], [-1.97, 21.87], foot, 3.95)
  plain([14.6, 21.8], [14.6, back], 2.9, 3.65, [], gault)
  wall(k, [5.1, 21.8], [5.1, 17.4], { foot: 3.5, top: 3.95, coat: painted })
  wall(k, [5.1, 17.4], [5.1, 21.8], { foot: 3.5, top: 3.95, coat: painted })
  lid(
    k,
    [
      [14.6, back - 0.1],
      [end, back - 0.1],
      [end + 0.09, 21.84],
      [14.6, 21.86],
    ],
    3,
    felt
  )
  lid(
    k,
    [
      [4.6, back - 0.1],
      [14.6, back - 0.1],
      [14.6, 21.86],
      [4.6, 21.86],
    ],
    3.6,
    felt
  )
  lid(
    k,
    [
      [-1.98, 17.4],
      [5.1, 17.4],
      [5.1, 21.87],
      [-1.97, 21.87],
    ],
    3.9,
    felt
  )
  // Brushwood screen round the terrace over the store.
  for (const [a, b] of [
    [
      [-1.4, 17.7],
      [-1.4, 19.9],
    ],
    [
      [-1.4, 19.9],
      [4.8, 19.9],
    ],
  ] as [Vec2, Vec2][])
    run(k, a, b, (w) => {
      k.box(w / 2, 4.65, 0, w, 1.5, 0.05, '#7a5b3e')
      const n = Math.round(w / 0.16)
      for (let i = 0; i < n; i++)
        k.box(
          (i + 0.5) * (w / n),
          4.67 + 0.03 * ((i * 5) % 3),
          0,
          0.05,
          1.55,
          0.08,
          ['#8a6847', '#6b4e34', '#937453'][i % 3]
        )
    })
  for (const [u, d, w, h, t] of [
    [20, 13.5, 2, 1.1, 1.4],
    [24.5, 15, 1.2, 0.8, 1.2],
    [9.5, 15.5, 1.8, 1, 1.4],
  ])
    k.box(u, (u > 14.6 ? 3 : 3.6) + h / 2, -d, w, h, t, 'metal:#a9adae')
}

/** Planters, bins and cycle stands on the wide pavement. */
function street(k: Kit, site: Feature) {
  if (k.scope === 'building') return
  const level = foundationLevel(site)
  for (const [i, [u, d, w, deep]] of planters.entries())
    k.at(u, k.ground(u, -d) - level, -d, 0, () => {
      const high = 0.6
      for (let j = 0; j < 3; j++) {
        const y = 0.02 + (j + 0.5) * (high / 3)
        for (const s of [-1, 1]) {
          k.box(
            0,
            y,
            s * (deep / 2 - 0.05),
            w,
            high / 3 - 0.012,
            0.1,
            ['wood:#86705a', 'wood:#7a6551', 'wood:#8d775f'][j]
          )
          k.box(s * (w / 2 - 0.05), y, 0, 0.1, high / 3 - 0.012, deep - 0.2, 'wood:#806a55')
        }
      }
      k.box(0, 0.24, 0, w - 0.2, 0.52, deep - 0.2, '#4b3a2c')
      const random = rng(11 + i)
      for (let j = 0; j < 46; j++) {
        const x = -w / 2 + 0.2 + ((j * 0.618) % 1) * (w - 0.4),
          z = (((j * 0.377) % 1) - 0.5) * (deep - 0.35),
          y = 0.56 + random(0.2)
        spray(k, random, [x, y, z], 0.2 + random(0.12), ['#5a7a45', '#6f8f55', '#46683a', '#86a06a'], 5)
        if (j % 4 === 0)
          k.ball(x, y + 0.15, z, 0.035, 0.03, 0.035, ['#c9527a', '#8f3f8a', '#d8c05a', '#5a4fa8'][(j / 4) % 4])
      }
      if (i) return
      // Railway trades on cast plates.
      for (const [text, x, y, wide] of [
        ['SHED FOREMAN', -0.75, 0.44, 0.72],
        ['GUARD', -0.2, 0.22, 0.42],
        ['STOKER', 0.35, 0.22, 0.42],
        ['TICKET INSPECTOR', 0.95, 0.44, 0.72],
      ] as const) {
        k.box(x, y, deep / 2 + 0.01, wide, 0.14, 0.025, '#2a1b16')
        k.sign(x, y, deep / 2 + 0.024, wide - 0.03, 0.115, text, '#7c3421', '#2a1712', 0, {
          weight: 700,
          height: 0.7,
          border: false,
          pixelsPerMetre: 420,
        })
      }
    })
  for (const [u, d] of coopBins)
    k.at(u, k.ground(u, -d) - level, -d, 0, () => {
      for (const s of [-0.29, 0.29]) {
        k.box(s, 0.46, 0, 0.54, 0.92, 0.55, black)
        k.box(s, 0.98, 0, 0.58, 0.16, 0.6, '#2f3235')
        k.box(s, 0.88, 0.24, 0.36, 0.12, 0.1, '#0f1011')
      }
    })
  for (const [u, d] of coopStands)
    k.at(u, k.ground(u, -d) - level, -d, 0, () => {
      const metal = 'metal:#9ba0a3'
      for (const s of [-0.34, 0.34]) k.rod(0, -0.05, s, 0, 0.72, s, 0.025, metal, 8)
      k.rod(0, 0.72, -0.34, 0, 0.8, -0.26, 0.025, metal, 8)
      k.rod(0, 0.8, -0.26, 0, 0.8, 0.26, 0.025, metal, 8)
      k.rod(0, 0.8, 0.26, 0, 0.72, 0.34, 0.025, metal, 8)
    })
}

export function paintUnityCourt(k: Kit, site: Feature) {
  inFront(k, unity, () => {
    pave(k, [-2.4, end + 0.4], [0.05, 5], 'flags:#b3a493')
    pave(k, [-2.4, 0], [-2.2, 0.05], 'flags:#b3a493')
    upper(k)
    shops(k)
    side(k)
    roofs(k)
    rear(k)
    street(k, site)
  })
  return true
}
