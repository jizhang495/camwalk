import { clearPane } from '../../blocks/norfolkJoinery'
import { counter } from '../../blocks/displayJoinery'
import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import { mark } from '../laidPavement'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, lampColumn, pave, shrub, type P3 } from '../placeParts'
import { thicket } from '../ruralParts'
import {
  bushes,
  cars,
  columns,
  den,
  estateYaw,
  fence,
  gym,
  offices,
  post,
  rail,
  turn,
  vw,
} from './plans/miltonDencora'

const silver = 'metal:#a4a9ac'
const dark = 'metal:#393d43'
const white = 'metal:#e6e7e6'
const navy = '#242e50'
const gold = '#d4ae58'
const brick = coat('brick:#8b5b43')
const small = { font: 'Arial,sans-serif', height: 0.89 }

// The blue ridge is continuous behind the signs on Milton Road. The EA
// TL4560 survey puts the ridge 6 m above the yard and the eaves at 3.4 m.
// https://www.geograph.org.uk/photo/7818168 (Hugh Venables, June 2024)
function dencoraRoof(k: Kit) {
  for (const s of [-1, 1]) {
    const steps = s < 0 ? 564 : 146
    const edge = (i: number): P3 => [-0.111 + (55.102 * i) / steps, 3.291 + (i % 2) * 0.017, 5.92 + s * 6.194]
    const top = (i: number): P3 => [-0.111 + (55.102 * i) / steps, 6.114 + (i % 2) * 0.017, 5.92]
    for (let i = 0; i < steps; i++) {
      const a = s < 0 ? i : i + 1,
        b = s < 0 ? i + 1 : i
      const tint = i % 2 ? 'matte:#6c929b' : 'matte:#64878e'
      k.tri(edge(a), top(a), top(b), tint)
      k.tri(edge(a), top(b), edge(b), tint)
    }
    k.box(27.44, 3.273, 5.92 + s * 6.163, 55.13, 0.124, 0.142, dark)
  }
  k.box(27.44, 6.11, 5.92, 55.14, 0.095, 0.268, silver)
  k.cyl(21.24, 6.18, 5.61, 0.104, 0.104, 0.727, silver)
  k.cyl(21.24, 6.58, 5.61, 0.18, 0.18, 0.094, dark)
}

function harper(k: Kit, w: number) {
  k.box(0, 0, 0, w, 0.516, 0.091, navy)
  k.box(0, -0.212, 0.052, w, 0.031, 0.024, gold)
  k.sign(-0.136, 0.064, 0.059, w * 0.816, 0.278, 'Trinity Harper', 'transparent', '#edece5', 0, {
    height: 0.955,
    weight: 500,
  })
  k.sign(-w * 0.235, -0.116, 0.061, w * 0.386, 0.097, 'Cleaning Ltd', 'transparent', '#eee8dc', 0, {
    height: 0.922,
  })
}

function officeWindows(k: Kit) {
  // Looking in from Milton Road, local X increases to the right.
  const holes: Hole[] = []
  for (let i = 0; i < 23; i++) {
    const centre = 3.19 + i * 2.225
    const door = i === 10
    holes.push({
      kind: door ? 'door' : 'window',
      x: centre,
      w: door ? 1.534 : 1.424,
      low: door ? -0.016 : 0.811,
      top: 2.61,
      deep: 0.155,
      lights: door ? 2 : 1,
    })
  }
  holes.push({ kind: 'door', x: 53.55, w: 0.926, low: -0.027, top: 2.412, deep: 0.144, lights: 1 })
  paintWall(k, {
    w: 54.9,
    base: -0.36,
    holes,
    tops: [
      [0, 3.43],
      [54.9, 3.43],
    ],
    paint: () => brick,
  })
  for (const [i, { x, w, low, top, kind }] of holes.entries()) {
    const h = top - low,
      y = (low + top) / 2
    const tint = i < 5 ? 'glass:#838b94' : i > 19 ? 'glass:#5e6e6b' : 'glass:#364c76'
    panel(k, x, y, -0.152, w, h, tint)
    for (const s of [-1, 1]) {
      k.box(x + s * (w / 2 - 0.029), y, -0.076, 0.064, h, 0.126, silver)
      k.box(x, y + s * (h / 2 - 0.034), -0.077, w, 0.068, 0.129, silver)
    }
    if (kind === 'door') {
      k.box(x, 0.417, -0.103, w - 0.115, 0.784, 0.078, silver)
      k.box(x + 0.194, 0.969, -0.028, 0.036, 0.46, 0.073, white)
      if (i === 10) {
        k.box(x, 1.3, -0.068, 0.091, 2.619, 0.107, silver)
        k.at(x, 2.919, 0.084, 0, () => harper(k, 2.58))
      }
    } else {
      if (i < 6 || i === 7 || i === 12)
        for (let j = 1; j < 11; j++)
          k.box(x - w / 2 + (j * w) / 11, y, -0.139, 0.041, h - 0.114, 0.019, '#a5a7a1')
      k.box(x, 1.856, -0.086, w, 0.071, 0.117, white)
      k.box(x, low - 0.038, 0.022, w + 0.081, 0.074, 0.21, 'stone:#aaa99f')
    }
  }
  for (const x of [1.13, 10.978, 19.881, 28.78, 35.45, 44.355, 54.79]) {
    k.cyl(x, 1.548, 0.065, 0.052, 0.052, 3.612, dark, 7)
  }
}

function dencora(k: Kit) {
  const [x, z] = den(0, 0)
  k.at(x, 0, z, estateYaw, () => {
    dencoraRoof(k)
    k.at(54.9, 0, 0, Math.PI, () => officeWindows(k))
    for (const s of [-1, 1]) {
      k.at(s < 0 ? 0 : 54.9, 0, s < 0 ? 0 : 11.84, (s * Math.PI) / 2, () =>
        paintWall(k, {
          w: 11.84,
          base: -0.31,
          tops: [
            [0, 3.44],
            [5.92, 6.14],
            [11.84, 3.44],
          ],
          paint: () => brick,
        })
      )
    }
    k.at(0, 0, 11.84, 0, () => {
      paintWall(k, {
        w: 54.9,
        base: -0.31,
        tops: [
          [0, 3.42],
          [54.9, 3.42],
        ],
        paint: () => brick,
      })
      for (let i = 0; i < 17; i++) {
        const x = 6.17 + 2.871 * i
        k.box(x, 1.73, 0.033, 1.578, 1.676, 0.1, silver)
        panel(k, x, 1.73, 0.091, 1.424, 1.53, 'glass:#415464')
        k.box(x, 1.834, 0.097, 1.44, 0.059, 0.045, silver)
      }
      k.box(2.18, 1.602, 0.992, 4.51, 3.714, 2.046, 'metal:#5c7078')
      k.box(2.18, 3.486, 1.011, 4.705, 0.297, 2.156, 'metal:#758b90')
    })
  })
}

// Corrugated steel screen and the two white frames in front of the
// clear sales hall. The older 2014 and 2016 photos show the previous site.
// https://www.geograph.org.uk/photo/6293880 (Hugh Venables, July 2019)
// https://3dimensions.ltd.uk/vindis-volkswagen-cambridge
function siding(k: Kit, x: number, w: number, first = 0) {
  k.box(x, (first + 8.14) / 2, -0.144, w, 8.14 - first, 0.249, 'matte:#838f98')
  for (let j = 0; j < 39; j++) {
    const y = 8.064 - j * 0.207
    if (y < first) break
    k.box(x, y, 0.015, w, 0.151, 0.076, 'matte:#bdc2c5', 0.176)
  }
}
function curtain(k: Kit, x: number, w: number, bays: number) {
  panel(k, x, 3.283, -0.181, w, 6.91, clearPane)
  for (let i = 0; i <= bays; i++) k.box(x + (i / bays - 0.5) * w, 3.232, -0.128, 0.072, 6.972, 0.111, dark)
  for (const y of [0.041, 3.435, 6.572]) k.box(x, y, -0.13, w, 0.076, 0.118, dark)
}
function portal(k: Kit, x: number, w: number, left: number, right: number) {
  for (const [u, span] of [
    [x + left / 2, left],
    [x + w - right / 2, right],
  ])
    k.box(u, 1.541, 0.102, span, 3.516, 0.481, white)
  k.box(x + w / 2, 4.419, 0.102, w, 2.289, 0.481, white)
  for (let j = 1; j < 4; j++) k.box(x + (w * j) / 4, 4.419, 0.352, 0.014, 2.262, 0.019, silver)
}
function volkswagen(k: Kit) {
  const [x, z] = vw(0, 0)
  k.at(x, 0, z, turn, () => {
    // The two inset doors stand within the main glass curtain.
    k.box(16.23, -0.129, -0.105, 32.46, 0.34, 0.231, dark)
    siding(k, 0.701, 1.402)
    siding(k, 5.669, 1.352)
    siding(k, 31.55, 1.812)
    siding(k, 3.197, 3.59, 6.55)
    siding(k, 18.49, 24.31, 6.55)
    curtain(k, 3.193, 3.612, 2)
    curtain(k, 18.49, 24.31, 11)
    portal(k, 6.962, 7.19, 2.32, 0.806)
    portal(k, 18.91, 10.34, 0.779, 1.841)
    for (const [r, paint, depth] of [
      [0.653, navy, 0.38],
      [0.553, white, 0.422],
      [0.495, navy, 0.441],
    ] as const)
      k.cyl(8.081, 4.428, depth, r, r, 0.056, paint, 24, Math.PI / 2)
    k.sign(8.081, 4.421, 0.481, 0.878, 0.578, 'VW', 'transparent', '#f4f6f7', 0, small)
    k.sign(22.583, 4.472, 0.383, 5.832, 0.982, 'Vindis Cambridge', 'transparent', '#242c35', 0, small)
    for (const x of [9.367, 11.31, 13.24]) {
      k.box(x, 1.633, -0.066, 0.062, 3.288, 0.063, dark)
      if (x !== 11.31) k.box(x, 1.148, 0.035, 0.034, 0.805, 0.089, silver)
    }
    // The dealership's opposite photograph shows a glazed secondary
    // entrance beside the corner. Keep this leaf closed like the front.
    k.at(0, 0, -22.61, -Math.PI / 2, () => {
      siding(k, 8.16, 16.32)
      siding(k, 17.91, 3.18, 3.02)
      siding(k, 21.055, 3.11)
      panel(k, 17.91, 1.45, -0.103, 3.231, 3.253, clearPane)
      for (const x of [16.32, 17.91, 19.5]) {
        k.box(x, 1.457, -0.05, 0.096, 3.226, 0.112, dark)
        if (x !== 17.91) k.box(x, 1.041, 0.031, 0.034, 0.603, 0.083, silver)
      }
      k.box(17.91, 2.393, -0.05, 3.181, 0.106, 0.111, dark)
    })
    k.at(32.46, 0, 0, Math.PI / 2, () => {
      siding(k, 11.306, 22.612)
      for (const x of [14.93, 19.28]) {
        k.box(x, 4.752, 0.092, 3.734, 1.519, 0.122, silver)
        panel(k, x, 4.752, 0.166, 3.577, 1.371, 'glass:#465763')
        k.box(x, 4.75, 0.184, 0.071, 1.43, 0.048, dark)
      }
    })
    k.box(16.23, 3.89, -22.51, 32.463, 8.456, 0.208, 'metal:#7d8283')
    k.box(16.23, 7.949, -11.3, 32.44, 0.2, 22.625, 'metal:#858d90')
    k.box(16.23, 6.718, -5.706, 32.38, 0.124, 11.36, '#e7e1d6')
    k.box(16.24, -0.188, -5.7, 32.43, 0.203, 11.38, '#e8e6dd')
    k.box(16.23, 3.165, -11.344, 32.34, 7.199, 0.14, '#9e9d97')
    // Upper offices behind the cars have a pale balcony and a glass partition.
    k.box(16.23, 3.255, -10.06, 32.11, 0.258, 2.61, white)
    panel(k, 16.23, 5.012, -11.224, 31.79, 2.68, 'glass:#536a76')
    for (let i = 0; i <= 12; i++) {
      k.box(0.315 + i * 2.65, 5.013, -11.168, 0.073, 2.682, 0.106, silver)
      for (const z of [-2.27, -6.79]) k.box(0.315 + i * 2.65, 6.618, z, 0.2, 0.092, 0.19, 'light:#fcf2cb')
    }
    for (const x of [4.964, 17.66, 29.45]) k.box(x, 3.278, -3.18, 0.368, 6.971, 0.371, white)
    k.at(15.421, -0.075, -5.194, 0, () => counter(k, 3.62, '#e9e6e1', '#c2aa90'))
  })
}

// Two boards in the strip between the cycleway and the existing rail.
// RP Fitness is elsewhere on the estate. The nearer entrance belongs
// to Trinity Harper, the name seen on the central door in June 2024.
function dencoraVerge(k: Kit) {
  pave(
    k,
    [
      den(-7.1, -23.71),
      den(42.26, -23.62),
      den(48.18, -23.88),
      den(48.18, -20.547),
      den(42.26, -20.382),
      den(-7.1, -21.017),
    ],
    -0.025,
    'pavement:#acaba3'
  )

  along(k, rail, 2.42, (w, i, last) => {
    k.box(0, 0.024, 0, w, 0.164, 0.219, 'stone:#948975')
    for (const y of [0.418, 0.755, 1.102]) k.box(0, y, 0, w + 0.014, 0.072, 0.095, 'metal:#b1ac9f')
    k.box(-w / 2, 0.564, 0, 0.084, 1.154, 0.105, silver)
    if (last) k.box(w / 2, 0.564, 0, 0.084, 1.154, 0.105, silver)
    for (let j = 0; j < 13; j++) k.box(((j + 0.5) / 13 - 0.5) * w, 0.555, 0.013, 0.014, 0.97, 0.025, silver)
    if (i % 5 === 1) k.box(0, 0.744, -0.061, 0.133, 0.044, 0.041, '#e4deb9')
  })
  lampColumn(k, ...post, estateYaw, 5.62)
  terrain(k, () => {
    k.at(gym[0], 0, gym[1], estateYaw + Math.PI, () => {
      for (const x of [-0.64, 0.64]) k.box(x, 1.624, -0.083, 0.074, 3.483, 0.078, silver)
      k.box(0, 2.483, 0, 1.907, 1.823, 0.082, '#ac2433')
      k.box(0, 2.693, 0.061, 1.91, 0.233, 0.046, dark)
      k.sign(0, 3.045, 0.072, 1.79, 0.418, 'RP fitness', 'transparent', '#fcfaf2', 0, small)
      for (const [j, s] of ['OPEN 24/7', 'NO CONTRACT', 'JOIN TODAY'].entries())
        k.sign(0, 2.436 - 0.337 * j, 0.071, 1.727, 0.204, s, 'transparent', '#fcfaf2', 0, small)
    })
    k.at(offices[0], 0, offices[1], estateYaw + Math.PI, () => {
      k.box(0, 1.51, -0.051, 0.133, 3.286, 0.109, silver)
      k.box(0, 2.472, 0.05, 1.149, 1.493, 0.092, white)
      k.sign(0, 3.063, 0.104, 1.139, 0.295, 'DENCORA', '#286094', '#f0eee3', 0, { height: 0.77 })
      k.sign(0, 2.706, 0.106, 1.023, 0.24, 'To Let', 'transparent', '#272e3b', 0, small)
      k.sign(0, 2.429, 0.106, 0.994, 0.143, 'Office suites', 'transparent', '#323638', 0, small)
      k.box(0, 2.077, 0.121, 0.572, 0.061, 0.018, '#44628b')
    })
  })
  pave(
    k,
    [den(-2.76, 0.1), den(55.18, 0.12), den(54.224, -13.82), den(-2.58, -14.06)],
    -0.022,
    'asphalt:#a9a397'
  )
  for (let i = 0; i < 19; i++) mark(k, [den(1.624 + i * 2.59, -8.746), den(1.624 + i * 2.59, -13.249)], 0.07)
}

// The centre guides start beyond the merge, then the outer guides
// appear. Keep both the mapped running lanes and the adjacent path.
// https://www.geograph.org.uk/photo/6293880
function guideway(k: Kit) {
  const track = (z: number, r: number) => vw(49.91 + (z - 7.3) * (z < 7.3 ? 0.1027 : 0.16547) + r, z)
  for (const side of [-2.878, -0.145, 0.145, 2.878]) {
    const line = side < -2 ? [-3.817, -6.11, -31.47] : [side > 2 ? 13.27 : 15.37, 7.3, -6.11, -31.47]
    along(
      k,
      line.map((z) => track(z, side)),
      3.25,
      (w) => {
        k.box(0, 0.012, 0, w - 0.014, 0.181, 0.182, 'stone:#9a9689')
        k.box(0, 0.109, 0, w - 0.014, 0.017, 0.16, 'stone:#c7c2b5')
      }
    )
  }
  along(k, [track(14, -3.04), track(7.3, -3.04), track(-31.47, -3.04)], 2.24, (w) =>
    k.box(0, 0.009, 0, w - 0.012, 0.085, 0.107, 'stone:#aaa797')
  )
  mark(k, [track(30.32, 0), track(17.081, 0)], 0.107)
}

function forecourt(k: Kit) {
  pave(
    k,
    [
      vw(-1.58, 0.01),
      vw(32.37, 0.049),
      vw(32.348, -17.46),
      vw(42.52, -17.51),
      vw(42.48, 24.32),
      vw(41.68, 29.95),
      vw(-1.61, 29.23),
    ],
    -0.024,
    'asphalt:#8a8781'
  )
  for (let i = 0; i < 13; i++) {
    const x = 1.8 + 2.674 * i
    mark(k, [vw(x, 7.261), vw(x, 11.915)], 0.066)
    mark(k, [vw(x, 12.481), vw(x, 17.034)], 0.066)
  }
  for (let i = 0; i <= 8; i++) mark(k, [vw(37.126, 3.048 + i * 3.182), vw(41.892, 3.048 + i * 3.182)], 0.076)
  along(k, fence, 1.31, (w, _i, last) => {
    k.box(0, 0.525, 0, w + 0.034, 0.089, 0.12, dark)
    k.box(0, 0.353, 0, w + 0.014, 0.058, 0.089, dark)
    k.box(-w / 2, 0.189, 0, 0.083, 0.746, 0.092, dark)
    if (last) k.box(w / 2, 0.189, 0, 0.083, 0.746, 0.092, dark)
  })
  for (const p of columns) {
    lampColumn(k, ...p, turn, 7.29)
    terrain(k, () =>
      k.at(p[0], 0, p[1], turn + Math.PI, () => {
        k.box(0, 7.319, 0.312, 0.091, 0.082, 0.623, silver)
        k.box(0, 7.287, 0.681, 0.206, 0.093, 0.498, silver)
      })
    )
  }
  thicket(k, bushes, 1.7, 1.71, { rough: 0.34, sprays: 4 })
  for (let i = 0; i < 9; i++)
    shrub(
      k,
      ...vw(43.91 + (i % 2) * 0.535, 7.81 + i * 2.044),
      0.71 + (i % 4) * 0.129,
      i % 2 ? '#68733f' : '#8d7241'
    )
  for (let i = 0; i < 7; i++)
    shrub(k, ...vw(41.89, -4.14 * i), 1.64 + (i % 3) * 0.417, i % 2 ? '#586b3f' : '#647846')
}

export default {
  homes: { w1472134140: dencora, w860342655: volkswagen },
  *paint(k: Kit) {
    dencoraVerge(k)
    yield
    guideway(k)
    yield
    forecourt(k)
    yield
    for (const { at: centre, yaw, paint, body } of cars) {
      parkedCar(k, {
        centre,
        yaw: yaw + Math.PI / 2,
        paint,
        body,
        scale: 0.968,
        height: body === 'estate' ? 1.045 : 1,
      })
      yield
    }
    for (const [x, paint, heading] of [
      [8.98, 4, 0.981],
      [19.74, 6, 1.42],
      [24.45, 2, -0.587],
      [27.74, 1, -0.556],
    ]) {
      parkedCar(k, { centre: vw(x, -4.36), yaw: turn + heading, paint, scale: 0.95, height: 1 })
      yield
    }
  },
} satisfies Place
