import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { on } from '../groveParts'
import { arched, deck, flat, pipe, plan, rect, wall, type Opening } from '../hillsVillas'
import type { Place } from '../placePainters'
import { along, gardenWall, pave, sheet, shrub } from '../placeParts'
import {
  change,
  fence,
  front,
  garage,
  pen,
  rails,
  range,
  rangeOrigin,
  rangeYaw,
  rear,
  store,
  storeOrigin,
  storeYaw,
  width,
} from './plans/huntingdonYard'

// The modern offices and stables at 307 Huntingdon Road, sheet 22 in
// the Eddington environmental statement (2025, volume 3 part 3, p.112).
// The historic map names are not signs. These are private service doors.
const honey = 'stock:#f4d196:#c59e6d:0.46'
const old = 'stock:#cdb186:#8f806f:0.68'
const charcoal = 'paintedStock:#433f44'
const steel = 'metal:#a9b3b9'
const zinc = 'metal:#82898e'
const iron = 'metal:#343737'
const low = -0.831

function shutter(k: Kit, x: number, w: number, h: number, see: boolean): Opening {
  const casing = see ? -0.136 : -0.041
  const count = Math.round(h / 0.094)
  for (let i = 1; i < count; i++) {
    const y = 0.062 + (i * h) / count
    flat(k, x - w / 2 + 0.064, x + w / 2 - 0.064, y, y + 0.014, casing, '#606769')
  }
  if (see) {
    flat(k, x - w / 2 + 0.093, x + w / 2 - 0.093, 1.431, 1.91, casing + 0.013, 'glass:#687071')
    const n = Math.round(w / 0.238)
    for (let i = 1; i < n; i++) {
      const u = x - w / 2 + 0.093 + (i * (w - 0.186)) / n
      flat(k, u - 0.012, u + 0.012, 1.429, 1.92, casing + 0.023, zinc)
    }
    for (const y of [1.565, 1.733])
      flat(k, x - w / 2 + 0.077, x + w / 2 - 0.077, y, y + 0.019, casing + 0.024, zinc)
  } else {
    k.box(x, h + 0.245, 0.156, w + 0.215, 0.312, 0.302, steel)
    k.box(x, h + 0.087, 0.106, w + 0.223, 0.052, 0.215, iron)
    for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.036), h / 2, 0.044, 0.079, h + 0.14, 0.102, zinc)
  }
  return { ring: rect(x, 0.062, w, h), glass: steel, deep: -casing + 0.017, frame: iron, rim: 0.058 }
}

function door(k: Kit, x: number, b = 0.04): Opening {
  k.box(x + 0.373, b + 0.963, -0.004, 0.134, 0.052, 0.093, iron)
  k.box(x, b + 1.071, -0.084, 0.941, 2.016, 0.029, 'metal:#b8b8ae')
  return { ring: rect(x, b, 1.086, 2.147), frame: zinc, glass: '#908d80', rim: 0.049 }
}

function lamp(k: Kit, x: number, y: number) {
  k.rod(x, y, 0.019, x, y, 0.134, 0.183, iron, 12)
  k.rod(x, y, 0.129, x, y, 0.157, 0.153, '#e8e3d7', 12)
}

function endCurve(k: Kit, l: number, r: number, v: number, d: number, h: number, top: number) {
  // A shallow continuous curve in the survey, with a taller aluminium
  // fascia at the yard end. The covering steps down at the transverse seam.
  const y = (x: number) => top - (top - h) * ((2 * x - l - r) / (r - l)) ** 2
  const out = v - 0.33,
    back = d + 0.129
  const crown: Vec2[] = []
  for (let i = 0; i < 14; i++) {
    const a = l - 0.614 + (i * (r - l + 1.228)) / 14,
      b = l - 0.614 + ((i + 1) * (r - l + 1.228)) / 14
    const A = y(a),
      B = y(b)
    sheet(
      k,
      [
        [a, A, -out],
        [b, B, -out],
        [b, B, -back],
        [a, A, -back],
      ],
      zinc
    )
    k.box(
      (a + b) / 2,
      (A + B) / 2 - 0.157,
      -out,
      Math.hypot(b - a, B - A) + 0.007,
      0.396,
      0.114,
      steel,
      0,
      0,
      Math.atan2(B - A, b - a)
    )
    if (i === 0) crown.push([l, y(l)])
    if (i !== 13) crown.push([b, B])
  }
  crown.push([r, y(r)])
  const skirt: Vec2[] = [[l, h - 0.307], [r, h - 0.307], ...crown.reverse()]
  k.at(0, 0, -v, 0, () => wall(k, skirt, honey))
  k.at(0, 0, -d, Math.PI, () => wall(k, skirt.map(([x, Y]): Vec2 => [-x, Y]).reverse(), honey))
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ]) {
    k.box(x + s * 0.611, h - 0.243, -(back + out) / 2, 0.118, 0.24, back - out, iron)
    k.box(x + s * 0.273, h - 0.292, -(back + out) / 2, 0.691, 0.067, back - out, '#564f46')
  }
}

function curvedStore(k: Kit) {
  const l = 0.36,
    r = width,
    eaves = 3.903,
    back = 3.268
  endCurve(k, l, r, front, change, eaves, 4.887)
  endCurve(k, l, r, change, rear, back, 4.013)
  k.at(0, 0, -front, 0, () => {
    const gates = [
      shutter(k, 3.131, 2.962, 2.982, true),
      shutter(k, 8.637, 2.905, 2.982, true),
      shutter(k, 12.675, 3.037, 3.031, true),
      shutter(k, 18.378, 2.849, 3.119, true),
    ]
    wall(k, [l, r, low, eaves - 0.293], honey, [...gates, ...[5.644, 15.462, 21.043].map((x) => door(k, x))])
    for (const x of [6.534, 10.661, 14.526, 20.146]) lamp(k, x, 2.478)
    for (const x of [l + 0.093, r - 0.105]) pipe(k, x, low, eaves - 0.225)
    k.box(21.668, 3.197, 0.106, 0.334, 0.341, 0.214, zinc)
    k.rod(21.767, 0.173, 0.063, 21.767, 3.195, 0.063, 0.024, iron, 5)
  })
  for (const [x, s] of [
    [l, -1],
    [r, 1],
  ]) {
    k.at(x, 0, 0, (s * Math.PI) / 2, () => {
      const [a, b] = s > 0 ? [front, change] : [-change, -front]
      const [c, d] = s > 0 ? [change, rear] : [-rear, -change]
      wall(k, [a, b, low, eaves - 0.297], honey, s > 0 ? [door(k, 11.588)] : [])
      wall(k, [c, d, low, back - 0.295], honey)
      pipe(k, (s > 0 ? b : a) - s * 0.206, low, eaves - 0.284)
      pipe(k, (s > 0 ? d : c) - s * 0.206, low, back - 0.287)
    })
  }
  k.at(0, 0, -rear, Math.PI, () => wall(k, [-r, -l, low, back - 0.293], honey))
  k.at(r, 0, -11.455, Math.PI / 2, () => {
    sheet(
      k,
      [
        [-2.456, 2.868, 2.424],
        [2.456, 2.868, 2.424],
        [2.456, 3.095, 0],
        [-2.456, 3.095, 0],
      ],
      steel
    )
    k.box(0, 2.828, 2.426, 4.934, 0.142, 0.129, zinc)
    for (const s of [-1, 1]) k.box(s * 2.401, 1.354, 2.384, 0.117, 3.016, 0.117, zinc)
  })
}

function vent(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.052, w, h, 0.102, iron)
  for (let j = -3; j <= 3; j++)
    flat(k, x - w * 0.44, x + w * 0.44, y + (h * j) / 8 - 0.016, y + (h * j) / 8 + 0.016, 0.109, zinc)
}

function light(x: number, b: number, w: number, h: number): Opening {
  return {
    ring: arched(x, b, w, h, 0.089),
    rim: 0.063,
    frame: '#dedfd6',
    cols: [0.211, 0.455, 0.706],
    bar: 0.032,
    sill: 'stone:#b2a283',
    glass: 'glass:#333e42',
  }
}

function corrugated(k: Kit, l: number, r: number, f: number, b: number, y: number, top: number) {
  const mid = (l + r) / 2,
    off = 0.283
  const drop = y - ((top - y) * off) / (mid - l),
    out = f - 0.207,
    back = b + 0.212
  const roof = 'metal:#686661'
  for (const s of [-1, 1]) {
    const x = s === 1 ? r + off : l - off
    const a = s === 1 ? out : back,
      c = s === 1 ? back : out
    sheet(
      k,
      [
        [x, drop, -a],
        [x, drop, -c],
        [mid, top, -c],
        [mid, top, -a],
      ],
      roof
    )
    k.box(x, drop - 0.038, -(a + c) / 2, 0.21, 0.177, back - out, iron)
    k.box(x - s * 0.405, drop - 0.097, -(a + c) / 2, 0.817, 0.047, back - out, '#5f5c54')
    // Corrugations run down each pitch from the ridge. The tight
    // profile is most visible at the eaves and just above the barge.
    const n = Math.round((back - out) / 0.362)
    for (let j = 0; j <= n; j++) {
      const z = -out - (j * (back - out)) / n
      sheet(
        k,
        [
          [x, drop + 0.021, z + s * 0.022],
          [x, drop + 0.021, z - s * 0.022],
          [mid, top + 0.021, z - s * 0.022],
          [mid, top + 0.021, z + s * 0.022],
        ],
        '#505051'
      )
    }
    for (const v of [out, back]) k.rod(x, drop - 0.049, -v, mid, top - 0.049, -v, 0.095, '#625c54', 6)
  }
  k.box(mid, top, -(back + out) / 2, 0.219, 0.137, back - out, '#666260')
  for (let v = f + 1.94; v < b; v += 5.255) {
    k.cyl(mid, top + 0.144, -v, 0.139, 0.171, 0.304, zinc, 7)
    k.cyl(mid, top + 0.326, -v, 0.242, 0.221, 0.079, '#85847d', 8)
  }
}

// The eastern wall is a single mapped line. Keep both sides of the
// roof step on it. A parallel approximation misses by almost half a metre.
const easternWall = Math.PI / 2 + Math.atan2(0.81, 56.84)

function rangeFront(k: Kit) {
  const y = 3.567,
    top = 6.641,
    w = 16.8
  const windows = [
    light(2.357, 2.23, 1.396, 0.552),
    light(5.842, 2.23, 1.356, 0.552),
    light(8.349, 4.166, 1.249, 1.043),
  ]
  wall(
    k,
    [
      [0, low],
      [w, low],
      [w, y],
      [w / 2, top],
      [0, y],
    ],
    honey,
    windows
  )
  flat(k, 0, w, low, 0.632, 0.023, charcoal)
  for (const x of [6.049, 10.401]) vent(k, x, 4.348, 0.75, 0.927)
  for (const x of [1.474, 7.952, 12.248]) lamp(k, x, 2.035)
  k.box(w / 2, 3.098, 0.092, w, 0.083, 0.109, iron)
  pipe(k, w - 0.17, low, y)
  k.at(0, 0, 0, -Math.PI / 2 + Math.atan2(0.22, 34.47), () => {
    const lights = [-1.962, -10.672, -17.567, -22.341, -26.417, -31.23].map((x) =>
      light(x, 2.239, 1.612, 0.548)
    )
    wall(k, [-34.475, 0, low, y], honey, [...lights, door(k, -5.867, 0.376), door(k, -15.198, 0.109)])
    for (const [l, r] of [
      [-34.479, -15.741],
      [-14.655, -6.41],
      [-5.324, 0],
    ])
      flat(k, l, r, low, 0.656, 0.013, charcoal)
    for (const x of [-7.622, -15.97, -27.57]) pipe(k, x, low, y)
    lamp(k, -4.548, 2.403)
    k.box(-3.882, 2.468, 0.086, 0.402, 0.469, 0.199, steel)
    k.box(-0.875, 1.349, 0.12, 0.397, 0.704, 0.24, '#b5afa1')
    k.rod(-0.874, 1.633, 0.126, -0.874, 3.051, 0.126, 0.023, zinc, 5)
    for (const Y of [3.086, 3.177]) k.box(-17.22, Y, 0.079, 34.44, 0.051, 0.086, iron)
  })
  k.at(w, 0, 0, easternWall, () => {
    wall(
      k,
      [
        [0, low],
        [34.474, low],
        [34.474, y + 0.18],
        [0, y],
      ],
      honey,
      [5.74, 13.42, 27.481].map((x) => light(x, 2.174, 1.457, 0.516))
    )
    flat(k, 0, 34.474, low, 0.648, 0.013, charcoal)
    for (const x of [0.281, 17.347, 33.193]) pipe(k, x, low, y)
  })
  k.at(0, 0, -34.471, Math.PI, () =>
    wall(
      k,
      [
        [-16.31, low],
        [0.22, low],
        [0.22, y - 0.081],
        [-w / 2, top],
        [-16.31, y + 0.18],
      ],
      honey
    )
  )
  corrugated(k, 0, w, 0, 34.471, y, top)
}

function endRange(k: Kit) {
  // The change of span at V 34.47 shows in both the mapped outline and
  // the surface model. Rear doors and windows are estimates.
  const l = 2.99,
    r = 16.062,
    a = 34.471,
    b = 56.803,
    h = 4.366,
    top = 6.754
  corrugated(k, l, r, a, b, h, top)
  for (const [x, angle, s] of [
    [3.195, -Math.PI / 2 + Math.atan2(0.1, 22.27), -1],
    [16.8, easternWall, 1],
  ]) {
    k.at(x, 0, 0, angle, () => {
      const windows = [37.151, 43.506, 47.56, 52.171].map((u) => light(u * s, 2.32, 1.314, 0.621))
      const p = s === 1 ? a : -b,
        q = s === 1 ? b : -a
      wall(k, [p, q, low, h], honey, windows)
      flat(k, p, q, low, 0.653, 0.018, charcoal)
      for (const u of [p + 0.252, q - 0.252]) pipe(k, u, low, h)
    })
  }
  k.at(0, 0, -a, 0, () =>
    wall(
      k,
      [
        [l, low],
        [16.31, low],
        [16.31, h],
        [(l + r) / 2, top],
        [l, h],
      ],
      honey
    )
  )
  k.at(0, 0, -b, Math.PI, () => {
    const x = -(l + r) / 2
    wall(
      k,
      [
        [-15.99, low],
        [-2.94, low],
        [-2.94, h],
        [x, top],
        [-15.99, h],
      ],
      honey,
      [door(k, x), light(x - 3.032, 2.192, 1.482, 0.522), light(x + 3.112, 2.192, 1.482, 0.522)]
    )
    flat(k, -r, x - 0.543, low, 0.639, 0.019, charcoal)
    flat(k, x + 0.543, -l, low, 0.639, 0.019, charcoal)
  })
}

function returnGarage(k: Kit) {
  const [l, r, a, b] = garage
  k.at(0, 0, -a, 0, () => {
    wall(k, [l, r, low, 3.034], old, [
      shutter(k, -9.121, 2.743, 2.111, false),
      shutter(k, -5.628, 2.796, 2.111, false),
    ])
    k.box((l + r) / 2, 3.044, 0.009, r - l + 0.022, 0.109, 0.184, old)
    flat(k, l, r, 2.683, 2.701, 0.019, '#695342')
  })
  on(k, [l, -b], [l, -a], (w) => {
    wall(k, [0, w, low, 3.448], old)
    flat(k, 0, w, low, 0.206, 0.011, charcoal)
    k.box(w / 2, 3.438, 0, w + 0.135, 0.131, 0.248, old)
    k.box(w * 0.373, 2.556, 0.118, 0.213, 0.18, 0.302, iron)
  })
  on(k, [r, -a], [r, -b], (w) => wall(k, [0, w, low, 2.861], old))
  on(k, [r, -b], [l, -b], (w) => wall(k, [0, w, low, 2.823], old))
  deck(k, plan([l, r], [-b, -a]), 2.835, '#58574f')
  k.box(l + 0.099, 3.13, -(a + b) / 2, 0.198, 0.628, b - a, old)
  k.box((l + r) / 2, 2.92, -a - 0.102, r - l, 0.211, 0.213, old)
}

function courtPaving(k: Kit) {
  // Continuous poured apron between the two mapped ranges, up to the
  // edge of the service lane, with separate seams and weathered margins.
  pave(
    k,
    [store(-0.844, front), store(25.38, front), range(-12.21, 0.094), range(14.263, 0.094)],
    -0.004,
    'aggregate:#b8ad99'
  )
  pave(
    k,
    [store(width - 0.011, front), store(25.38, front), store(24.794, 18.369), store(width - 0.011, 18.369)],
    -0.005,
    'aggregate:#a59d89'
  )
  pave(
    k,
    [
      range(-12.21, 0.094),
      range(0, 0.094),
      range(0, 17.53),
      range(-2.373, 17.53),
      range(-2.373, 11.353),
      range(-12.625, 11.353),
    ],
    -0.005,
    'aggregate:#a49783'
  )
  pave(
    k,
    [range(-2.74, 0.012), range(-0.031, 0.012), range(-0.031, 6.507), range(-2.74, 6.507)],
    0.005,
    'flags:#b5ada0'
  )
  for (let i = 0; i < 6; i++) {
    const x = 1.013 + i * 4.19
    pave(
      k,
      [store(x, front), store(x + 0.044, front), store(x + 0.044, -7.627), store(x, -7.627)],
      0.004,
      '#736f64'
    )
  }
  for (const v of [-2.971, -7.652])
    pave(
      k,
      [store(-0.775, v), store(25.273, v), store(25.273, v - 0.044), store(-0.775, v - 0.044)],
      0.004,
      '#77756b'
    )
}

function railings(k: Kit) {
  for (const line of rails) {
    gardenWall(k, line, 0.194, 'brick:#975b42', '#706456', 0.168)
    along(k, line, 1.338, (w, _, last) => {
      const post = (x: number) => k.cyl(x, 0.685, 0, 0.029, 0.029, 0.947, steel, 7)
      post(-w / 2)
      if (last) post(w / 2)
      for (const y of [0.713, 1.157]) k.rod(-w / 2, y, 0, w / 2, y, 0, 0.03, steel, 7)
    })
  }
  for (const [i, line] of [pen, ...fence].entries()) {
    const h = i === 0 ? 1.249 : 2.131
    along(k, line, 1.92, (w, _, last) => {
      const post = (x: number) => k.box(x, h / 2 - 0.061, 0, 0.081, h + 0.221, 0.089, zinc)
      post(-w / 2)
      if (last) post(w / 2)
      for (const y of [0.137, h - 0.082]) k.box(0, y, 0, w, 0.067, 0.052, steel)
      const n = Math.round(w / 0.147)
      for (let j = 1; j < n; j++) k.box(w * (j / n - 0.5), h / 2 + 0.028, 0, 0.047, h - 0.143, 0.048, steel)
      if (i === 0) k.box(0, 0.251, 0.009, w, 0.261, 0.074, zinc)
    })
  }
}

export default {
  homes: {
    w155194974(k) {
      k.at(storeOrigin[0], 0.051, storeOrigin[1], storeYaw, () => curvedStore(k))
    },
    w155194977(k) {
      // The ground falls by about 0.4 m from the middle of the range to
      // the access court. The roof also steps at the change of width.
      k.at(rangeOrigin[0], -0.416, rangeOrigin[1], rangeYaw, () => rangeFront(k))
      k.at(rangeOrigin[0], -0.079, rangeOrigin[1], rangeYaw, () => endRange(k))
    },
  },
  *paint(k) {
    courtPaving(k)
    yield
    const [x, z] = range(garage[0], garage[2])
    rigid(k, k.ground(x, z), () => k.at(rangeOrigin[0], 0, rangeOrigin[1], rangeYaw, () => returnGarage(k)))
    railings(k)
    for (const u of [-11.456, -11.932]) shrub(k, ...range(u, 16.287), 0.882, '#607043')
  },
} satisfies Place
