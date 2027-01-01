import type { Kit } from '../kit'
import { archBand, on, pierced } from '../regional/groveParts'
import {
  chimney,
  deck,
  flat,
  hipped,
  pipe,
  plate,
  plan,
  rect,
  sash,
  wall,
  type Opening,
} from '../regional/hillsVillas'
import { pitched, sheet } from '../regional/placeParts'
import { bistro, counter } from './displayJoinery'
import { cornerRoom, glass, pendant } from './petersfieldBars'
import { spray } from './planting'
import type { BuildingDetail } from './types'

// Former Travellers Rest. CAMRA records closure to the public on 4 July 2024.
// The hotel still serves residents. Keep its separate restaurant closed, with
// the dining room visible through real reveals and no old Beefeater lettering.
// Huntingdon Road in June 2016, Geograph 5151238. Side entrance in June 2013,
// Geograph 3535963. The two roof levels also show in the 1 m EA composite.
const stock = 'stock:#fff4d0:#aba08c:0.33'
const red = 'brick:#d18a62'
const mixed = 'stock:#e6ad7d:#80533e:0.58'
const infill = 'render:#e9bca8'
const ivory = '#f4eddb'
const dark = 'metal:#25272e'
const blue = 'slate:#87858a'
const wood = '#815435'
const copper = '#a48363'
const high = 5.39,
  top = 6.19

function lantern(k: Kit, x: number, y: number) {
  k.box(x, y + 0.08, 0.107, 0.061, 0.077, 0.248, dark)
  k.cyl(x, y + 0.158, 0.195, 0.037, 0.172, 0.127, dark, 4)
  k.cyl(x, y - 0.027, 0.195, 0.14, 0.102, 0.254, 'light:#ffdfa5', 4)
  k.cyl(x, y - 0.181, 0.195, 0.114, 0.041, 0.063, dark, 4)
  for (const s of [-1, 1]) k.rod(x + 0.14 * s, y + 0.12, 0.195, x + 0.1 * s, y - 0.17, 0.195, 0.012, dark, 5)
}

function gateway(k: Kit, l: number, r: number, x: number, left: boolean, base: number) {
  const hole = { x, w: 1.29, y: 0.052, h: 2.024, rise: 0.554, back: left ? '#837961' : infill, deep: 0.146 }
  pierced(k, [l, r], [base, 3.05], stock, [hole])
  archBand(k, hole, 0.216, red)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.756, 1.048, 0.009, 0.217, 2.062, 0.058, red)
    k.box(x + s * 0.756, 2.077, 0.038, 0.298, 0.128, 0.1, 'stone:#e1c6ab')
  }
  k.box(x, 2.747, 0.036, 0.147, 0.33, 0.08, 'stone:#e1c6ab')
  if (left) {
    for (let i = -4; i <= 4; i++) k.box(x + 0.139 * i, 1.092, -0.056, 0.028, 2.076, 0.028, dark)
    for (const y of [0.188, 1.971]) k.box(x, y, -0.048, 1.303, 0.04, 0.039, dark)
  } else k.box(x, 1.886, -0.055, 0.423, 0.29, 0.036, 'metal:#8d918c')
  const roofTop = 3.445
  plate(
    k,
    [
      [l, 3.05],
      [r, 3.05],
      [x, roofTop],
    ],
    [],
    0,
    stock
  )
  k.at(x, 0, -1.778, Math.PI / 2, () =>
    pitched(k, {
      w: 1.837,
      d: (r - l) / 2,
      eaves: 3.05,
      ridge: roofTop,
      finish: blue,
      wall: stock,
      trim: dark,
      over: 0.065,
      verge: 0.04,
    })
  )
}

// Swept wall at the car park end. The first part rises slowly, then
// curls up to meet the side of the porch. Keep the footway beyond clear.
function sweep(k: Kit, base: number) {
  const left = -3.57
  const y = (t: number) => 1.29 + 1.726 * (1 - Math.sqrt(1 - t * t))
  const at = (t: number) => left * (1 - t)
  for (let i = 0; i < 11; i++) {
    const u = Math.sin((i * Math.PI) / 22),
      v = Math.sin(((i + 1) * Math.PI) / 22)
    const x = at(u),
      X = at(v),
      h = y(u),
      H = y(v)
    sheet(
      k,
      [
        [x, base, 0],
        [X, base, 0],
        [X, H, 0],
        [x, h, 0],
      ],
      stock
    )
    sheet(
      k,
      [
        [X, base, -0.26],
        [x, base, -0.26],
        [x, h, -0.26],
        [X, H, -0.26],
      ],
      stock
    )
    sheet(
      k,
      [
        [x, h, 0],
        [X, H, 0],
        [X, H, -0.26],
        [x, h, -0.26],
      ],
      stock
    )
    k.box(
      (x + X) / 2,
      (h + H) / 2,
      -0.13,
      Math.hypot(X - x, H - h) + 0.038,
      0.132,
      0.327,
      stock,
      0,
      0,
      Math.atan2(H - h, X - x)
    )
  }
  k.box(left, (1.29 + base) / 2, -0.13, 0.081, 1.29 - base, 0.269, stock)
}

function bay(k: Kit, x: number, base: number) {
  k.at(x, 0, 0.923, 0, () => {
    wall(k, [-0.964, 0.964, base, 2.426], stock, [
      sash(0, 0.924, 1.895, 1.349, {
        glass,
        frame: ivory,
        panes: [5, 2],
        rows: [0.737],
        bar: 0.043,
        sill: ivory,
      }),
    ])
    for (const s of [-1, 1])
      k.at(0.961 * s, 0, -0.46, (s * Math.PI) / 2, () => {
        wall(k, [-0.466, 0.466, base, 2.426], stock, [
          sash(0, 0.924, 0.891, 1.349, {
            glass,
            frame: ivory,
            panes: [2, 2],
            rows: [0.737],
            bar: 0.043,
            sill: ivory,
          }),
        ])
      })
    k.box(0, 0.025, -0.45, 1.918, 0.05, 0.933, '#75583e')
  })
}

function roadside(k: Kit, base: number) {
  sweep(k, base)
  gateway(k, 0, 3.03, 1.515, true, base)
  gateway(k, 13.55, 16.16, 14.855, false, base)
  // The three first-floor windows sit over two shallow boxed bays and
  // a white-painted panel on the front of the former restaurant.
  const left = 5.53,
    right = 11.14
  wall(
    k,
    [3.03, 13.55, 2.392, high],
    stock,
    [5.35, 8.29, 11.23].map((x, i) =>
      sash(x, 3.355, 0.996, 1.647, {
        frame: ivory,
        bar: 0.026,
        panes: [3, 4],
        blind: i === 1 ? 0.76 : 0,
        sill: ivory,
      })
    )
  )
  for (const [a, b] of [
    [3.03, left - 0.959],
    [left + 0.959, right - 0.959],
    [right + 0.959, 13.55],
  ]) {
    flat(k, a, b, base, 2.393, 0, stock)
    if (a < 4 || b > 13) flat(k, a, b, base, 0.564, 0.025, infill)
  }
  flat(k, 6.49, 10.18, 0.64, 2.341, 0.026, 'paintedStock:#f2e9da')
  k.box(8.331, 0.479, 0.31, 3.668, 0.327, 0.608, 'stone:#ab9a83')
  bay(k, left, base)
  bay(k, right, base)
  cornerRoom(k, plan([4.56, 12.11], [-3.45, 0]), 1, 2.382, 'render:#a08768', '#816245')
  for (const x of [left, right]) {
    k.box(x, 1.286, -2.716, 3.092, 2.123, 0.09, 'cafeWindow:#a7896e')
    k.at(x, 0.042, -0.869, 0, () => bistro(k, wood, '#a36132'))
    pendant(k, x, -1.343, 2.383, '#3e3934')
  }
  sheet(
    k,
    [
      [4.224, 2.376, 1.18],
      [12.478, 2.376, 1.18],
      [11.793, 3.099, -0.017],
      [4.943, 3.099, -0.017],
    ],
    blue
  )
  sheet(
    k,
    [
      [4.224, 2.376, -0.017],
      [4.224, 2.376, 1.18],
      [4.943, 3.099, -0.017],
    ],
    blue
  )
  sheet(
    k,
    [
      [12.478, 2.376, 1.18],
      [12.478, 2.376, -0.017],
      [11.793, 3.099, -0.017],
    ],
    blue
  )
  k.box(8.351, 2.357, 0.6, 8.26, 0.12, 1.211, dark)
  for (const x of [3.73, 12.91]) lantern(k, x, 2.197)
  for (const x of [3.63, 4.25, 6.19, 7.22, 9.24, 10.21, 12.39, 13.05])
    k.box(x, 4.997, 0.042, 0.088, 0.154, 0.129, dark)
  pipe(k, 12.537, base, 2.396)
}

function dining(k: Kit) {
  // The tourist board photograph shows a timber beam, framed art above
  // the panelling, stained tables and a mix of upholstered and dark chairs.
  cornerRoom(k, plan([2.34, 16.49], [-4.7, 0]), 1, 2.546, 'render:#c29257', '#866a49')
  for (const x of [3.77, 6.013, 8.416, 10.76, 12.433]) {
    k.at(x, 0.033, -1.093, Math.PI / 2, () => bistro(k, wood, x < 7 ? '#b87432' : '#302b29'))
    if (x !== 12.433) pendant(k, x, -1.423, 2.556, '#4f4138')
  }
  for (const x of [4.61, 9.44, 14.38]) {
    k.box(x, 1.215, -3.575, 0.164, 2.431, 0.164, wood)
    k.box(x, 2.387, -2.26, 0.182, 0.279, 4.483, wood)
  }
  for (let j = 0; j < 5; j++) {
    const x = 4.68 + 0.907 * j
    k.box(x, 1.636, -4.597, 0.761, 0.867, 0.057, '#453025')
    k.box(x, 1.636, -4.559, 0.646, 0.747, 0.028, '#eee1c8')
    k.box(x, 1.636, -4.532, 0.523, 0.568, 0.031, j % 2 ? '#a16939' : '#955536')
  }
  k.at(12.367, 0.03, -3.455, 0, () => counter(k, 3.762, wood, ivory))
}

function doorway(k: Kit, base: number) {
  const timber = 'matte:#98623d'
  wall(k, [12.934, 16.485, base, 2.57], mixed, [
    {
      ring: rect(14.3, 0.091, 1.77, 2.17),
      glass,
      frame: timber,
      rim: 0.086,
      cols: [0.62],
      bar: 0.084,
    },
  ])
  k.box(14.357, 1.091, 0.054, 0.039, 0.45, 0.076, 'metal:#c89a54')
  k.box(14.324, 2.445, 0.124, 1.438, 0.218, 0.219, dark)
  k.sign(14.324, 2.445, 0.24, 1.37, 0.162, 'Entrance', dark, '#f0c587', 0, { border: false })
  k.box(15.871, 1.548, 0.051, 0.437, 0.689, 0.101, dark)
  k.box(15.871, 1.548, 0.11, 0.351, 0.563, 0.043, ivory)
  for (const x of [13.32, 16.036]) {
    k.cyl(x, 0.188, 0.327, 0.194, 0.126, 0.312, '#aa6844', 9)
    k.cyl(x, 0.431, 0.327, 0.111, 0.171, 0.212, '#415332', 8)
  }
}

// The two parking-side photographs show white and red trailing flowers
// hanging from brackets fixed to alternate mullions.
function basket(k: Kit, x: number) {
  k.rod(x, 2.432, 0.064, x, 2.432, 0.524, 0.011, dark, 5)
  k.rod(x, 2.195, 0.075, x, 2.432, 0.414, 0.008, dark, 5)
  for (const s of [-1, 1]) k.rod(x, 2.432, 0.486, x + 0.168 * s, 1.868, 0.486, 0.006, dark, 4)
  k.cyl(x, 1.842, 0.486, 0.205, 0.097, 0.184, '#7e5736', 8)
  spray(k, x - 0.078, 1.964, 0.457, 0.295, '#9e3b43')
  spray(k, x + 0.076, 1.831, 0.519, 0.31, '#f1eade')
}

function dormer(k: Kit, x: number) {
  const y = 5.32,
    h = 5.964,
    z = -2.862
  k.tri([x - 0.627, y, z], [x + 0.627, y, z], [x, h, z], copper)
  for (const s of [-1, 1]) {
    k.rod(x + 0.627 * s, y, z + 0.016, x, h, z + 0.016, 0.066, dark, 5)
    const a: [number, number, number] = [x + 0.661 * s, y, z]
    const b: [number, number, number] = [x, h, z]
    sheet(k, [s < 0 ? a : b, s < 0 ? b : a, [x, h, -4.174]], blue)
  }
}

function side(k: Kit, w: number, base: number) {
  dining(k)
  const openings: Opening[] = []
  for (let i = 0; i < 10; i++) {
    const x = 2.922 + i * 1.044
    openings.push(sash(x, 0.867, 0.946, 1.582, { glass, frame: ivory, panes: [1, 1], sill: ivory }))
  }
  wall(k, [2.347, 12.934, base, 2.688], mixed, openings)
  for (let i = 0; i <= 10; i++) {
    const x = 2.4 + i * 1.044
    k.box(x, 1.753, 0.039, 0.135, 1.733, 0.142, ivory)
    if (i % 2 === 1) k.box(x, 2.407, 0.139, 0.089, 0.162, 0.114, dark)
    else basket(k, x)
  }
  k.box(7.645, 2.527, 0.04, 10.61, 0.141, 0.113, ivory)
  sheet(
    k,
    [
      [2.351, 2.683, 0.094],
      [12.984, 2.683, 0.094],
      [12.984, 4.058, -3.16],
      [2.351, 4.058, -3.16],
    ],
    'metal:#acb5b5'
  )
  for (let i = 0; i <= 16; i++) {
    const x = 2.332 + i * 0.665
    k.rod(x, 2.712, 0.09, x, 4.098, -3.168, 0.032, 'metal:#dbd9d2', 5)
  }
  k.box(7.67, 2.637, 0.077, 10.668, 0.125, 0.113, dark)
  for (const x of [3.591, 6.482, 9.37, 12.259]) dormer(k, x)
  doorway(k, base)
  k.at(0, 0, -3.016, 0, () => {
    wall(k, [16.44, w, base, 3.995], 'render:#e7e2ce', [
      { ring: rect(17.454, 0.127, 1.14, 2.181), glass: dark, frame: '#55473c' },
      ...[18.971, 22.512].map((x) => sash(x, 0.968, 0.72, 1.311, { frame: ivory, panes: [2, 4] })),
    ])
    k.box(17.454, 1.213, 0.026, 0.337, 0.103, 0.037, 'metal:#c0b8a1')
    wall(k, [0, w, 3.993, high], copper, [sash(16.991, 4.378, 1.315, 0.33, { panes: [1, 1] })])
    for (let x = 1.2; x < w; x += 0.304)
      if (x < 16.27 || x > 17.739) flat(k, x, x + 0.013, 4, high, 0.007, '#85674d')
  })
  // Recessed drive-side service entrance beneath the long slate skirt.
  sheet(
    k,
    [
      [13, 2.502, 0.111],
      [w, 2.502, -0.192],
      [w, 4.012, -3.068],
      [13, 4.012, -3.068],
    ],
    blue
  )
  k.box(18.341, 2.462, -0.037, w - 12.94, 0.123, 0.125, dark, 0.028)
  k.box(19.686, (2.453 + base) / 2, -0.419, 0.478, 2.453 - base, 0.517, dark)
  lantern(k, 17.812, 2.162)
  k.box(17.812, 2.36, -0.03, 0.034, 0.227, 0.107, dark)
  k.box(19.686, 1.67, -0.145, 0.262, 0.411, 0.084, ivory)
  // Close the slate skirt against the swept entrance pier.
  sheet(
    k,
    [
      [w, 2.52, -0.181],
      [w, 2.52, -3.054],
      [w, 4.015, -3.054],
    ],
    stock
  )
  k.box(16.431, 1.221, -1.469, 0.105, 2.679, 3.041, mixed)
  const turret = plan([13.064, 16.423], [-3.218, -0.283])
  k.box(14.744, 3.48, -1.758, 3.351, 1.95, 2.916, '#322e32')
  for (let i = 0; i < 16; i++) flat(k, 13.206 + 0.202 * i, 13.224 + 0.202 * i, 2.817, 4.37, -0.292, '#494348')
  hipped(k, turret, { eaves: 4.5, top: 6.111, run: 1.322, finish: blue, over: 0.109, trim: dark })
  for (const side of [-1, 1])
    k.rod(14.744 + side * 1.787, 4.376, -0.17, 14.744 + side * 0.357, 6.121, -1.601, 0.043, 'metal:#bbb8b2', 6)
}

function roofAndService(k: Kit, base: number) {
  hipped(k, plan([3.03, 13.55], [-23.66, 0]), {
    eaves: high,
    top,
    run: 1.39,
    finish: blue,
    over: 0.155,
    trim: dark,
  })
  for (const x of [3.363, 13.021])
    chimney(k, [x, -2.626], [0.85, 0.718], [5.036, 7.071], stock, { pots: 2, clay: '#c7b48f' })
  on(k, [13.55, 0], [13.55, -7.036], (w) => flat(k, 0, w, 2.879, high, 0, stock))
  on(k, [16.167, 0], [16.167, -7.036], (w) => wall(k, [0, w, base, 3.083], stock))
  deck(k, plan([13.53, 16.166], [-7.065, -3.512]), 3.078, '#626266')
  // Rear rooms and utility yard use the measured lower outline and a
  // higher set-back roof. No evidence of visitor access on this side.
  on(k, [13.545, -7.04], [18.059, -7.04], (w) => wall(k, [0, w, base, 3.02], stock))
  on(k, [18.059, -7.04], [18.255, -23.63], (w) =>
    wall(k, [0, w, base, 3.02], stock, [
      sash(4.451, 1.581, 1.14, 0.733, { panes: [2, 1] }),
      sash(7.349, 1.581, 1.14, 0.733, { panes: [2, 1] }),
      { ring: rect(13.226, 0.138, 1.261, 2.087), glass: '#534539' },
    ])
  )
  deck(
    k,
    [
      [13.55, -7.04],
      [18.064, -7.04],
      [18.26, -23.63],
      [13.54, -23.63],
    ],
    3.021,
    '#595959'
  )
  k.box(14.988, 4.519, -14.645, 2.955, 3.182, 15.127, stock)
  k.box(14.988, 6.112, -14.645, 3.091, 0.135, 15.314, '#6d6a64')
  on(k, [18.254, -23.637], [0, -23.637], (w) => {
    wall(k, [0, w, base, 3.011], stock, [sash(9.51, 1.18, 1.18, 1.142), sash(12.731, 1.18, 1.18, 1.142)])
    wall(
      k,
      [4.694, 15.272, 3.008, high],
      stock,
      [6.512, 9.72, 13.27].map((x) => sash(x, 3.562, 1.051, 1.344))
    )
  })
  on(k, [0, -23.641], [0, -21.282], (w) => wall(k, [0, w, base, 3.211], infill))
  deck(k, plan([0, 3.03], [-23.643, -21.266]), 3.216, '#878384')
}

export default {
  id: 'w151609776',
  name: 'Premier Inn guest restaurant',
  partOf: 'w151609812',
  tenantUnverified: true,
  view: [-1608.81, -2054.28, -1617.36, -2041.95, 2.84],
  wall: stock,
  roof: blue,
  eaves: high,
  roofRise: top - high,
  mass(k, { points: p }) {
    if (p.length !== 6) return false
    const base = k.scope === 'building' ? -0.111 : -0.409
    on(k, p[1], p[2], () => {
      roadside(k, base)
      roofAndService(k, base)
    })
    on(k, p[0], p[1], (w) => side(k, w, base))
    return true
  },
} satisfies BuildingDetail
