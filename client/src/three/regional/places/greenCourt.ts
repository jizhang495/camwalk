import { terrain, type Kit } from '../../kit'
import { panel } from '../../wallPanel'
import { brickHead, rooflight } from '../defrevilleParts'
import { coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { gardenWall, glazed, pave, pitched, shrub } from '../placeParts'
import { frameAt } from '../solidSpans'
import { courts, front, highStreet, lamps, planting } from './plans/greenCourt'

// PiP Architecture, as built. The EA surface predates these five homes.
// The planning elevations supply the roof sections. Finished photographs
// show dark dormers, green glazed tiles and fewer side windows.
// https://www.piparchitecture.co.uk/pip-portfolio/29-high-street-
// https://democracy.cambridge.gov.uk/documents/s57035/Committee%20Plans%2006.10.2021.pdf#page=42
const stock = 'stock:#d2bc99'
const dress = coat('gault:#d9c5a4')
const cream = 'portland:#dfd6bf'
const lead = 'metal:#373f4b'
const grey = 'enamel:#40454b'
const pale = 'enamel:#dcdcd0'
const iron = 'metal:#222831'
const glass = 'glass:#647476'
const clay = 'plainClay:#926b54'
const zinc = 'metal:#434957'
const charred = 'weatheredOak:#40393a'

// The tiles at the entrance repeat in a narrow upright bond. Draw the
// grout as flat strips, leaving one enamel surface between the joints.
function tiles(k: Kit, left: number, right: number, height: number) {
  const w = right - left
  const count = Math.round(w / 0.081)
  k.box((left + right) / 2, height / 2, 0.019, w, height, 0.048, 'enamel:#487640')
  for (let i = 1; i < count; i++) panel(k, left + (w * i) / count, height / 2, 0.046, 0.007, height, '#2e4b31')
  for (let i = 1; i < 10; i++) panel(k, (left + right) / 2, (height * i) / 10, 0.047, w, 0.008, '#354a33')
}

function door(k: Kit, x: number, finish: string) {
  k.box(x, 1.158, 0.027, 1.008, 2.315, 0.064, finish)
  k.box(x, 0.056, 0.094, 1.077, 0.102, 0.208, grey)
  k.box(x + 0.114, 1.66, 0.067, 0.114, 0.784, 0.026, 'glass:#424c4e')
  k.box(x, 0.839, 0.079, 0.294, 0.044, 0.059, 'metal:#c4c1b7')
  k.box(x - 0.405, 1.17, 0.109, 0.023, 0.279, 0.049, iron)
}

// The deep dark boxes at the garden houses project below the eaves.
// Those over the street are set back on the plain clay slope.
function dormer(k: Kit, x: number, width?: number) {
  const street = width === undefined
  const w = width ?? 1.82
  const [foot, head, z, d] = street ? [5.796, 7.982, -0.55, 2.35] : [2.573, 5.376, 0.411, 3.62]
  const mid = (foot + head) / 2
  k.box(x, mid, z - d / 2, w, head - foot, d, lead)
  k.box(x, head + 0.014, z - d / 2, w + 0.057, 0.067, d + 0.129, iron)
  for (const side of [-1, 1]) k.box(x + side * (w / 2 - 0.037), mid, z + 0.068, 0.08, head - foot, 0.154, iron)
  k.at(x, 0, z + 0.003, 0, () =>
    glazed(k, 0, foot + 0.306, w - 0.6, head - foot - 0.74, {
      lights: 1,
      glass,
      frame: iron,
      transom: street ? undefined : 0.333,
      sill: '',
    })
  )
}

function drain(k: Kit, x: number, top: number) {
  k.cyl(x, top / 2, 0.059, 0.052, 0.052, top, iron, 7)
  for (const y of [0.487, top - 0.22]) k.cyl(x, y, 0.059, 0.067, 0.067, 0.061, iron, 7)
}

// Nos. 29a and 29b. Each painter owns its end of the common ridge, hood,
// tiled panel and returning double-height gable.
const width = 5.61
function streetHome(k: Kit, east: boolean) {
  const left = east ? 5.75 : 0.14
  const x = east ? 3.87 : 1.74
  const doorAt = east ? 1.31 : width - 1.31
  const eaves = 5.3
  const depth = 6.81
  const [X, Z] = front(left, -1.94)
  k.at(X, 0, Z, highStreet.yaw, () => {
    // The window reveals and angled shadows sit in the front wall.
    const holes: Hole[] = [
      { kind: 'window', x, w: 1.59, low: 0.783, top: 2.449, deep: 0.168, lights: 1 },
      { kind: 'window', x, w: 1.514, low: 3.222, top: 4.908, deep: 0.167, lights: 1 },
      { kind: 'window', x: doorAt, w: 1.056, low: 3.222, top: 4.908, deep: 0.167, lights: 1 },
    ]
    paintWall(k, {
      w: width,
      base: -0.71,
      tops: [
        [0, eaves],
        [width, eaves],
      ],
      holes,
      paint: () => dress,
    })
    for (const h of holes) {
      const upper = h.low > 3
      k.at(h.x, 0, -h.deep, 0, () => {
        glazed(k, 0, h.low, h.w, h.top - h.low, {
          lights: 1,
          glass: upper ? glass : 'glass:#bac3b8',
          frame: grey,
          transom: upper ? 0.32 : undefined,
          sill: '',
        })
        if (!upper)
          for (let i = 0; i < 8; i++) panel(k, 0, 0.934 + i * 0.19, 0.089, h.w - 0.13, 0.031, '#9aa8a0')
      })
      k.box(h.x, h.low - 0.035, -0.069, h.w + 0.08, 0.064, 0.295, grey)
      brickHead(k, h.x, h.top, h.w, dress)
    }
    k.box(width / 2, 2.305, -depth / 2 - 0.109, width, 6.013, depth - 0.218, stock)
    k.box(east ? width - 0.073 : 0.073, 2.305, -0.105, 0.145, 6.008, 0.218, stock)
    k.at(width / 2, 0, -depth / 2, 0, () =>
      pitched(k, {
        w: width / 2,
        d: depth / 2,
        eaves,
        ridge: 8.7,
        wall: stock,
        finish: clay,
        trim: iron,
        over: 0.075,
        verge: 0.005,
      })
    )
    dormer(k, width / 2)
    drain(k, east ? width - 0.17 : 0.17, eaves)
    door(k, doorAt, pale)
    tiles(k, east ? 0 : doorAt + 0.506, east ? doorAt - 0.506 : width, 2.36)
    k.box(east ? 1.052 : width - 1.052, 2.417, 0.437, 2.104, 0.191, 0.902, cream)
    k.box(east ? 1.052 : width - 1.052, 2.536, 0.437, 2.104, 0.048, 0.915, lead)
    k.box(east ? doorAt + 0.689 : doorAt - 0.689, 1.093, 0.039, 0.153, 0.132, 0.074, lead)
    if (east)
      k.at(width, 0, -depth / 2, Math.PI / 2, () => {
        for (const u of [-1.069, 0, 1.069]) panel(k, u, 6.963, 0.019, 0.106, 0.058, iron)
        for (const u of [-1.22, 0.86]) k.box(u, 2.614, 0.067, 0.122, 0.118, 0.137, lead)
      })

    // Recessed at both ends. The returns carry a glazed rear gable.
    const w = 4.65,
      d = 7.89
    const middle = east ? w / 2 : width - w / 2
    k.box(middle, 2.306, -depth - d / 2, w, 6.004, d, stock)
    k.at(middle, 0, -depth - d / 2, Math.PI / 2, () =>
      pitched(k, {
        w: d / 2,
        d: w / 2,
        eaves,
        ridge: 7.588,
        wall: stock,
        finish: clay,
        trim: iron,
        over: 0.089,
        verge: 0.067,
      })
    )
    k.at(middle, 0, -depth - d, Math.PI, () => {
      glazed(k, 0, 0.131, 3.56, 2.125, { lights: 3, frame: grey })
      glazed(k, 0, 3.169, 3.52, 2.114, { lights: 3, frame: grey })
    })
    k.at(east ? w : width - w, 0, -depth - d / 2, east ? Math.PI / 2 : -Math.PI / 2, () => {
      glazed(k, -0.067, 0.833, 1.32, 1.559, { lights: 1, frame: grey })
      for (const side of [-1, 1]) {
        glazed(k, side * 2.296, 3.189, 1.07, 1.651, { lights: 1, frame: grey, transom: 0.32 })
        rooflight(k, side * 1.92, 6.394, 1.13, 0, 0.772, 0.827, 1.022)
      }
    })
  })
}

// Three different plans face the mapped concrete path. The first has
// a projecting oriel over the lawn at the drive. The middle dwelling has
// the longer roof with three lights beside the two box dormers.
function gardenHome(k: Kit, i: number) {
  const {
    corner: [x, z],
    yaw,
    w,
    d: depth,
  } = courts[i]
  const first = i === 0,
    long = i === 1
  // The first and last roofs break into a low, flat garden return.
  const d = long ? depth : depth * 0.843
  const a = w * (long ? 0.157 : 0.216),
    b = w * (long ? 0.579 : 0.775)
  const doorAt = w * (long ? 0.34 : 0.69)
  const [tileLeft, tileRight] = long ? [w * 0.179, w * 0.512] : [w * 0.402, w * 0.865]
  k.at(x, 0, z, yaw, () => {
    k.box(w / 2, 1.716, -d / 2, w, 4.808, d, charred)
    if (!long) {
      k.box(w / 2, 1.229, -(depth + d) / 2, w, 3.691, depth - d, charred)
      k.box(w / 2, 3.069, -(depth + d) / 2, w + 0.085, 0.091, depth - d + 0.14, lead)
    }
    k.at(w / 2, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: 4.11,
        ridge: 6.32,
        wall: charred,
        finish: zinc,
        trim: iron,
        over: 0.055,
        verge: 0.067,
      })
    )
    // Dark upright boards and standing seams on the roof over them.
    const pitches = Math.round(w / 0.593)
    const half = d / 2,
      pitch = Math.atan2(2.21, half)
    for (let j = 1; j < pitches; j++) {
      const u = (j * w) / pitches
      for (const s of [-1, 1])
        k.box(u, 5.236, -half + s * half * 0.5, 0.027, 0.038, Math.hypot(half, 2.21), lead, s * pitch)
    }
    for (let u = 0.149; u < w; u += 0.149) panel(k, u, 2.026, 0.003, 0.009, 4.058, '#2c2829')
    for (const u of [a, b]) dormer(k, u, w * (long ? 0.174 : 0.216))
    drain(k, tileLeft - 0.11, 4.09)
    if (long) {
      for (const u of [5.85, 11.52, 13.55]) rooflight(k, u, 5.192, 2.49, 0, pitch, 0.75, 1.26)
      glazed(k, a, 0.163, 0.97, 2.119, { frame: iron, lights: 1, glass })
      glazed(k, b, 0.17, 1.713, 2.111, { frame: iron, lights: 2, glass, transom: 0.496 })
    } else {
      glazed(k, a, 1.127, 1.73, 1.162, { frame: iron, lights: 1, glass })
      if (first) {
        glazed(k, w - 0.665, 0.689, 0.622, 1.571, { frame: iron, lights: 1, glass })
        k.at(0, 0, -1.919, -Math.PI / 2, () => {
          k.box(0, 1.329, 0.22, 1.945, 2.027, 0.468, lead)
          k.at(0, 0, 0.452, 0, () => glazed(k, 0, 0.571, 1.576, 1.581, { frame: iron, lights: 1, glass }))
        })
      }
    }
    tiles(k, tileLeft, tileRight, 2.493)
    k.at(doorAt, 0, 0.054, 0, () => {
      door(k, 0, grey)
      glazed(k, -0.822, 0.11, 0.61, 2.186, { frame: iron, lights: 1, glass: 'glass:#475255', sill: '' })
      k.box(-0.319, 2.399, 0.439, 2.044, 0.129, 0.98, lead)
      k.box(0.761, 1.213, 0.038, 0.104, 0.156, 0.063, iron)
      k.box(-1.571, 1.921, 0.06, 0.171, 0.126, 0.167, lead)
    })
    // The garden glazing and roof lights are taken from the sections
    // where these sides cannot be seen from the entrance.
    k.at(w / 2, 0, -depth, Math.PI, () => {
      for (const side of [-1, 1]) {
        glazed(k, side * w * 0.227, 0.132, w * 0.307, 2.172, { frame: grey, lights: 3, glass })
        rooflight(k, side * w * 0.177, 5.146, depth - d + d * 0.232, 0, Math.atan2(2.21, d / 2), 0.829, 1.127)
      }
    })
  })
}

function court(k: Kit, i: number) {
  const { corner, yaw, w } = courts[i]
  const at = frameAt(corner, yaw)
  // Short paved spurs stop at the edge of the mapped path.
  const u = w * (i === 1 ? 0.34 : 0.69) - 0.29
  const deep = [1.53, 2.96, 2.41][i]
  pave(k, [at(u - 0.86, 0), at(u + 0.86, 0), at(u + 0.86, deep), at(u - 0.86, deep)], -0.014, 'stone:#b9b5a8')
  for (const [a, b] of [
    [0.28, u - 1.13],
    [u + 1.13, w - 0.26],
  ]) {
    const n = Math.ceil((b - a) / 0.55)
    for (let j = 0; j < n; j++)
      shrub(k, ...at(a + ((j + 0.5) * (b - a)) / n, 0.315), 0.294 + (j % 4) * 0.028, '#415b30')
  }
}

export default {
  homes: {
    w1379373245: (k) => streetHome(k, false),
    w1379373244: (k) => streetHome(k, true),
    w1379373246: (k) => gardenHome(k, 0),
    w1379373247: (k) => gardenHome(k, 1),
    w1379373248: (k) => gardenHome(k, 2),
  },
  *paint(k) {
    // The paved courts and low brick returns all lie inside the two
    // existing front plots. Keep the service road and dropped kerb open.
    pave(
      k,
      [front(0.01, -1.99), front(11.39, -1.99), front(8.91, -0.034), front(0.01, -0.034)],
      -0.016,
      'aggregate:#938b7f'
    )
    for (const line of [
      [front(0.139, -1.91), front(0.139, -0.142), front(3.39, -0.142)],
      [front(5.747, -1.921), front(5.747, -0.142)],
      [front(8.075, -0.142), front(9.34, -0.142), front(11.497, -1.89)],
    ])
      gardenWall(k, line, 0.455, stock, cream, 0.267)
    for (const x of [9.85, 10.27, 10.689, 11.073]) shrub(k, ...front(x, -0.309), 0.309, '#647739')
    gardenWall(k, [front(11.68, -8.911), front(11.68, -16.5), front(10.57, -16.5)], 1.584, stock, cream, 0.271)
    yield
    for (let j = 0; j < courts.length; j++) {
      court(k, j)
      yield
    }
    terrain(k, () => {
      for (const [x, z] of lamps) {
        k.at(x, 0, z, courts[0].yaw, () => {
          k.cyl(0, 0.289, 0, 0.075, 0.08, 0.794, iron, 7)
          k.box(0, 0.643, 0.042, 0.111, 0.105, 0.113, '#c0bb9f')
          k.box(0, 0.715, 0.008, 0.144, 0.103, 0.163, iron, -0.37)
        })
      }
      for (const [x, z] of planting) {
        k.at(x, 0, z, courts[0].yaw, () => {
          const stake = 'weatheredOak:#bc945e'
          for (const s of [-1, 1]) k.cyl(s * 0.299, 0.539, 0, 0.038, 0.04, 1.36, stake, 6)
          k.box(0, 1.17, 0.043, 0.676, 0.099, 0.064, stake)
        })
      }
    })
  },
} satisfies Place
