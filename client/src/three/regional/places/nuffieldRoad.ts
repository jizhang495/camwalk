import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { foundationLevel } from '../../foundations'
import { course, flatRoof, wallRun } from '../bandedWall'
import { face, pierced, rect, reveal, type Hole } from '../hostelParts'
import type { Place } from '../placePainters'
import { along, glazed, pave, pitched, shrub } from '../placeParts'
import { column, noWaiting, paintYard, stand, stripe } from '../yardParts'
import {
  canopy,
  chains,
  drive,
  gateYaw,
  lamps,
  limit,
  lots,
  newton,
  parkingSign,
  piers,
  west,
  westYaw,
} from './plans/nuffieldRoad'

// Cambridge Nuffield, w672500309. Built in 2014–15 in front of the retained
// red brick wing. The entrance is on the west and the lower side looks down
// Newton Road. Roof levels are approximate last returns over terrain in TL4555.
// https://www.cambridge2000.com/cambridge2000/html/2015/P81719193.html
const buff = 'stock:#fff1d6:#edcd9c:0.72'
const red = 'brick:#ffbc97:#b7a789:0.7'
const roof = 'matte:#77797a',
  trim = 'metal:#81817b',
  zinc = 'ribbedMetal:#c5c9cb'
const frame = 'metal:#555753',
  glass = 'glass:#6f898e'
const sign = '#f7f5ea',
  green = '#207435'

// Tangent to the two principal walls. The dark capping makes one turn
// with no break in the brickwork between the two views of the corner.
const radius = 2.129,
  start = Math.atan2(-1.876, -1.003),
  end = Math.atan2(-0.098, 2.12)
const angle = (u: number) => start + u / radius
const curve = (a: number, r = radius): Vec2 => [387.076 + r * Math.sin(a), 1561.603 + r * Math.cos(a)]
const drum = Array.from({ length: 21 }, (_, i) => curve(start + ((end - start) * i) / 20))
function corner(k: Kit) {
  const run = wallRun(drum)
  course(k, run, [-0.33, 12.78], [-0.16, 0], buff)
  course(k, run, [12.78, 12.871], [-0.237, 0.049], trim)
  // Each letter is normal to the brick face, following the curved wall.
  // https://www.geograph.org.uk/photo/7856848
  for (const [label, y] of [
    ['Nuffield', 11.366],
    ['Health', 10.712],
  ] as const) {
    let at = 1.174
    for (const ch of label) {
      const wide = 'il'.includes(ch) ? 0.134 : 'ft'.includes(ch) ? 0.243 : 'NH'.includes(ch) ? 0.405 : 0.337
      const a = angle(at + wide / 2),
        [x, z] = curve(a, radius + 0.062)
      k.sign(x, y, z, wide, 0.603, ch, 'transparent', sign, a, {
        border: false,
        font: 'Arial',
        weight: 700,
        height: 0.861,
        raised: true,
      })
      at += wide + 0.013
    }
  }
  const a = angle(0.559),
    [x, z] = curve(a, radius + 0.034)
  k.at(x, 11.048, z, a, () => {
    for (const s of [-1, 1]) {
      k.box(s * 0.266, 0.274, 0, 0.388, 0.403, 0.084, sign)
      k.box(s * 0.266, -0.168, 0, 0.388, 0.21, 0.085, sign)
      k.tri([s * 0.074, -0.52, 0.039], [s * 0.464, -0.265, 0.039], [s * 0.074, -0.265, 0.039], sign)
    }
  })
}

function lights(k: Kit, bounds: Hole, holes: Hole[], material = buff) {
  pierced(k, bounds, holes, material)
  for (const o of holes) {
    const [l, r, b, t] = o,
      x = (l + r) / 2,
      y = (b + t) / 2
    reveal(k, o, 0.183, material)
    rect(k, l, r, b, t, -0.181, frame)
    rect(k, l + 0.079, r - 0.079, b + 0.079, t - 0.079, -0.166, glass)
    k.box(x, b - 0.029, -0.06, r - l + 0.074, 0.066, 0.296, trim)
    if (r - l >= 1.34) k.box(x + (r - l) * 0.212, y, -0.123, 0.077, t - b, 0.084, frame)
  }
}

// The west wall has deep, narrow openings between two continuous shelves.
// A glass tower separates the two-storey return from the taller bays.
// https://www.geograph.org.uk/photo/6427618
function entrance(k: Kit, w: number) {
  const low: Hole[] = []
  for (const x of [1.81, 5.25, 8.68])
    for (const y of [1.073, 5.124]) low.push([x - 0.719, x + 0.719, y, y + 2.037])
  lights(k, [0, 10.32, -0.39, 8.26], low)
  k.box(5.16, 8.298, 0, 10.33, 0.094, 0.198, trim)
  k.box(12.49, 6.547, 0.031, 4.36, 13.639, 0.62, zinc)
  for (const y of [0.495, 4.622, 8.741]) {
    k.at(12.24, 0, 0.358, 0, () =>
      glazed(k, 0, y, 3.243, 4.106, { frame, glass: 'glass:#7f9aab', lights: 3, transom: 0.57, sill: '' })
    )
  }
  k.box(12.49, 13.342, 0.01, 4.435, 0.177, 0.844, trim)
  const holes: Hole[] = [[14.91, 20.94, 0.115, 3.77]]
  for (const x of [22.972, 26.943, 30.91, 34.89]) {
    holes.push([x - 1.067, x + 1.067, 0.89, 3.462])
  }
  for (const x of [15.05, 19.01, 22.972, 26.943, 30.91, 34.89]) {
    const l = x < 16 ? 14.67 : x - 1.05
    for (const y of [4.869, 8.765]) holes.push([l, x + 1.047, y, y + 2.489])
  }
  pierced(k, [14.67, w, -0.39, 12.79], holes, buff)
  for (const [i, o] of holes.entries()) {
    const [l, r, b, t] = o,
      x = (l + r) / 2
    const setback = i ? 0.523 : 0.139
    reveal(k, o, setback, buff)
    k.at(x, 0, -setback, 0, () =>
      glazed(k, 0, b, r - l, t - b, {
        frame,
        glass: i ? 'glass:#60767c' : 'glass:#455b60',
        lights: i ? 2 : 6,
        transom: i ? 0.73 : 0.791,
        sill: '',
      })
    )
    if (i) {
      k.box(x, b - 0.049, -0.233, r - l + 0.073, 0.093, 0.556, trim)
    } else {
      for (const s of [-1, 1]) {
        k.box(x + 0.99 * s, 1.536, -0.042, 1.908, 0.16, 0.047, '#e5e8e0')
        k.box(x + 0.121 * s, 1.276, -0.021, 0.037, 0.775, 0.046, trim)
      }
    }
  }
  for (const y of [4.125, 8.081, 12.041]) k.box((w + 14.67) / 2, y, 0.04, w - 14.67, 0.127, 0.153, trim)
  for (const x of [17.03, 20.99, 24.96, 28.92, 32.89, 36.86]) {
    const foot = x < 21 ? 3.89 : 0
    k.box(x, (12.14 + foot) / 2, 0.134, 0.677, 12.14 - foot, 0.371, buff)
  }
  k.box((w + 14.67) / 2, 12.825, 0, w - 14.67, 0.092, 0.204, trim)
  // The canopy columns sit on the far side of the through footway.
  k.box(16.32, 3.81, 2.246, 9.96, 0.212, 4.73, 'metal:#b2bdbe')
  k.box(16.32, 3.898, 2.246, 9.994, 0.086, 4.776, frame)
  for (const x of canopy) k.cyl(x, 1.769, 4.06, 0.076, 0.076, 3.957, trim, 10)
  k.sign(16.32, 3.811, 4.621, 2.56, 0.196, 'Main Entrance', '#e7e9e3', green, 0, { border: false })
}

// Deep aluminium oriel and irregular slit windows facing Newton Road.
// The two independent December views locate the roof step one bay beyond it.
// https://www.geograph.org.uk/photo/7950096
// https://www.geograph.org.uk/photo/7947788
const step = 21.09
function newtonWall(k: Kit, w: number) {
  const oriel: Hole = [12.611, 16.422, 8.238, 10.907]
  const upper: Hole[] = [[4.24, 5.36, 10.101, 10.571], [7.632, 8.814, 8.633, 10.804], oriel]
  const xs = [7.32, 12.41, 15.86, 19.31, 22.76, 26.21, 29.66]
  for (const x of xs) for (const b of [1.166, 5.082]) upper.push([x - 0.661, x + 0.661, b, b + 1.945])
  upper.push([2.98, 4.19, 4.971, 5.498])
  lights(
    k,
    [0, step, -0.39, 12.789],
    upper.filter(([l]) => l < step)
  )
  lights(
    k,
    [step, w, -0.39, 8.648],
    upper.filter(([l]) => l >= step)
  )
  k.box(step / 2, 12.83, 0, step, 0.084, 0.131, trim)
  k.box((step + w) / 2, 8.701, 0, w - step, 0.131, 0.196, trim)
  const [l, r, b, t] = oriel
  for (const x of [l, r]) k.box(x, (b + t) / 2, 0.226, 0.238, t - b + 0.311, 0.534, zinc)
  for (const y of [b, t]) k.box((l + r) / 2, y, 0.232, r - l + 0.228, 0.211, 0.576, zinc)
  k.box(14.54, 9.552, -0.04, 3.55, 2.372, 0.042, 'glass:#7598af')
  k.box(15.48, 9.552, 0.015, 0.091, 2.357, 0.11, frame)
}

// Main plant enclosures break the roofline behind the wards. The lower
// rear roofs and unphotographed openings follow the survey and plan.
// https://democracy.cambridge.gov.uk/documents/s16990/12-1496-FUL%20Drawings.pdf
function hospital(k: Kit, site: Feature) {
  const p = site.points,
    level = foundationLevel(site)
  const a = drum[0],
    b = drum[drum.length - 1]
  face(k, level, p[26], a, (w) => entrance(k, w))
  corner(k)
  face(k, level, b, p[2], (w) => newtonWall(k, w))
  const side = (a: Vec2, b: Vec2, base: number, top: number, material: string, windows = false) => {
    face(k, level, a, b, (w) => {
      rect(k, 0, w, base, top, 0, material)
      k.box(w / 2, top, -0.018, w + 0.019, 0.131, 0.181, trim)
      if (windows && w > 3.1) {
        const n = Math.max(1, Math.floor(w / 3.571))
        for (let j = 0; j < n; j++)
          for (const y of [1.22, 5.14, 9.16]) {
            if (y + 2.1 > top || y < base) continue
            const x = ((j + 0.5) * w) / n
            rect(k, x - 0.761, x + 0.761, y, y + 2.035, 0.016, frame)
            rect(k, x - 0.683, x + 0.683, y + 0.092, y + 1.959, 0.027, glass)
            rect(k, x - 0.808, x + 0.808, y - 0.079, y, 0.064, trim)
          }
      }
    })
  }
  // Storeys on the south and north returns. Close the two roof steps
  // independently to follow the courtyard.
  const low = [p[26], ...drum, ...p.slice(2, 8), ...p.slice(20, 26)]
  const end: Vec2 = [b[0] + step * 0.9989, b[1] + step * 0.0474]
  const upper = [
    west(10.32, 0),
    ...drum,
    end,
    [408.31, 1558.47] as Vec2,
    ...p.slice(4, 8),
    ...p.slice(20, 26),
    west(10.32, -17.17),
  ]
  flatRoof(k, low, 8.593, roof)
  flatRoof(k, upper, 12.766, roof)
  side(p[7], p[20], 7.117, 12.81, buff)
  for (const i of [2, 3, 4, 5, 6, 20, 21, 22, 23, 24, 25])
    side(p[i], p[i + 1], -0.39, i === 2 || i === 3 || i === 25 ? 8.648 : 12.81, buff, true)
  for (const i of [drum.length + 1, drum.length + 2, upper.length - 2, upper.length - 1])
    side(upper[i], upper[(i + 1) % upper.length], 8.59, 12.817, zinc)
  for (const [u, z, w, d, h] of [
    [15.22, -14.65, 7.88, 9.76, 15.54],
    [1.87, -37.88, 16.19, 29.94, 15.82],
    [-3.51, -58.86, 22.6, 8.66, 15.32],
  ]) {
    const [x, y] = west(u, z)
    k.at(x, 0, y, westYaw, () => {
      k.box(0, (h + 12.71) / 2, 0, w, h - 12.71, d, zinc)
      k.box(0, h, 0, w + 0.117, 0.113, d + 0.113, roof)
      for (const s of [-1, 1])
        k.box(s * (w / 2 + 0.017), 13.645, 0, 0.071, 0.517, d - 2.26, 'ribbedMetal:#6f777a')
    })
  }
  // The retained east wing has russet brick, lead-grey pitches and dark
  // glazed stair returns facing the former rear parking court.
  // https://www.geograph.org.uk/photo/6651204
  const old = p.slice(7, 21)
  flatRoof(k, old, 7.149, roof)
  for (let i = 7; i < 20; i++) {
    if (i === 9) continue
    side(p[i], p[i + 1], -0.385, 7.174, red, true)
  }
  face(k, level, p[9], p[10], (w) => {
    rect(k, 0, w, -0.358, 7.191, 0, red)
    for (const x of [w * 0.26, w * 0.74]) {
      rect(k, x - 1.054, x + 1.054, 0.69, 7.18, 0.019, frame)
      for (const y of [1.11, 4.345])
        k.at(0, 0, 0.045, 0, () =>
          glazed(k, x, y, 1.908, 2.61, { frame, glass, lights: 2, transom: 0.632, sill: '' })
        )
    }
  })
  const ridge = (a: Vec2, b: Vec2, d: number, peak: number) => {
    const x = (a[0] + b[0]) / 2,
      z = (a[1] + b[1]) / 2
    k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), () =>
      pitched(k, {
        w: Math.hypot(b[0] - a[0], b[1] - a[1]) / 2,
        d,
        eaves: 7.184,
        ridge: peak,
        finish: 'slate:#77787d',
        wall: red,
        trim: '#444947',
        over: 0.135,
        verge: 0.17,
      })
    )
  }
  ridge([475.55, 1585.15], [476.21, 1570.41], 4.858, 9.879)
  ridge([475.8, 1571.31], [466.18, 1553.74], 4.776, 9.97)
  ridge([470.01, 1564.81], [494.03, 1555.46], 4.111, 9.956)
  ridge([493.19, 1557.39], [493.84, 1533.78], 4.013, 10.115)
}

// Small entrance features grouped on the two brick piers of w4040834.
// The hospital entrance is glazed and closed. The one-way drive and the
// two intersecting paths through the forecourt remain passable.
function signs(k: Kit) {
  for (const [i, p] of piers.entries()) {
    stand(k, p, gateYaw, () => {
      k.box(0, 1.129, 0, 0.769, 2.504, 0.624, buff)
      k.box(0, 2.408, 0, 0.918, 0.078, 0.757, 'stone:#dfd0b9')
      k.box(0, 0.18, 0, 0.813, 0.478, 0.68, buff)
      k.box(0, 1.512, 0.371, 0.476, 1.18, 0.127, sign)
      for (const [t, y] of [
        ['Nuffield', 1.814],
        ['Health', 1.703],
        [i ? 'Hospital' : 'Way In', 1.438],
      ] as const)
        k.sign(0, y, 0.44, 0.386, 0.112, t, 'transparent', green, 0, { border: false })
      if (!i) {
        k.box(0, 1.29, 0.449, 0.164, 0.019, 0.015, green)
        for (const s of [-1, 1])
          k.box(0.049, 1.29 + s * 0.025, 0.449, 0.089, 0.023, 0.015, green, 0, 0, -s * 0.648)
      }
    })
  }
  stand(k, parkingSign, gateYaw, () => {
    k.cyl(0, 0.866, 0, 0.033, 0.041, 2.214, 'enamel:#283b7f', 8)
    k.box(0, 1.973, 0, 0.708, 1.061, 0.035, sign)
    k.sign(0, 2.374, 0.021, 0.141, 0.156, 'P', '#264784', sign, 0, { border: false })
    for (const [t, y] of [
      ['Nuffield Health', 2.191],
      ['Patients and', 2.038],
      ['Visitors Only', 1.889],
      ['Camera Controlled', 1.675],
    ] as const)
      k.sign(0, y, 0.022, 0.624, 0.122, t, 'transparent', '#24252a', 0, { border: false })
  })
  stand(k, limit, gateYaw, () => {
    k.cyl(0, 0.763, 0, 0.025, 0.032, 1.824, trim, 8)
    k.cyl(0, 1.626, 0, 0.274, 0.274, 0.059, 'enamel:#9f1e23', 18, Math.PI / 2)
    k.cyl(0, 1.626, 0.033, 0.224, 0.224, 0.024, sign, 18, Math.PI / 2)
    k.sign(0, 1.627, 0.052, 0.311, 0.227, '10', 'transparent', '#202127', 0, { border: false })
  })
  for (const [i, p] of lamps.entries())
    stand(k, p, i % 2 ? westYaw : westYaw + Math.PI, () => column(k, 4.52, trim))
}

function parking(k: Kit) {
  const w = west,
    asphalt = 'asphalt:#979591'
  for (const [x, z, n] of [
    [-14, 3, 48.13],
    [-14, 14.26, 54.6],
  ]) {
    pave(k, [w(x, z), w(x + n, z), w(x + n, z + 6.76), w(x, z + 6.76)], -0.019, asphalt)
  }
  pave(
    k,
    [w(34.3, 7.91), w(41.8, 7.89), w(47.93, 12.08), w(48.86, 16.49), w(40.83, 15.24), w(34.3, 14.1)],
    -0.017,
    asphalt
  )
  pave(k, [w(11.37, 0.18), w(20.83, 0.18), w(20.83, 9.54), w(11.37, 9.54)], -0.016, 'flags:#cabfb2')
  for (const { u, v, n } of lots) {
    const base = v - 2.539,
      end = u + n * 2.546
    for (let i = 0; i <= n; i++) {
      const s = u + i * 2.546
      stripe(k, [w(s, base), w(s, base + 5.078)], [0, 5.057], 0, { wide: 0.075, y: 0.007 })
    }
    const edge = v > 11 ? base + 5.078 : base
    stripe(k, [w(u, edge), w(end, edge)], [0, end - u], 0, { wide: 0.082, y: 0.008 })
  }
  const back = (x: number) => 1570.62 + 0.074 * (x - 385.42)
  pave(
    k,
    [
      [385.42, 1570.62],
      [415.98, back(415.98)],
      [415.46, back(415.98) + 5.69],
      [385.37, 1576.51],
    ],
    -0.014,
    asphalt
  )
  for (let j = 0; j <= 12; j++) {
    const x = 385.42 + j * 2.548,
      z = back(x)
    stripe(
      k,
      [
        [x, z],
        [x - 0.297, z + 5.278],
      ],
      [0, 5.265],
      0,
      { wide: 0.079, y: 0.006 }
    )
  }
  // Two observed cones mark the edge of the planted island.
  for (const [x, z] of [w(41.28, 0.84), [383.36, 1565.81]]) {
    stand(k, [x, z], 0, () => {
      k.box(0, 0.052, 0, 0.407, 0.097, 0.414, '#59544b')
      k.cyl(0, 0.448, 0, 0.044, 0.174, 0.744, '#d97e2d', 8)
      k.cyl(0, 0.412, 0, 0.098, 0.131, 0.175, sign, 8)
    })
  }
  for (let j = 0; j < 22; j++) {
    const a = 0.22 + (2.31 * j) / 21,
      r = 2.92 + 0.139 * Math.sin(11 * j)
    shrub(
      k,
      387.06 + r * Math.sin(-a),
      1561.61 + r * Math.cos(a),
      0.74 + 0.182 * Math.cos(j * 3.82),
      j % 2 ? '#496738' : '#627848'
    )
  }
}

function verge(k: Kit) {
  for (let i = 0; i < 44; i++) {
    const x = 357.42 + i * 1.372
    const back = x < 374.2 ? 1592.5 + (x - 374.2) * 0.215 : 1592.5 + (x - 374.2) * 0.0736
    const z = back - 6.19 - 0.682 * Math.sin(i * 2.23)
    shrub(k, x, z, 1.368 + 0.515 * Math.cos(1.46 * i), i % 2 ? '#496437' : '#354d30')
  }
  shrub(k, 425.84, 1588.1, 2.13, '#4e7435')
  shrub(k, 427.64, 1589.16, 2.28, '#446731')
  for (const line of chains)
    along(k, line, 2.54, (length, _, last) => {
      const x = length / 2
      for (const u of last ? [-x, x] : [-x]) {
        k.cyl(u, 0.236, 0, 0.034, 0.036, 0.811, 'enamel:#272930', 7)
        k.ball(u, 0.655, 0, 0.045, 0.038, 0.045, '#353331')
      }
      for (let j = -3; j < 3; j++)
        k.rod(
          (x * j) / 3,
          0.421 + 0.022 * j * j,
          0,
          (x * (j + 1)) / 3,
          0.421 + 0.022 * (j + 1) ** 2,
          0,
          0.0085,
          'metal:#cbba82',
          5
        )
    })
  noWaiting(k, newton, [16.2, 130.8], -2.95)
}

export default {
  homes: { w672500309: hospital },
  *paint(k) {
    signs(k)
    yield
    parking(k)
    yield
    verge(k)
    yield
    yield* paintYard(k, drive)
  },
} satisfies Place
