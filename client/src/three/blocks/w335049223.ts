import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, face as clad, panel } from '../regional/homeFinish'
import { block, curve, deck, disc, face, onSide, rect, ring, soffit } from '../regional/judgeParts'
import { crossGable, merlons, mix, step } from '../regional/leysParts'
import { sheet, type P3 } from '../regional/placeParts'
import { windowGlass } from '../wallPanel'
import { concrete, fenLights, gault, lead, screenedBay } from './peterhouseFen'
import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// The original 2012 drawing shows a cloister and two different roof lines.
// The 2015 photographs take precedence over the proposal for the actual windows.
// https://www.pet.cam.ac.uk/sites/default/files/inline-files/newsletter%202012.pdf#page=8
// https://commons.wikimedia.org/wiki/File:Whittle_Building.jpg
// https://commons.wikimedia.org/wiki/File:Peterhouse,_the_new_part_of_Gisborne_Court_-_geograph.org.uk_-_4714664.jpg
const wall = 'stock:#e9d9bc',
  stone = 'portland:#ece0c5',
  slate = 'slate:#838d9b'
const eaves = 8.1,
  ridge = 11.6
// Coe Fen has much paler, quieter brick and single round-headed lights.
// https://www.geograph.org.uk/photo/6482686 (24 December 2017)
const fenBrick = coat('gault:#ddc094:#dfc799:0.56'),
  reveal = 'stock:#fff1d6:#e3d1b7:0.38',
  rainwater = 'enamel:#403a32'

// Flattened pointed heads with a short, almost straight crown on either side.
function head(x: number, y: number, r: number, rise: number): Vec2[] {
  return [
    [x - r, y],
    [x - 0.84 * r, y + 0.5 * rise],
    [x - 0.52 * r, y + 0.77 * rise],
    [x, y + rise],
    [x + 0.52 * r, y + 0.77 * rise],
    [x + 0.84 * r, y + 0.5 * rise],
    [x + r, y],
  ]
}

function tracery(k: Kit, x: number, y: number, r: number, z: number) {
  const cut = '#373737'
  for (const [u, v] of [
    [r, 0],
    [-r, 0],
    [0, r],
    [0, -r],
  ])
    disc(k, x + u, y + v, z, r * 1.06, cut, 6)
}

// Each group has a continuous outer moulding and individually shaped lights.
function lights(k: Kit, x: number, sill: number, width: number, h: number, count: number, rail = false) {
  const half = width / 2,
    l = x - half,
    r = x + half,
    rise = Math.min(width * 0.23, 0.53),
    spring = sill + h - rise
  const back = head(x, spring, half, rise)
  const rim = head(x, spring, half + 0.105, rise + 0.13)
  const pitch = width / count
  block(k, [l - 0.12, r + 0.12], [sill - 0.105, sill], [0, 0.15], stone)
  for (const [a, b] of [
    [l - 0.105, l],
    [r, r + 0.105],
  ])
    block(k, [a, b], [sill, spring], [0, 0.115], stone, 'flr')
  rect(k, l, r, sill, spring, 0.014, stone)
  face(k, back.map(([u, v]): P3 => [u, v, 0.014]).reverse(), stone)
  soffit(k, back, 0.115, 0.014, stone)
  for (let j = 0; j < back.length - 1; j++) {
    const strip = [back[j], back[j + 1], rim[j + 1], rim[j]]
    face(
      k,
      strip.map(([u, v]): P3 => [u, v, 0.115]),
      stone
    )
  }
  soffit(k, rim, 0, 0.115, stone)
  for (let j = 0; j < count; j++) {
    const c = l + (j + 0.5) * pitch
    const top = spring + (count === 3 && j === 1 ? 0.08 : 0) - 0.045
    const pane = head(c, top, pitch / 2 - 0.068, rise * 0.67)
    const glass = rail ? 'glass:#40505c' : 'glass:#232e36'
    rect(k, pane[0][0], pane[6][0], sill, top, 0.028, glass)
    face(k, pane.map(([u, v]): P3 => [u, v, 0.028]).reverse(), glass)
    if (rail) rect(k, pane[0][0], pane[6][0], sill + h * 0.46, sill + h * 0.46 + 0.047, 0.048, '#eeeade')
    if (j) block(k, [c - pitch / 2 - 0.052, c - pitch / 2 + 0.052], [sill, top], [0.015, 0.085], stone, 'flr')
  }
}

const dormerWidth = 1.6
function roofWindow(k: Kit, x: number, y: number, slope: number) {
  crossGable(k, {
    x,
    w: dormerWidth,
    y: y + 0.77,
    apex: y + 1.37,
    eaves: y,
    slope,
    finish: slate,
    wall,
    cope: false,
  })
  rect(k, x - dormerWidth / 2, x + dormerWidth / 2, y, y + 0.77, 0, wall)
  lights(k, x, y - 0.61, 1.09, 1.39, 2, true)
  for (const d of [-1, 1])
    k.box(x + d * 0.4, y + 1.1, 0.025, 1.1, 0.12, 0.25, stone, 0, 0, -d * Math.atan(0.75))
}

function cloister(k: Kit, w: number) {
  rect(k, 0, w, -0.45, 4.18, 0, wall)
  block(k, [0, w], [-0.35, 1.37], [0, 0.054], stone, 'ftlr')
  for (const x of [w * 0.252, w * 0.748]) {
    lights(k, x, 1.37, 2.68, 2.14, 3)
    for (const dx of [-0.895, 0, 0.895]) {
      tracery(k, x + dx, 0.91, 0.158, 0.075)
      for (const s of [-1, 1])
        rect(k, x + dx + s * 0.374 - 0.021, x + dx + s * 0.374 + 0.021, 0.52, 1.29, 0.072, '#b8a887')
    }
  }
  merlons(k, [0, w], 4.18, { wall, cap: stone, pitch: w / 2, high: 0.42 })
}

function gable(k: Kit, w: number) {
  rect(k, 0, w, -0.42, eaves, 0, wall)
  face(
    k,
    [
      [0, eaves, 0],
      [w, eaves, 0],
      [w / 2, ridge, 0],
    ],
    wall
  )
  lights(k, w / 2, 7.79, 2.56, 1.39, 3, true)
  // Deep central gable runs back into the slate roof over the flanking rooms.
  for (const s of [-1, 1]) {
    const x = s === 1 ? w : 0
    const corners: P3[] = [
      [x, eaves, 0],
      [x, eaves, -8],
      [w / 2, ridge, -8],
      [w / 2, ridge, 0],
    ]
    sheet(k, s === 1 ? corners : corners.reverse(), slate)
    block(k, [x - 0.01, x + 0.01], [4.08, eaves], [-8, 0], wall, s === 1 ? 'r' : 'l')
    k.box(
      w / 2 + (s * w) / 4,
      (eaves + ridge) / 2 + 0.04,
      0,
      w / Math.cos(Math.atan2(ridge - eaves, w / 2)) / 2 + 0.13,
      0.23,
      0.34,
      stone,
      0,
      0,
      -s * Math.atan2(ridge - eaves, w / 2)
    )
    k.cyl(x, 4.76, 0, 0.218, 0.295, 9.13, stone, 8)
    for (const y of [1.1, 3.56, 6.15, 9.35]) k.cyl(x, y, 0, 0.307, 0.307, 0.119, stone, 8)
    k.cyl(x, 9.66, 0, 0.049, 0.248, 0.55, stone, 8)
  }
  face(
    k,
    [
      [0, eaves, -8],
      [w / 2, ridge, -8],
      [w, eaves, -8],
    ],
    wall
  )
}

function oriel(k: Kit, w: number) {
  rect(k, 0, w, -0.45, 7.4, 0, stone)
  for (const x of [w / 4, (3 * w) / 4]) {
    lights(k, x, 1, 1.78, 2.72, 3, true)
    lights(k, x, 4.74, 1.78, 1.81, 3, true)
    tracery(k, x, 4.2, 0.164, 0.056)
    for (const side of [-1, 1])
      for (const up of [-1, 1])
        k.box(x + side * 0.29, 4.2 + up * 0.22, 0.06, 0.78, 0.078, 0.08, stone, 0, 0, -side * up * 0.65)
  }
  block(k, [0, w], [0.38, 0.7], [0, 0.11], stone)
  block(k, [-0.13, w + 0.13], [7.06, 7.31], [0, 0.18], stone, 'flrtu')
  k.box(w / 2, 3.7, 0.105, 0.145, 5.49, 0.21, stone)
}

// The hipped rear ranges follow the skew quadrilaterals in the survey.
function hip(k: Kit, ring: Vec2[], y: number, peak: number, inset: number, westDormers = 0) {
  const [a, b, c, d] = ring
  const left = mix(a, d, 0.5),
    right = mix(b, c, 0.5)
  const apex = ([x, z]: Vec2): P3 => [x, peak, z]
  const l = apex(step(left, right, inset)),
    r = apex(step(right, left, inset))
  const corners = [[r, l], [r], [l, r], [l]]
  ring.forEach(([x, z], i) => {
    const [u, v] = ring[(i + 1) % 4]
    sheet(k, [[x, y, z], [u, y, v], ...corners[i]], slate)
    onSide(k, [x, z], [u, v], (w) => {
      // The fen cornice stops at each dormer cheek, clear of the glazing.
      const count = i === 0 ? westDormers : 0
      let start = 0
      for (let j = 0; j < count; j++) {
        const centre = ((j + 0.5) * w) / count
        block(k, [start, centre - dormerWidth / 2], [y - 0.16, y], [-0.01, 0.115], stone, j ? 'ftulr' : 'ftur')
        start = centre + dormerWidth / 2
      }
      block(k, [start, w], [y - 0.16, y], [-0.01, 0.115], stone, count ? 'ftul' : 'ftu')
    })
  })
  k.rod(...l, ...r, 0.067, lead, 5)
}

// Match the brick tint and UV origin of the adjacent piers right up to the arch.
function aboveHead(k: Kit, arch: Vec2[], top: number) {
  arch.slice(1).forEach(([u, v], i) => {
    const [x, y] = arch[i],
      strip: Vec2[] = [
        [x, y],
        [u, v],
        [u, top],
        [x, top],
      ]
    clad(
      k,
      strip.map(([a, b]) => [a, b, 0]),
      fenBrick,
      strip
    )
  })
}

function fenArcade(k: Kit, w: number, base: number, count: number, side = false) {
  let edge = 0
  const pier = (a: number, b: number) => {
    panel(k, a, b, base, 3.35, 0, fenBrick)
    block(k, [a, b], [base, 2.03], [0, 0.045], stone, 'ftlr')
  }
  for (let i = 0; i < count; i++) {
    const bay = w / count,
      x = (i + 0.5) * bay,
      radius = Math.min(side ? 1.97 : 1.6, 0.285 * bay),
      spring = side ? 2.7 : 2.16
    // Only the flatter side head shows over the pitched wall in Sutton's views.
    const h = head(x, spring, radius, side ? 0.58 : 0.89)
    pier(edge, x - radius)
    // Pale returns catch the light in front of the recessed service screens.
    block(k, [x - radius, x + radius], [base, spring], [-0.48, 0], stone, 'lr')
    k.at(0, 0, -0.48, 0, () => screenedBay(k, [x - radius, x + radius], [base, spring], stone))
    soffit(k, h, 0, -0.7, stone)
    aboveHead(k, h, 3.35)
    face(k, h.map(([u, v]): P3 => [u, v, -0.7]).reverse(), '#1a2024')
    edge = x + radius
  }
  pier(edge, w)
}

/** A single arched sash in a brick reveal on the fen side. */
function fenSash(k: Kit, x: number, span: Vec2, top: number, height: number) {
  const r = 0.44,
    sill = 4.26,
    y = sill + height - r,
    arch = curve(x, y, r, r, 10),
    frame = '#f6f0de',
    glass = 'glass:#858a87'
  panel(k, span[0], x - r, 3.35, top, 0, fenBrick)
  panel(k, x + r, span[1], 3.35, top, 0, fenBrick)
  panel(k, x - r, x + r, 3.35, sill, 0, fenBrick)
  aboveHead(k, arch, top)
  block(k, [x - r, x + r], [sill, y], [-0.14, 0], reveal, 'lr')
  soffit(k, arch, 0, -0.14, reveal)
  ring(k, x, y, -0.105, r - 0.061, r, frame, 10, Math.PI)
  face(
    k,
    curve(x, y, r - 0.061, r - 0.061, 10)
      .map(([u, v]): P3 => [u, v, -0.105])
      .reverse(),
    glass
  )
  windowGlass(k, x, (sill + y) / 2, -0.105, 2 * r, y - sill, 10 * x, false, glass)
  for (const s of [-1, 1]) k.box(x + s * (r - 0.03), (sill + y) / 2, -0.09, 0.061, y - sill, 0.044, frame)
  k.box(x, sill + 0.47 * height, -0.088, 2 * r, 0.042, 0.034, frame)
  block(k, [x - 0.53, x + 0.53], [sill - 0.1, sill], [-0.14, 0.13], stone, 'ftulr')
}

function fenSide(k: Kit, p: Vec2[]) {
  const split = step(p[28], p[0], 19.2),
    join = step(p[27], p[2], 18.9)
  const low = 6.54,
    bays = 4
  hip(k, [p[28], split, join, p[27]], eaves, ridge, 3.24, bays)
  hip(k, [split, p[0], p[1], join], low, 8.55, 2.97)
  onSide(k, split, join, (w) => panel(k, 0, w, low, eaves, 0, fenBrick))
  onSide(k, p[28], split, (w) => {
    fenArcade(k, w, -1.5, bays)
    block(k, [0, w], [3.27, 3.43], [0, 0.087], stone, 'ftu')
    block(k, [0, w], [6.65, 6.77], [0, 0.082], stone, 'ftu')
    for (let i = 0; i < bays; i++) {
      const x = ((i + 0.5) * w) / bays
      fenSash(k, x, [(i * w) / bays, ((i + 1) * w) / bays], eaves, 1.92)
      roofWindow(k, x, eaves, 0.95)
      const pipe = ((i + 1) * w) / bays
      k.cyl(pipe, 4.68, 0.13, 0.052, 0.052, 6.84, rainwater, 7)
      k.cyl(pipe, 7.89, 0.13, 0.13, 0.06, 0.21, rainwater, 7)
    }
  })
  onSide(k, split, p[0], (w) => {
    fenArcade(k, w, -1.32, 1)
    block(k, [0, w], [3.23, 3.39], [0, 0.092], stone, 'ftu')
    fenSash(k, 1.81, [0, w / 2], low, 1.55)
    fenSash(k, 5.68, [w / 2, w], low, 1.55)
  })
  onSide(k, p[0], p[1], (w) => {
    fenArcade(k, w, -0.75, 1, true)
    panel(k, 0, w, 3.35, low, 0, fenBrick)
    block(k, [0, 1.6], [3.23, 3.39], [0, 0.092], stone, 'ftur')
  })
  onSide(k, p[1], p[2], (w) => rect(k, 0, w, -0.42, low, 0, wall))
  onSide(k, p[27], p[28], (w) => {
    rect(k, 0, w, -1.54, eaves, 0, wall)
    for (const y of [3.27, 6.8]) block(k, [0, w], [y, y + 0.16], [0, 0.063], wall, 'ftu')
  })
  onSide(k, join, p[26], (w) => rect(k, 0, w, 6.45, eaves, 0, wall))
  onSide(k, p[2], join, (w) => rect(k, 0, w, -0.34, low, 0, wall))
  onSide(k, p[26], p[27], (w) => rect(k, 0, w, -1, eaves, 0, wall))
}

function courtSide(k: Kit, p: Vec2[]) {
  // A parapeted openwork screen stands in front of the paired attic gables.
  deck(k, [p[3], ...p.slice(4, 17)], 4.14, lead)
  for (const i of [5, 13]) onSide(k, p[i], p[i + 1], (w) => cloister(k, w))
  for (const i of [4, 6, 12, 14]) onSide(k, p[i], p[i + 1], (w) => rect(k, 0, w, -0.42, 4.18, 0, wall))
  for (const i of [8, 10]) onSide(k, p[i], p[i + 1], (w) => rect(k, 0, w, -0.42, 7.4, 0, stone))
  deck(k, p.slice(8, 12), 7.4, lead)
  onSide(k, p[7], p[12], (w) => gable(k, w))
  onSide(k, p[9], p[10], (w) => oriel(k, w))
  for (const i of [5, 14]) {
    const [x, z] = p[i]
    k.cyl(x, 2.3, z, 0.22, 0.22, 4.9, wall, 8)
    k.cyl(x, 0.47, z, 0.248, 0.248, 1.33, stone, 8)
    k.cyl(x, 4.8, z, 0.246, 0.246, 0.24, stone, 8)
  }
  onSide(k, p[3], p[16], (w) => {
    rect(k, 0, w, 4.11, 7.55, 0, wall)
    const half = 3.14
    for (const s of [-1, 1]) {
      const z = (s - 1) * half
      const corners: P3[] = [
        [0, 7.55, z],
        [w, 7.55, z],
        [w, 10.31, -half],
        [0, 10.31, -half],
      ]
      sheet(k, s === 1 ? corners : corners.reverse(), slate)
      face(
        k,
        [
          [s < 0 ? 0 : w, 7.55, 0],
          [s < 0 ? 0 : w, 7.55, -2 * half],
          [s < 0 ? 0 : w, 10.31, -half],
        ],
        wall
      )
    }
    rect(k, 0, w, 5.94, 7.55, -2 * half, wall)
    for (const x of [1.22, 4.36, w - 4.36, w - 1.22]) {
      lights(k, x, 4.94, 1.29, 1.32, 2)
      roofWindow(k, x, 7.55, 0.879)
    }
    for (const x of [2.82, w - 2.82]) k.box(x, 5.81, 0.071, 0.083, 3.42, 0.09, lead)
    block(k, [0, w], [6.72, 6.81], [0, 0.097], stone, 'ftu')
    k.box(0.42, 9.84, -half, 0.69, 3.29, 2.8, wall)
    k.box(0.42, 11.52, -half, 0.79, 0.17, 2.95, stone)
    for (let j = 0; j < 7; j++) k.box(0.42, 11.69, -half - 1.24 + 0.41 * j, 0.52, 0.2, 0.21, wall)
  })
  for (const i of [2, 3, 15, 16])
    onSide(k, p[i], p[i + 1], (w) => {
      rect(k, 0, w, -0.46, 7.55, 0, wall)
      if (i === 16) {
        lights(k, 2.36, 4.52, 1.4, 1.72, 2, true)
        const x = 2.4
        block(k, [x - 0.88, x + 0.88], [0.32, 3.16], [0, 0.085], stone)
        rect(k, x - 0.71, x + 0.71, 0.34, 2.98, 0.095, 'enamel:#282d2d')
        for (const offset of [-0.33, 0.33]) {
          rect(k, x + offset - 0.27, x + offset + 0.27, 1.25, 2.82, 0.109, 'glass:#404b55')
          k.box(x + offset * 0.25, 1.48, 0.136, 0.036, 0.38, 0.055, 'metal:#b79961')
        }
        k.box(x, 0.282, 0.092, 1.85, 0.12, 0.28, stone)
      }
    })
}

export default {
  id: 'w335049223',
  partOf: 'w157556168',
  name: 'Whittle Building, Peterhouse',
  view: [-22.989, 413.863, -10.216, 395, 4.5],
  wall,
  roof: slate,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 29 || !near(p[0], 0.9, 402.6) || !near(p[28], -21.4, 387.5)) return false
    courtSide(k, p)
    fenSide(k, p)
    // The small round-ended link on the Granta Place side shares Fen Court's sill levels.
    const cap = 6.64
    deck(k, [p[2], p[3], ...p.slice(16, 27), step(p[27], p[2], 18.9)], cap, lead)
    for (let i = 17; i < 25; i++)
      onSide(k, p[i], p[i + 1], (w) => {
        rect(k, 0, w, -0.83, 3.43, 0, gault)
        if (i >= 19 && i <= 22) fenLights(k, [0, w], 3.43, 1.94, [w / 2], w - 0.07, i === 21 ? 3 : 1, gault)
        else rect(k, 0, w, 3.43, 5.37, 0, gault)
        rect(k, 0, w, 5.37, cap, 0, gault)
        block(k, [0, w], [cap - 0.09, cap], [0, 0.04], concrete, 'ft')
      })
    onSide(k, p[25], p[26], (w) => {
      rect(k, 0, w, -1, eaves, 0, wall)
      lights(k, 2.25, 4.07, 1.48, 2.1, 2, true)
      roofWindow(k, 2.25, eaves, 1.09)
      block(k, [0, w], [cap, eaves], [-4.2, 0], wall, 'lrb')
      for (const s of [-1, 1]) {
        const z = (s - 1) * 2.1
        const corners: P3[] = [
          [0, eaves, z],
          [w, eaves, z],
          [w, 10.39, -2.1],
          [0, 10.39, -2.1],
        ]
        sheet(k, s === 1 ? corners : corners.reverse(), slate)
        const x = s < 0 ? 0 : w
        face(
          k,
          [
            [x, eaves, 0],
            [x, eaves, -4.2],
            [x, 10.39, -2.1],
          ],
          wall
        )
      }
    })
    return true
  },
} satisfies BuildingDetail
