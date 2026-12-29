import type { Vec2 } from '../../geo'
import { rigid, type Kit } from '../kit'
import { windowGlass } from '../wallPanel'
import { sheet, type P3 } from './placeParts'
import { panels } from './rayDolbyNorthWing'
import { curtain, doorPair, folded, guard, joints, nameplate, plate, soffit } from './rayDolbyParts'
import { bands, faces, fins, grid, levels, onFace, screenTop, tint } from './rayDolbyPlan'

// Avenue front, open south end and north end of the public wing.
// Fin width and spacing, band heights, the climbing band and the open corner are scaled
// from the frontal photograph in the Concrete Centre case study (2025). The skewed glass
// and half bays follow the fin plan and floor plans in the Architects' Journal (September
// 2025). The entrance follows the Jestico + Whiles photographs (2025). Room depths and
// the positions of the drums are estimates.

const [low, middle, high] = bands,
  deep = 0.8,
  thick = 0.8,
  /** Underside of the top band, just below the roof sheet behind it. */
  eaves = high - thick - 0.03,
  /** The south glazing stands back behind an open corner. */
  glassLine = 4.2,
  /** The wall that closes the west side of the entrance. */
  pier = 20.2,
  far = 79.3
const fin = (i: number) => Math.min(fins.first + i * fins.pitch, 79.61 - fins.width)
/** The front keeps a low foot although the footway falls to the north. */
const sill = (u: number) => -0.2 - 0.0085 * u

/** Top of the lowest band. It climbs beside each of the two inside stairs. */
const start = 9
const climb: Vec2[] = [
  [start, sill(start)],
  [fin(4) + 0.28, low],
  [fin(7) + 0.28, low],
  [fin(10) + 0.28, 7.9],
  [80, 7.9],
]
function band(u: number) {
  const i = Math.max(
      1,
      climb.findIndex(([x]) => x >= u)
    ),
    [a, b] = [climb[i - 1], climb[i]]
  return a[1] + ((b[1] - a[1]) * (u - a[0])) / (b[0] - a[0])
}

function bay(k: Kit, l: number, r: number, base: number, back: number) {
  const foot: Vec2 = [sill(l), sill(r)]
  sheet(
    k,
    [
      [l - 0.02, base, -0.003],
      [r + 0.02, base, -0.003],
      [r + 0.02, foot[1] + 0.03, -0.003],
      [l - 0.02, foot[0] + 0.03, -0.003],
    ],
    tint.concrete
  )
  const transoms = [low - 0.03, 7.2]
  const head: Vec2[] = [
    [l, middle - thick],
    [r, middle - thick],
  ]
  if (r < start)
    return folded(
      k,
      [
        [l, foot[0]],
        [r, foot[1]],
      ],
      head,
      { deep: back, transoms }
    )
  const x = Math.max(l, start),
    top: Vec2 = [band(x), band(r)],
    under: Vec2 = [Math.max(top[0] - thick, foot[0] + 0.02), top[1] - thick]
  const open = under[1] - foot[1] > 0.35
  // The band face, and the pane that rests on it.
  sheet(
    k,
    [
      [x, open ? under[0] : foot[0], 0],
      [r, open ? under[1] : foot[1], 0],
      [r, top[1], 0],
      [x, top[0], 0],
    ],
    tint.concrete
  )
  folded(
    k,
    l < start
      ? [
          [l, foot[0]],
          [x, top[0]],
          [r, top[1]],
        ]
      : [
          [l, top[0]],
          [r, top[1]],
        ],
    head,
    { deep: back, transoms }
  )
  if (!open) return
  const door = Math.abs(l - fin(8) - fins.width) < 0.1
  folded(
    k,
    [
      [l, foot[0]],
      [r, foot[1]],
    ],
    [
      [l, under[0]],
      [r, under[1]],
    ],
    { deep: back, transoms: door ? [] : [low - 0.03] },
    (w) => {
      if (!door) return
      // Side door in the ninth bay, with opening louvres over it.
      doorPair(k, 0, foot[1] + 0.02, 0.05, w - 0.5, 2.3)
      for (let i = 0; i < 6; i++) k.box(0, foot[1] + 2.62 + i * 0.32, 0.07, w - 0.5, 0.035, 0.12, tint.steel)
    }
  )
}

function avenue(k: Kit, base: number) {
  for (let i = 0; i <= fins.bays; i++) {
    const u = fin(i) + fins.width / 2
    if (i === fins.bays) {
      // Keep the folded panes enclosed but leave room for the recessed
      // north glazing. Only a thin return of the fin reaches the corner.
      const y = (base + high) / 2
      k.box(u - 0.12, y, -0.6, fins.width - 0.24, high - base, 1.2, tint.concrete)
      k.box(u + fins.width / 2 - 0.12, y, -0.035, 0.24, high - base, 0.07, tint.concrete)
      break
    }
    k.box(u, (base + high) / 2, -0.6, fins.width, high - base, 1.2, tint.concrete)
    joints(k, [fin(i), fin(i) + fins.width], [0, 0], [], [middle, middle - thick, eaves])
    const l = fin(i) + fins.width,
      r = fin(i + 1),
      m = (l + r - fins.width) / 2
    // Plates between the fins tuck 2 cm into them, just behind the face.
    plate(k, l - 0.02, middle - thick, r + 0.02, middle, -0.003, tint.concrete)
    k.box((l + r) / 2, (high + eaves) / 2, -0.203, r - l + 0.04, high - eaves, 0.4, tint.concrete)
    joints(k, [l, r], [eaves, high], [l], [])
    joints(k, [l, r], [middle - thick, middle], [l], [])
    folded(
      k,
      [
        [l, middle],
        [r, middle],
      ],
      [
        [l, eaves],
        [r, eaves],
      ],
      { deep: deep + 0.06 }
    )
    if (l < fins.split - fins.width) bay(k, l, r, base, deep + 0.06)
    else {
      k.box(
        m + fins.width / 2,
        (base + middle - thick) / 2,
        -0.3,
        fins.width,
        middle - thick - base,
        0.6,
        tint.concrete
      )
      bay(k, l, m, base, 0.4)
      bay(k, m + fins.width, r, base, 0.4)
    }
  }
}

/** Corners of a level rectangle in grid coordinates, facing up. */
const flat = ([u, U]: Vec2, [v, V]: Vec2, y: number): P3[] => [
  [u, y, -v],
  [U, y, -v],
  [U, y, -V],
  [u, y, -V],
]
const level = (k: Kit, u: Vec2, v: Vec2, y: number, finish: string) => sheet(k, flat(u, v, y), finish)

/** A lecture theatre clad in lapped bronze shingles under a lit rim. */
function drum(
  k: Kit,
  u: number,
  v: number,
  a: number,
  b: number,
  [foot, top]: Vec2,
  sides: number,
  rows: number
) {
  const at = (i: number, y: number, grow = 0): [number, number, number] => {
    const t = (i / sides) * 2 * Math.PI
    return [u + (a + grow) * Math.sin(t), y, -v + (b + grow) * Math.cos(t)]
  }
  const shades = ['metal:#8a5430', 'metal:#6d4027', 'metal:#7b4a2b', 'metal:#5d3722'],
    h = (top - foot) / rows
  for (let i = 0; i < sides; i++) {
    // The far side is never seen from the footway or the entrance.
    if (Math.cos(((i + 0.5) / sides) * 2 * Math.PI) < -0.5) continue
    for (let j = 0; j < rows; j++) {
      const y = foot + j * h,
        c = at(i + 0.5, y + h / 2, 0.035)
      const [p, q, r, s] = [at(i, y), at(i + 1, y), at(i + 1, y + h), at(i, y + h)]
      ;[
        [p, q],
        [q, r],
        [r, s],
        [s, p],
      ].forEach(([m, n], e) => k.tri(m, n, c, shades[(e + i + j) % 4]))
    }
    sheet(
      k,
      [at(i, top, 0.25), at(i + 1, top, 0.25), at(i + 1, top + 0.16, 0.25), at(i, top + 0.16, 0.25)],
      '!#ffd18a'
    )
    sheet(
      k,
      [at(i, top + 0.16, 0.5), at(i + 1, top + 0.16, 0.5), at(i + 1, top + 0.4, 0.5), at(i, top + 0.4, 0.5)],
      tint.soffit
    )
    sheet(
      k,
      [at(i, top + 0.16, 0.5), at(i, top + 0.16), at(i + 1, top + 0.16), at(i + 1, top + 0.16, 0.5)],
      tint.soffit
    )
  }
}

/** Enough of the rooms to be read from the footway through clear glass. */
function rooms(k: Kit) {
  // Rooms look dim by day from outdoors, whatever their real colours.
  const white = 'matte:#999f9e',
    floor = 'matte:#5d5e5b',
    upper = levels.first
  sheet(
    k,
    [
      [glassLine, sill(glassLine), -0.02],
      [far, sill(far), -0.02],
      [far, sill(far), -pier],
      [glassLine, sill(glassLine), -pier],
    ],
    floor
  )
  soffit(k, flat([glassLine, far], [0, pier], middle - thick + 0.02).reverse(), white, 1.3)
  // Short runs of light recede along the west wall behind the south glass.
  for (const u of [6, 9.55, 13.1]) k.box(u, middle - thick, -19.8, 2.94, 0.044, 0.055, '!#d5e0c5')
  level(k, [glassLine, far], [0, pier], middle - 0.02, 'matte:#8f7a63')
  soffit(k, flat([glassLine, far], [0, pier], eaves - 0.11).reverse(), 'matte:#d29c62', 1.3)
  for (let i = 0; i < 24; i++)
    k.box((glassLine + far) / 2, eaves - 0.05, -1.3 - i * 0.5, far - glassLine, 0.1, 0.07, 'matte:#8d6a47')
  for (let i = 0; i < 10; i++) k.box(fin(2 * i + 1), eaves - 0.26, -5.5, 0.12, 0.05, 6, '!#ffe3b8')
  // Galleries and the back wall.
  k.box((glassLine + far) / 2, upper - 0.23, -(5.6 + pier) / 2, far - glassLine, 0.44, pier - 5.6, white)
  k.box((fin(10) + 0.6 + far) / 2, 7.62, -(0.5 + pier) / 2, far - fin(10) - 0.6, 0.44, pier - 0.5, white)
  plate(k, glassLine, -1, far, middle, 0.05 - pier, 'matte:#59686a')
  plate(k, glassLine, middle, far, eaves, 0.05 - pier, tint.timber)
  k.at(far, 0, 0, -Math.PI / 2, () => plate(k, -pier, -1, -1, high, 0, white))
  guard(k, [glassLine, upper, -5.7], [fin(10), upper, -5.7])
  for (let i = 0; i < 11; i++)
    k.cyl(fin(2 * i) + 1.6, (middle - thick - 0.8) / 2, -5, 0.33, 0.33, middle - thick + 0.8, white, 12)
  drum(k, 18.4, 11.4, 7.2, 5, [5.2, 10.1], 40, 6)
  drum(k, 60, 12.5, 12.5, 6, [-0.8, 6.6], 48, 7)
  // The two stairs climb behind the sloping bands.
  for (const [i, from, to] of [
    [0, sill(10), upper],
    [2, upper, 7.86],
  ]) {
    const [a, b] = [climb[i][0] + 0.6, climb[i + 1][0] + 0.6],
      run = Math.hypot(b - a, to - from)
    k.box((a + b) / 2, (from + to) / 2 - 0.2, -2.5, run, 0.34, 2.2, white, 0, 0, Math.atan2(to - from, b - a))
    guard(k, [a, from, -1.4], [b, to, -1.4], 1)
    k.box(b + 1.1, to - 0.2, -3.5, 2.4, 0.4, 4.4, white)
    if (i === 0) {
      // The ramp view looks up the treads and the inner rail of the first flight.
      // End the steps at the near edge of the existing landing.
      const go = (b - 0.1 - a) / 24
      const rise = (to - from) / 24
      for (let j = 0; j < 24; j++) {
        const u = a + (j + 0.5) * go
        const y = from + (j + 1) * rise
        k.box(u, y - rise / 2 - 0.03, -2.5, go, rise + 0.06, 2.16, 'matte:#b9bfba')
        if (j % 4 === 2) k.box(u, y + 0.44, -3.54, 0.032, 0.94, 0.032, tint.steel)
      }
      // Close the exposed ends of the handrail at the foot and landing.
      k.rod(a, from, -3.54, a, from + 0.97, -3.54, 0.03, tint.steel, 6)
      k.rod(a, from + 0.97, -3.54, b - 0.1, to + 0.97, -3.54, 0.03, tint.steel, 6)
      k.rod(b - 0.1, to, -3.54, b - 0.1, to + 0.97, -3.54, 0.03, tint.steel, 6)
    }
  }
}

/** The dark plate beside the doors, with a plain relief of the University shield. */
function shield(k: Kit, v: number, u: number) {
  k.at(u, 0, -v, -Math.PI / 2, () => {
    const metal = 'matte:#2b2826',
      y = 5.35
    sheet(
      k,
      [
        [-0.62, y - 0.35, 0.012],
        [0, y - 1, 0.012],
        [0.62, y - 0.35, 0.012],
        [0.62, y + 0.75, 0.012],
        [-0.62, y + 0.75, 0.012],
      ],
      metal
    )
    k.box(0, y - 0.03, 0.03, 0.2, 1.5, 0.05, 'matte:#4a433c')
    k.box(0, y + 0.12, 0.031, 1.2, 0.2, 0.05, 'matte:#4a433c')
    for (const [s, h, c] of [
      [-1, 0.47, '#43292a'],
      [1, 0.47, '#3f3727'],
      [-1, -0.2, '#3f3727'],
      [1, -0.2, '#43292a'],
    ] as const)
      k.box(s * 0.33, y + h, 0.026, 0.32, 0.3, 0.03, 'matte:' + c)
  })
}

// Jim Barton, 7 July 2024, https://www.geograph.org.uk/photo/7820129.
// Below the first-floor entrance are two service doors, on the same line
// as the lobby and the existing walking boundary. Local X is minus V.
function serviceDoors(k: Kit, front: number, base: number) {
  const top = levels.first - 0.71
  const foot = k.scope === 'district' ? Math.min(base, -2.3) : base
  const depth = glassLine - front
  for (const [left, right, finish] of [
    [-pier, -12.5, 'matte:#827d74'],
    [-12.5, -9, 'matte:#35312f'],
  ] as const)
    k.box((left + right) / 2, (foot + top) / 2, -depth / 2, right - left, top - foot, depth, finish)
  for (const x of [-18.7, -16.7, -15.5, -14.3]) plate(k, x, foot, x + 0.02, top, 0.01, tint.dark)
  // The excavated ground still slopes towards the passage under the piazza.
  for (const x of [-17.7, -13.55]) {
    rigid(k, k.scope === 'district' ? k.ground(x, 0.06) : 0, () => {
      k.box(x, 1.09, 0.023, 1.16, 2.26, 0.048, tint.dark)
      plate(k, x - 0.53, 0, x + 0.53, 2.17, 0.054, 'enamel:#64615b')
      k.box(x, 0, 0.04, 1.16, 0.07, 0.08, tint.steel)
      k.box(x - 0.41, 1.04, 0.065, 0.046, 0.21, 0.025, tint.dark)
      k.box(x - 0.36, 1.08, 0.087, 0.14, 0.026, 0.035, tint.steel)
      plate(k, x - 0.09, 1.62, x + 0.09, 1.84, 0.064, 'enamel:#354962')
      if (x === -17.7) k.box(x + 1.29, 1.03, 0.036, 0.53, 0.76, 0.084, 'enamel:#602d25')
    })
  }
}

// The return shelters the west lights. East of it the upper glass catches
// blue sky, with a greenish strip in the shade of the projecting terrace.
// Grade the single clear sheet in linear light, retaining the rooms behind it.
function skyPane(k: Kit, [l, r]: Vec2, [b, t]: Vec2, glass: string, low: number, high: number) {
  k.tri([l, b, 0], [r, b, 0], [r, t, 0], glass, undefined, [low, low, high])
  k.tri([l, b, 0], [r, t, 0], [l, t, 0], glass, undefined, [low, high, high])
}

// The curtain wraps around the lobby, leaving the drum and stairs visible.
// Four bays have a pale glass band beside the landing. The narrow louvres
// fill the first exposed bay clear of the corner pier.
function southGlass(k: Kit, base: number) {
  const pitch = (pier - 0.2) / 14
  const y = levels.first
  const foot = Math.max(base, sill(4) - 0.06)
  const top = middle - thick
  const cap = 'enamel:#d5ddda'
  const glass = 'plateGlass:#46796c'
  const sky = 'plateGlass:#54a6df'
  const split = -0.2 - 7 * pitch
  curtain(k, [-pier, -0.2], [middle, eaves], 17, { glass })
  for (const v of [16.5, 3.8]) doorPair(k, -v, middle + 0.02, 0.09, 2.2, 2.25, 'matte:#eceae4')
  skyPane(k, [-pier, split], [7.4, top], 'plateGlass:#5caaa6', 1.05, 1.9)
  skyPane(k, [split, -0.2], [top - 1, top], 'plateGlass:#63bdad', 2.25, 1.55)
  skyPane(k, [split, -0.2], [7.4, top - 1], sky, 3.8, 5.2)
  plate(k, -pier, y, -18.5, 7.4, 0, glass)
  skyPane(k, [-9, -0.2], [y, 7.4], sky, 0.35, 3.8)
  plate(k, -6, y - 0.71, -0.2, y, 0, 'glass:#66a9a5')
  plate(k, -9, foot, -0.2, y - 0.71, 0, glass)
  if (base < foot) plate(k, -9, base, -0.2, foot, 0.02, tint.concrete)
  for (let i = 0; i <= 14; i++) {
    const x = -0.2 - i * pitch
    const start = x < -18.5 ? y : x < -9 ? 7.4 : foot
    k.box(x, (start + top) / 2, 0.03, 0.06, top - start, 0.1, tint.dark)
    plate(k, x - 0.02, start, x + 0.02, top, 0.091, cap)
  }
  for (const h of [top - 0.04, 7.4]) k.box(-10.2, h, 0.023, 20, 0.075, 0.09, tint.dark)
  for (const h of [foot + 0.04, y - 0.71, y]) k.box(-4.6, h, 0.02, 8.8, 0.067, 0.09, tint.steel)
  for (let i = 1; i < 10; i++)
    k.box(-0.2 - 1.5 * pitch, y + (i * (7.4 - y)) / 10, 0.095, pitch - 0.05, 0.05, 0.12, cap)
}

function southEnd(k: Kit, base: number) {
  const precast = 'castConcrete:#c9cece'
  const slab = (y: number, t: number) =>
    k.box(
      fins.first / 2,
      y - t / 2,
      -faces.publicSouth.a[1] / 2,
      fins.first,
      t,
      faces.publicSouth.a[1],
      y === middle ? precast : tint.concrete
    )
  for (const y of [high, middle]) {
    slab(y, y === high ? high - eaves : thick)
    const ring = flat([0.01, glassLine], [0.01, pier], (y === high ? eaves : y - thick) - 0.008).reverse()
    if (y === middle) soffit(k, ring, 'matte:#d1dae1', 1.72)
    else soffit(k, ring)
  }
  // Continue the precast panel joints from the fascia under the terrace.
  for (let v = 2.65; v < pier; v += fins.pitch) {
    const t = middle - thick
    k.at(0, 0, -v, -Math.PI / 2, () => plate(k, -0.012, t, 0.012, middle, 0.008, tint.joint))
    soffit(k, flat([0, glassLine], [v - 0.012, v + 0.012], t - 0.017).reverse(), tint.joint, 1.16)
  }
  const west = (pier + faces.publicSouth.a[1]) / 2
  for (const [b, t] of [
    [base, middle - thick],
    [middle, eaves],
  ]) {
    k.box(1.42, (b + t) / 2, -0.82, 1, t - b, 1.64, precast)
    k.box(glassLine / 2, (b + t) / 2, -west, glassLine, t - b, faces.publicSouth.a[1] - pier, precast)
  }
  level(k, [0.02, glassLine], [0.1, pier], middle + 0.012, tint.paving)
  // First floor landing, level with the piazza.
  const [near, y] = [6, levels.first]
  k.box(glassLine / 2, y - 0.36, -(near + pier) / 2, glassLine, 0.7, pier - near, tint.concrete)
  level(k, [0, glassLine], [near, pier], y + 0.004, 'plaster:#ece8df')
  // The deck's 1.2 m slab joints carry on to the doors.
  for (const u of [0.6, 1.8, 3]) level(k, [u - 0.012, u + 0.012], [near, pier], y + 0.011, 'plaster:#b5b0a5')
  for (let v = near + 1.2; v < pier; v += 1.2)
    level(k, [0, glassLine], [v - 0.012, v + 0.012], y + 0.011, 'plaster:#b5b0a5')
  guard(k, [0, y, -near - 0.1], [glassLine, y, -near - 0.1])
  guard(k, [0.06, y, -pier], [0.06, y, -18.4])
  guard(k, [0.14, middle, -pier], [0.14, middle, -0.14])
  guard(k, [0.14, middle, -0.14], [glassLine, middle, -0.14])

  // Local X is minus V here, so the avenue is on the right.
  k.at(glassLine, 0, 0, -Math.PI / 2, () => southGlass(k, base))
  // Glazed lobby, dark plate and canopy.
  const [front, lobbyFoot, lobbyTop] = [2.5, y, 6.66]
  k.at(front, 0, 0, -Math.PI / 2, () => {
    serviceDoors(k, front, base)
    // Carry the pale door frames through the transom. Independent curtain
    // posts here would cut across the moving leaves.
    plate(k, -18.5, y, -12.5, lobbyTop, 0, 'plateGlass:#557e74')
    for (const x of [-18.5, -17.79, -17.11, -15.2, -13.29, -12.5])
      k.box(x, (y + lobbyTop) / 2, 0.03, 0.055, lobbyTop - y, 0.1, tint.steel)
    for (const h of [y + 0.04, y + 2.445, lobbyTop - 0.04]) k.box(-15.5, h, 0.024, 6, 0.08, 0.08, tint.steel)
    for (const x of [-16.2, -14.2]) {
      doorPair(k, x, y + 0.01, 0.09, 1.9, 2.4, 'matte:#d2dad6')
      for (const u of [x - 0.13, x + 0.13])
        for (const h of [y + 0.84, y + 1.28]) k.box(u, h, 0.083, 0.029, 0.029, 0.17, tint.steel)
    }
  })
  k.at((front + glassLine) / 2, 0, -18.5, Math.PI, () => curtain(k, [-0.85, 0.85], [lobbyFoot, lobbyTop], 2))
  k.box(
    (front + glassLine) / 2,
    (lobbyFoot + lobbyTop) / 2,
    -10.75,
    glassLine - front,
    lobbyTop - lobbyFoot,
    3.5,
    'metal:#35312f'
  )
  shield(k, 10.75, front)
  const lip = 1.7
  k.box((lip + glassLine) / 2, 7.03, -12.55, glassLine - lip, 0.74, 12.7, 'matte:#e9e8e3')
  for (const v of [8, 11, 14, 17]) k.box(2.1, lobbyTop - 0.012, -v, 0.09, 0.02, 1.6, '!#fff1d6')
  soffit(k, flat([lip + 0.01, glassLine], [6.21, 18.89], lobbyTop - 0.008).reverse(), 'matte:#d1dae1', 1.72)
  k.at(lip, 0, 0, -Math.PI / 2, () => nameplate(k, -18.62, 6.85, 0, 0.86))
  // Cafe tables on the terrace.
  for (const v of [5.5, 8.4, 11.3, 14.2, 18]) {
    k.cyl(2.2, middle + 0.74, -v, 0.42, 0.42, 0.03, 'matte:#e6e4de', 12)
    k.rod(2.2, middle, -v, 2.2, middle + 0.73, -v, 0.03, tint.steel, 6)
    for (const s of [-1, 1]) {
      k.box(2.2, middle + 0.45, -v + s * 0.75, 0.42, 0.04, 0.42, 'matte:#dfe3df')
      k.box(2.2, middle + 0.66, -v + s * 0.95, 0.42, 0.4, 0.03, 'matte:#dfe3df')
      for (const t of [-1, 1]) k.box(2.2 + t * 0.18, middle + 0.22, -v + s * 0.75, 0.03, 0.44, 0.4, tint.steel)
    }
  }
}

// The references show trees reflected below and sky above. Slight
// differences in pane angle break up the sky reflection at the mullions.
function northLights(
  k: Kit,
  [l, r]: Vec2,
  [b, t]: Vec2,
  depth: number,
  glass: string,
  corner: string,
  last: string
) {
  const pitch = (r - l) / 7
  const mid = (b + t) / 2
  const width = r - l
  const x = (l + r) / 2
  for (let i = 0; i < 7; i++) {
    const yaw = (((i * 3) % 7) - 3) * 0.0028
    const finish = i === 0 ? corner : i === 6 ? last : glass
    k.at(l + (i + 0.5) * pitch, mid, -depth, yaw, () => windowGlass(k, 0, 0, 0, pitch, t - b, 3, false, finish))
  }
  // Pale aluminium caps on the dark gaskets pick up the light even at
  // the foot of the glass. A narrow corner post stands behind the return.
  for (let i = 0; i <= 7; i++) {
    const u = l + i * pitch
    k.box(u, mid, 0.044 - depth, 0.096, t - b, 0.108, tint.dark)
    plate(k, u - 0.034, b, u + 0.034, t, 0.108 - depth, 'enamel:#e3edef')
  }
  k.box(b === middle ? 1.04 : 0.69, mid, 0.04 - depth, 0.088, t - b, 0.116, tint.dark)
  k.box(x, t - 0.07, -0.077, width, 0.14, 0.14, tint.dark)
  k.box(x, b + 0.039, -0.07, width, 0.078, 0.16, tint.steel)
}

// John Sutton, 21 July 2025, looking along J J Thomson Avenue.
// https://commons.wikimedia.org/wiki/File:The_Ray_Dolby_Centre,_J_J_Thomson_Avenue_-_geograph.org.uk_-_8100915.jpg
// Distances from the avenue corner. Carry the two existing slab edges
// round the corner, with seven lights below a deeper concrete head.
function northEnd(k: Kit) {
  onFace(k, faces.publicNorth, (w, base) => {
    k.at(-w / 2, 0, 0, 0, () => {
      const corner = 0.09,
        end = 10.46,
        foot = Math.max(base + 0.06, sill(faces.publicNorth.a[0])),
        first = band(faces.publicNorth.a[0]),
        head = 14.96,
        left = 16.45,
        right = 18.46,
        slot = 14.72
      // The room lining at U 79.3 leaves just over 20 cm behind the slot.
      const depth = 0.15
      const tiers = [
        [foot, first - thick, 'glass:#40593f', 'glass:#6898ac', 'glass:#426774'],
        [first, middle - thick, 'glass:#80c2dc', 'glass:#94cada', 'glass:#45849b'],
        [middle, head, 'glass:#39b0d4', 'glass:#8bbfd1', 'glass:#219ec9'],
      ] as const
      const holes = tiers.map(([y, top]) => ({ x: (corner + end) / 2, w: end - corner, y, h: top - y }))
      holes.push({ x: (left + right) / 2, w: right - left, y: foot, h: slot - foot })
      panels(k, [0, w], [base, high], holes, depth, 'castConcrete:#e2ebea')
      for (const [x, bottom] of [
        [0.64, head],
        [5.93, head],
        [end, base],
        [13.42, base],
        [left, slot],
        [right, base],
      ]) {
        plate(k, x, bottom, x + 0.035, high, 0.01, 'matte:#989fa2')
        plate(k, x + 0.035, bottom, x + 0.066, high, 0.01, 'matte:#f6f6f4')
      }
      const seams = [levels.first, levels.second, middle]
      joints(k, [end, left], [base, high], [], seams, 0.014)
      joints(k, [right, w], [base, high], [], seams, 0.014)
      k.box(w / 2, high - 0.026, -0.12, w, 0.08, 0.34, 'metal:#b3bbbf')
      for (const [bottom, top, glass, turn, last] of tiers)
        northLights(k, [corner, end], [bottom, top], depth, glass, turn, last)
      // A low pair of framed lights is just visible behind the planting.
      const bay = (end - corner) / 7
      doorPair(k, end - bay, foot, 0.03 - depth, 2 * bay - 0.11, 2.35)

      // Slim horizontal rails repeat at closer spacing in the tall dark slot.
      curtain(k, [left, right], [foot, slot], 1, { glass: 'glass:#154051', z: -depth })
      const step = (slot - foot) / 13
      for (let i = 1; i < 13; i++)
        k.box((left + right) / 2, slot - i * step, 0.05 - depth, right - left, 0.078, 0.11, tint.steel)
    })
  })
  // A fine folded metal edge runs across the set-back north screen.
  grid(k, () => k.box(78.5, screenTop - 0.026, -12.75, 0.33, 0.08, 23.45, 'metal:#5a6872'))
}

/** Drawn in map coordinates, with y = 0 at the ground floor. */
export function rayDolbyPublicWing(k: Kit) {
  // The ground falls under the piazza, so the open corner needs the deeper footing.
  let footing = 0
  onFace(k, faces.publicSouth, (_, base) => (footing = base))
  onFace(k, faces.publicEast, (_, base) =>
    // The faces stand 15 mm out from the mapped line, clear of the roof edge behind them.
    k.at(-faces.publicEast.b[0] / 2, 0, 0.015, 0, () => {
      avenue(k, base)
      k.at(-0.015, 0, 0, 0, () => southEnd(k, Math.min(base, footing)))
    })
  )
  grid(k, () => rooms(k))
  northEnd(k)
}
