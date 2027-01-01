import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { coat, face, panel as masonry } from './homeFinish'
import { glazed, sheet, walls, type P3 } from './placeParts'
import { apartments, corner, flatsYaw, graham, lane, passage, pier, topper } from './places/plans/marmaladeLane'

// The same house components recur in three different arrangements.
// See the residents' photographs and the interview with Mole Architects
// in the Common House record, w647065055.
const graphite = 'gault:#867d73:#544f4c:1',
  buff = 'gault:#d9c4b0:#ac9982:1',
  red = 'brick:#d1926c:#ad8572:1',
  white = 'painted:#f2f2ef'
const trim = 'enamel:#e2ddcf',
  sash = 'enamel:#29272a',
  lead = 'metal:#525962',
  slate = 'slate:#6d7b89',
  cedar = 'weatheredOak:#a36a43',
  wine = 'ribbedMetal:#6e3e40',
  steel = 'metal:#cac7be'
const orange = 'enamel:#ed6f21',
  ochre = 'enamel:#e59030',
  ruby = 'enamel:#842c2c'
const faces = [
  {
    ids: lane,
    bricks: [graphite, white, buff, graphite, buff, buff, graphite],
    doors: [ochre, ruby, orange, orange, ruby, orange, orange],
  },
  {
    ids: topper,
    bricks: [red, white, red, buff, graphite, red, graphite, buff, red, buff, buff, white],
    doors: [ruby, orange, ochre, orange, ruby, orange, ruby, ochre, ruby, orange, orange, orange],
  },
  {
    ids: graham,
    bricks: [white, buff, red, buff, white, graphite],
    doors: [ruby, orange, orange, ochre, ruby, orange],
  },
]

function light(k: Kit, x: number, y: number, w: number, h: number, frame = trim, bar = false) {
  const mid = y + h / 2
  for (const sign of [-1, 1]) {
    k.box(x + (sign * (w - 0.034)) / 2, mid, 0.062, 0.049, h, 0.139, frame)
    k.box(x, y + h * (sign > 0 ? 1 : 0), 0.064, w + 0.024, sign < 0 ? 0.092 : 0.053, 0.144, frame)
  }
  panel(k, x, mid, 0.009, w - 0.05, h - 0.044, sash)
  const seed = Math.round(x * 7 + y * 20)
  if (bar) {
    for (const s of [-1, 1]) windowGlass(k, x + s * w * 0.231, mid, 0.013, w * 0.423, h - 0.219, seed)
  } else if (y > 2.6 && h > 1.8) {
    windowGlass(k, x, y + h * 0.159, 0.013, w - 0.196, h * 0.24, seed, true)
    windowGlass(k, x, y + h * 0.623, 0.013, w - 0.196, h * 0.624, seed)
  } else windowGlass(k, x, mid, 0.013, w - 0.196, h - 0.216, seed)
}

// The jambs are timber lined, with a return to the main window frame.
// Keep the door and sidelight well back under the brick lintel.
function entrance(k: Kit, width: number, colour: string, round: boolean) {
  const d = 0.695,
    h = 2.642
  k.box(0, 1.234, -d, width, 2.838, 0.079, cedar)
  for (let x = -width / 2 + 0.17; x < width / 2; x += 0.143) panel(k, x, 1.313, 0.046 - d, 0.012, h, '#725038')
  for (const s of [-1, 1]) k.box((s * (width - 0.027)) / 2, h / 2, -d / 2, 0.047, h, d, cedar)
  k.box(0, h - 0.028, -d / 2, width, 0.056, d, cedar)
  k.box(0, -0.024, -d / 2, width, 0.212, d, 'flags:#c4bdae')
  const x = 0.657 - width / 2
  k.at(x, 0.076, 0.062 - d, 0, () => {
    k.box(0, 1.101, 0, 1.123, 2.212, 0.056, sash)
    k.box(0, 1.074, 0.041, 0.997, 2.142, 0.057, colour)
    if (round) {
      k.cyl(0, 1.634, 0.081, 0.204, 0.204, 0.048, sash, 18, Math.PI / 2)
      k.cyl(0, 1.634, 0.118, 0.167, 0.167, 0.034, 'glass:#26353c', 18, Math.PI / 2)
    }
    const side = round ? 0.426 : -0.426
    k.box(side, 1.027, 0.091, 0.032, 0.186, 0.042, steel)
    k.box(side * 0.874, 1.063, 0.121, 0.146, 0.032, 0.042, steel)
  })
  k.at(width * 0.255, 0, 0.044 - d, 0, () => {
    glazed(k, 0, 0.992, 0.563, 1.232, { lights: 1, frame: sash, sill: '' })
    k.box(0.376, 1.906, 0.119, 0.051, 0.14, 0.118, sash)
  })
  k.box(width / 2 - 0.049, 1.094, -0.268, 0.064, 0.383, 0.226, 'metal:#5c4c45')
  k.box(width / 2 - 0.045, 1.184, -0.152, 0.051, 0.081, 0.034, sash)
}

function frontage(k: Kit, w: number, h: number, bottom: number, brick: string, paint: string, round: boolean) {
  const width = Math.min(2.584, w * 0.417),
    right = w / 2 - 0.463,
    left = right - width
  const finish = coat(brick)
  masonry(k, -w / 2, left, bottom, 2.642, 0, finish)
  masonry(k, right, w / 2, bottom, 2.642, 0, finish)
  masonry(k, -w / 2, w / 2, 2.642, h, 0, finish)
  k.at((left + right) / 2, 0, 0, 0, () => entrance(k, width, paint, round))
  const offset = Math.min(1.638, w * 0.244)
  light(k, -offset, 0.947, 0.971, 1.657)
  for (const x of [-offset, offset]) light(k, x, 3.613, 0.969, 1.995)
}

function drain(k: Kit, x: number, h: number) {
  k.box(x, h - 0.231, 0.132, 0.263, 0.262, 0.247, trim)
  k.cyl(x, h / 2 - 0.086, 0.098, 0.039, 0.039, h - 0.098, steel, 7)
  for (let j = 0; j < 3; j++) k.box(x, 0.571 + j * 2.397, 0.076, 0.091, 0.049, 0.167, trim)
}

function gardenDoors(k: Kit, w: number) {
  const offset = Math.min(1.46, w * 0.242)
  for (const x of [-offset, offset]) {
    light(k, x, 3.513, 0.996, 2.036)
    glazed(k, x, 0.109, x < 0 ? 1.715 : 1.028, 2.25, { lights: x < 0 ? 2 : 1, frame: sash, sill: trim })
    k.box(x + 0.097, 1.043, 0.074, 0.036, 0.236, 0.053, steel)
  }
}

const peak = 9.946
function gable(k: Kit, w: number, h: number, brick: string) {
  const span = w * 0.442
  face(
    k,
    [
      [-span, h, 0],
      [span, h, 0],
      [0, peak, 0],
    ],
    coat(brick),
    [
      [-span, h],
      [span, h],
      [0, peak],
    ]
  )
  const angle = Math.atan2(peak - h, span)
  for (const side of [-1, 1])
    k.box(
      (side * span) / 2,
      (h + peak) / 2,
      0.014,
      Math.hypot(span, peak - h) + 0.089,
      0.103,
      0.159,
      trim,
      0,
      0,
      -angle * side
    )
  for (const side of [-1, 1]) k.box(side * w * 0.47, h, 0.023, w * 0.061, 0.066, 0.066, trim)
}

// A continuous ridge over each terrace facing the Lane. On Graham
// Road the same construction turns through a quarter turn and each
// home has its own gable and a short flat gutter on both sides.
function slopes(k: Kit, p: Vec2[], eave: number) {
  const end = (i: number, t: number, y: number): P3 => {
    const a = p[i],
      b = p[(i + 1) % 4]
    return [a[0] + (b[0] - a[0]) * t, y, a[1] + (b[1] - a[1]) * t]
  }
  for (const i of [0, 2]) {
    const l = (i + 3) % 4,
      r = i + 1
    const start = end(l, 0.942, eave),
      finish = end(r, 0.058, eave)
    sheet(k, [end(l, 1, eave), end(r, 0, eave), finish, start], lead)
    sheet(k, [start, finish, end(r, 0.5, peak), end(l, 0.5, peak)], slate)
  }
  k.rod(...end(1, 0.5, peak), ...end(3, 0.5, peak), 0.066, lead, 6)
}

function roofLight(k: Kit, x: number, h: number, angle: number) {
  const setback = 1.874
  k.box(x, h + (setback - 0.474) * Math.tan(angle) + 0.046, -setback, 0.612, 0.105, 0.967, lead, angle)
  k.box(
    x,
    h + (setback - 0.474) * Math.tan(angle) + 0.117,
    -setback + 0.051,
    0.526,
    0.021,
    0.861,
    'glass:#92adbc',
    angle
  )
}

function solar(k: Kit, h: number, angle: number) {
  for (let i = -2; i <= 2; i++) {
    const x = 1.017 * i,
      d = 3.08,
      y = h + (d - 0.49) * Math.tan(angle)
    k.box(x, y + 0.112, -d, 1.004, 0.081, 1.782, lead, angle)
    k.box(x, y + 0.152, -d + 0.044, 0.974, 0.035, 1.734, 'glass:#243749', angle)
  }
}

function dormer(k: Kit, x: number, h: number) {
  k.box(x, h + 0.941, -1.545, 2.617, 1.852, 1.874, lead)
  k.box(x, h + 1.845, -1.566, 2.744, 0.108, 2.012, 'metal:#454849')
  k.at(x, 0, -0.608, 0, () => glazed(k, 0, h + 0.264, 2.353, 1.487, { lights: 2, frame: sash, sill: lead }))
}

function endWindows(k: Kit, w: number, street: boolean) {
  // Nos. 62 and 1 face one another across the shared store. Their
  // gable windows have a shorter, dark neighbour over the stair.
  const s = street ? 1 : -1
  light(k, 0, 7.056, 0.939, 1.539, trim, true)
  light(k, -s * w * 0.169, 3.63, 0.994, 2.067)
  light(k, s * w * 0.116, 4.32, 0.516, 1.332, sash)
  for (const x of [0.32, 2.302]) light(k, x * s, 0.963, 0.982, 1.644)
}

function highDoor(k: Kit, w: number) {
  light(k, 0.327, 7.036, 0.882, 1.619, sash)
  const x = -w * 0.286
  panel(k, x, 4.41, 0.011, 1.291, 2.39, sash)
  k.box(x, 4.405, 0.037, 1.153, 2.255, 0.099, orange)
  k.cyl(x, 4.863, 0.114, 0.19, 0.19, 0.057, 'glass:#384750', 16, Math.PI / 2)
  k.box(x, 3.129, 1.019, 4.94, 0.237, 2.098, steel)
  for (let i = 0; i <= 30; i++) k.box(x - 2.423 + i * 0.161, 3.724, 2.061, 0.026, 1.172, 0.028, trim)
  k.box(x, 4.282, 2.062, 4.892, 0.068, 0.066, cedar)
  for (const s of [-1, 1]) {
    const end = x + s * 2.426
    k.box(end, 4.282, 1.03, 0.066, 0.068, 2.061, cedar)
    for (let i = 1; i < 13; i++) k.box(end, 3.724, 0.161 * i, 0.027, 1.172, 0.026, trim)
  }
  k.box(x + 0.92, 1.43, 0.049, 2.926, 3.29, 0.153, coat(graphite).tint)
}

function terrace(k: Kit, site: Feature, row: (typeof faces)[number], index: number) {
  const { ids, bricks, doors } = row
  const west = ids === graham,
    north = ids === topper
  const h = west ? 7.398 : north ? 6.561 : 6.738
  const brick = bricks[index]
  const front = west ? 3 : 2,
    rear = west ? 1 : 0
  const last = index === ids.length - 1
  const depth = Math.hypot(site.points[0][0] - site.points[3][0], site.points[0][1] - site.points[3][1])
  const angle = Math.atan2(peak - h, depth * 0.442)
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      const start = west ? i === 2 : i === 3
      const exposed = start ? index === 0 : last
      if (i !== front && i !== rear && !exposed) return
      const gabled = i % 2 === 1
      if (i === front)
        frontage(k, w, h, base, brick, doors[index], west ? index === 1 || index === 3 : index % 3 === 2)
      else {
        masonry(k, -w / 2, w / 2, base, h, 0, coat(brick))
        if (i === rear) gardenDoors(k, w)
        else if (!west && start) endWindows(k, w, north)
        else if (north) highDoor(k, w)
        else if (!west) light(k, 0, 7.122, 0.97, 1.537)
        else if (start) for (const s of [-1, 1]) light(k, s * w * 0.218, 3.62, 0.971, 2.028)
      }
      if (gabled) {
        gable(k, w, h, brick)
        if (west && (index === 1 || index === 3 || i === rear)) light(k, 0, 6.027, 0.935, 1.391, trim, true)
      } else {
        k.box(0, h + 0.018, 0.043, w, 0.079, 0.149, trim)
        drain(k, w / 2 - 0.068, h)
        if (i === rear) {
          if (north || [0, 2, 4].includes(index)) dormer(k, index % 2 ? 0.386 : -0.232, h)
          if ([0, 1, 3, 4, 7, 8, 9].includes(index)) solar(k, h, angle)
        } else if (i === front) {
          if (index % 3 !== 0) roofLight(k, w * 0.21, h, angle)
          for (let j = 0; j < 2; j++) {
            const d = 3.033 + 0.429 * j
            k.box(-w * 0.203, h + (d - 0.484) * Math.tan(angle) + 0.048, -d, 0.19, 0.114, 0.25, lead, angle)
          }
        }
      }
    },
    site.points
  )
  slopes(k, site.points, h)
}

// Deep galleries on the street elevation of the east wing. A recessed
// flight of balconies on the opposite wall looks into the private garden.
function access(k: Kit, w: number) {
  const steel = 'metal:#b5bab8',
    rail = 'ribbedMetal:#9398a2'
  k.box(0, 4.438, -1.953, w, 9.623, 0.137, wine)
  for (let floor = 0; floor < 3; floor++) {
    const y = 3.012 * floor
    if (floor) {
      k.box(0, y - 0.107, -0.984, w, 0.207, 2.041, steel)
      k.box(0, y + 0.462, -0.031, w, 0.979, 0.114, rail)
      k.box(0, y + 1.038, -0.026, w, 0.056, 0.083, cedar)
    }
    for (let j = 0; j < 7; j++) {
      const x = w * ((j + 0.5) / 7 - 0.5)
      k.box(x - w / 14, y + 1.492, -0.062, 0.108, 3.198, 0.113, steel)
      k.at(x, y, -1.877, 0, () => {
        k.box(-1.416, 1.105, 0.024, 1.054, 2.223, 0.084, sash)
        k.box(-1.416, 1.099, 0.073, 0.949, 2.142, 0.034, j % 3 ? ruby : ochre)
        glazed(k, 0.573, 0.821, 1.276, 1.402, { frame: sash, sill: '' })
      })
    }
  }
  k.box(w / 2, 4.567, -0.062, 0.108, 9.464, 0.113, steel)
  k.box(0, 9.214, -0.978, w, 0.371, 2.021, rail)
}

function balcony(k: Kit, w: number, h: number, brick: string, base: number) {
  // Common House meets this wall. Only the projecting first bay has
  // windows on the street. The four garden bays have inset balconies.
  const start = -w / 2 + 14.034
  const brickwork = (l: number, r: number) => masonry(k, l, r, base, h, 0, coat(brick))
  brickwork(-w / 2, start)
  for (const [x, y] of [
    [1.873, 3.816],
    [2.147, 6.817],
    [5.054, 6.817],
  ])
    glazed(k, x - w / 2, y, 1.449, 1.334, { frame: sash, sill: '' })
  const bay = (w / 2 - start) / 4
  for (let i = 0; i < 4; i++) {
    const l = start + bay * i,
      r = l + bay
    const a = l + 2.463,
      b = r - 1.278,
      d = b - a
    brickwork(l, a)
    brickwork(b, r)
    k.box((a + b) / 2, (h + base) / 2, -1.451, d, h - base, 0.122, wine)
    for (const x of [a, b]) k.box(x, (h + base) / 2, -0.733, 0.116, h - base, 1.437, coat(brick).tint)
    for (let j = 0; j < 3; j++) {
      const y = j * 3.012
      glazed(k, l + 1.204, y + 0.877, 1.213, 1.374, { frame: sash, sill: '' })
      k.at((a + b) / 2, y, -1.384, 0, () =>
        glazed(k, 0, 0.099, d - 0.426, 2.216, { lights: 4, frame: sash, sill: steel })
      )
      k.box((a + b) / 2, y + 2.685, -0.701, d, 0.655, 1.435, coat(brick).tint)
      if (j) {
        k.box((a + b) / 2, y + 0.578, -0.087, d, 1.097, 0.054, 'enamel:#dccfc6')
        for (let n = 1; n < 24; n++) k.box(a + (d * n) / 24, y + 0.591, -0.038, 0.026, 1.076, 0.039, steel)
        k.box((a + b) / 2, y + 1.136, -0.059, d, 0.053, 0.076, cedar)
      }
    }
  }
}

function roofCap(k: Kit, p: Vec2[], h: number) {
  const edge = p.map(([x, z]): P3 => [x, h, z])
  if (p.length === 4) sheet(k, edge, lead)
  else {
    sheet(k, [edge[0], edge[1], edge[6], edge[7]], lead)
    sheet(k, edge.slice(2, 6), lead)
  }
}

function apartmentBlock(k: Kit, site: Feature) {
  const h = 9.46
  walls(
    k,
    site,
    h,
    ({ w }, base, i) => {
      k.box(0, h, 0.014, w, 0.072, 0.143, steel)
      if (i === 3) return access(k, w)
      if (i === 7) return balcony(k, w, h, buff, base)
      if (i === 6) {
        // Open corner between the Lane and the street-side gallery.
        const width = w - 5.15
        masonry(k, width - w / 2, w / 2, base, passage, 0, coat(buff))
        masonry(k, -w / 2, w / 2, passage, h, 0, coat(buff))
        for (const [x, y, d] of [
          [-0.342, 6.65, 0.552],
          [2.017, 6.65, 1.095],
          [-1.722, 3.706, 0.517],
          [0.758, 3.706, 0.985],
          [2.614, 3.706, 1.121],
        ])
          glazed(k, x, y, d, 1.398, { frame: sash, sill: '', lights: 1 })
        return
      }
      if (i === 5) {
        masonry(k, -w / 2, w / 2, passage, h, 0, coat(buff))
        for (const y of [3.706, 6.65])
          for (const x of [-0.647, 0.756])
            glazed(k, x, y, x > 0 ? 1.074 : 0.562, 1.398, { frame: sash, sill: '', lights: 1 })
        return
      }
      masonry(k, -w / 2, w / 2, base, h, 0, coat(buff))
      if (i === 0 || i === 1)
        for (let j = 0; j < 3; j++)
          for (const x of i === 0 ? [-2.783, 0.144, 2.349] : [0])
            glazed(k, x, 0.864 + j * 3.012, 1.187, 1.477, { frame: sash, lights: 1, sill: '' })
    },
    site.points
  )
  roofCap(k, site.points, h)
  k.at(pier[0], passage / 2 - 0.194, pier[1], flatsYaw, () =>
    k.box(0, 0, 0, 0.654, passage + 0.389, 0.654, coat(buff).tint)
  )
  k.at(685, 0, -3481.2, flatsYaw, () => {
    k.box(7.273, passage + 0.047, 1.79, 4.244, 0.097, 3.58, steel)
    k.box(5.079, passage / 2 - 0.188, 1.791, 0.142, passage + 0.376, 3.582, wine)
    k.box(7.251, passage / 2 - 0.188, 3.645, 4.21, passage + 0.376, 0.135, wine)
    k.box(7.864, 1.046, 3.564, 1.087, 2.248, 0.095, sash)
    k.box(7.483, 0.98, 3.472, 0.046, 0.462, 0.112, steel)
    k.cyl(6.539, passage - 0.032, 1.46, 0.19, 0.19, 0.071, 'light:#fff3cb', 12)
  })
}

// The short block beside the busway has horizontal bands of projecting
// headers, interrupted by deep dark reveals. Model their lit top faces
// and the shadow beneath each brick on the two roadside elevations.
function headers(k: Kit, w: number, y: number, windows: number[]) {
  for (let j = 0; j < 7; j++) {
    const b = y + j * 0.189
    for (let x = -w / 2 + 0.153 + 0.149 * (j % 2); x < w / 2 - 0.081; x += 0.298) {
      if (windows.some((u) => Math.abs(u - x) < 0.732)) continue
      panel(k, x, b, 0.061, 0.138, 0.088, j % 3 === 0 ? '#948979' : '#a59787')
      sheet(
        k,
        [
          [x - 0.069, b + 0.044, 0.061],
          [x + 0.069, b + 0.044, 0.061],
          [x + 0.069, b + 0.044, 0],
          [x - 0.069, b + 0.044, 0],
        ],
        '#c6b69f'
      )
      panel(k, x, b - 0.072, 0.002, 0.144, 0.055, '#706456')
    }
  }
}

function cornerBlock(k: Kit, site: Feature) {
  const h = 9.879,
    brick = 'gault:#b5aa98:#91816d:1'
  walls(k, site, h, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, h, 0, coat(brick))
    k.box(0, h, 0.013, w, 0.078, 0.136, steel)
    if (i === 2) return
    for (let j = 0; j < 3; j++) {
      const y = j * 3.018 + 0.929
      const openings =
        i === 3
          ? j
            ? [w * -0.145]
            : [-1.029, 1.209]
          : i === 1
            ? [-1.577, 1.591]
            : [-5.166, -1.01, 2.212, 5.104]
      for (const [n, x] of openings.entries())
        glazed(k, x, y, i === 0 && !n ? 0.542 : 1.157, 1.274, {
          frame: sash,
          lights: j && i === 3 ? 2 : 1,
          sill: sash,
        })
      if (i !== 1) headers(k, w, y + 0.066, openings)
    }
  })
  roofCap(k, site.points, h)
}

export const homes = {
  ...Object.fromEntries(
    faces.flatMap((row) => row.ids.map((id, i) => [id, (k: Kit, site: Feature) => terrace(k, site, row, i)]))
  ),
  [apartments]: apartmentBlock,
  [corner]: cornerBlock,
}
