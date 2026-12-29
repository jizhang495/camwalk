import type { Feature, Vec2 } from '../../../geo'
import { collegeGlazing, type Curtain } from '../../blocks/collegeGlazing'
import { later, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { paintBlockPlan } from '../homeBlockPaint'
import { blockPlans, type BlockPlan, type Opening, type Wall } from '../homeBlockPlan'
import { flashing } from '../homeBlockProfiles'
import { coat, flat, panel, sheet, type Coat } from '../homeFinish'
import { paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'

// Mr Ignavy, 17 April 2022, https://www.geograph.org.uk/photo/7171690.
// Looking across Purbeck Road. Metres along edge 0 from [1074.1,1872.7].
// EA 1 m surface less terrain puts the red wing about 4 m inside the
// outline and the white returns about 6 m in. The outline still encloses
// the lower level. The hedge hides its doors, so retain the street plan.
const brick = coat('brick:#ac472d:#d7ae88:0.71')
const white = coat('render:#f4f3ee')
const blue = flat('enamel:#a7bfcb')
const seam = '#53616a'
const dark = 'enamel:#22252a'
const front = -4.4
const inset = -6.1
const deck = 2.76
const eaves = 14.69
const soffit = eaves - 0.23

// Keep the rear and party walls, both entrance axes and their level
// approaches. Trim the upper deck to the white walls. The low projection
// on the Purbeck Road end still follows the full oblique entrance wall.
function shell(k: Kit, plan: BlockPlan) {
  const [main] = plan.volumes
  const [east, party, rear, south] = main.walls
  const corner: Vec2 = [(-inset * south.p[0]) / south.p[1], -inset]
  const turn = east.bays[10]
  const end = east.bays[5]
  const blank = (p: Vec2, q: Vec2): Wall => ({
    ...east,
    p,
    q,
    stretches: [],
    openings: [],
    patches: [],
  })
  const height = (x0: number, x1: number, y: number) => ({ x0, x1, y0: y, y1: y })
  const length = Math.hypot(corner[0] - south.p[0], corner[1] - south.p[1])
  const walls: Wall[] = [
    blank(corner, [turn, -inset]),
    blank([turn, -inset], [turn, 0]),
    {
      ...east,
      p: [turn, 0],
      stretches: [{ ...east.stretches[0], x1: east.q[0] - turn }],
      openings: east.openings
        .filter((o) => o.x > turn)
        .map(
          (o): Opening => ({
            ...o,
            x: o.x - turn,
            cell: [o.cell[0] - turn, o.cell[1] - turn],
          })
        ),
      patches: [],
    },
    party,
    rear,
    blank(south.p, corner),
    {
      ...south,
      kind: 'step',
      stretches: [{ ...south.stretches[0], x1: length }, height(length, south.bays.at(-1)!, deck)],
    },
    {
      ...east,
      kind: 'step',
      q: [end, 0],
      stretches: [height(0, end, deck)],
      openings: east.openings.filter((o) => !o.floor && o.x < end),
      patches: [],
    },
  ]
  paintBlockPlan(k, { ...plan, volumes: [{ ...main, walls }] })
  return { corner, turn, end }
}

type Light = [centre: number, low: number, width: number, height: number, curtain?: Curtain]

// Recess the opening behind a charcoal aluminium liner. Only the tall
// lights have the low rail. A brighter sky strip shows in the small
// high lights. The curtains in the red wing are cool even in sunshine.
function glazing(k: Kit, o: Hole, curtain: Curtain, seed: number) {
  const { x, w, low, top, deep } = o
  const left = x - w / 2,
    right = x + w / 2
  const y = (low + top) / 2
  const z = -deep
  const h = top - low
  sheet(k, left, right, low, top, z, dark)
  if (h > 1.6) {
    const curtainTint = curtain === 'drawn' ? (seed % 2 ? 'glass:#c3cfd8' : 'glass:#b5c5cb') : 'glass:#9faeb7'
    collegeGlazing(k, x, y, z + 0.019, w - 0.13, h - 0.15, {
      style: 'sash',
      seed,
      rail: 0.26,
      curtain,
      curtainTint,
    })
    k.box(x, low + 0.27 * h, z + 0.032, w - 0.1, 0.069, 0.049, dark)
    sheet(k, left + 0.07, right - 0.07, low + 0.59 * h, low + 0.59 * h + 0.016, z + 0.04, '#85949b')
  } else {
    const tint = ['glass:#8c9da7', 'glass:#707f8c', 'glass:#637381'][Math.abs(seed) % 3]
    windowGlass(k, x, y, z + 0.011, w - 0.13, h - 0.15, 0, false, tint)
    if (h < 1) sheet(k, left + 0.065, right - 0.065, low + 0.075, low + 0.155, z + 0.023, 'glass:#a0b5c1')
  }
  // Folded liner at the outer edge of the metal sill and jamb.
  sheet(k, right - 0.04, right - 0.021, low + 0.03, top - 0.03, z + 0.04, '#757e80')
  k.box(x, low + 0.002, z / 2 + 0.03, w + 0.035, 0.052, deep + 0.09, dark)
  sheet(k, left - 0.014, right + 0.014, low - 0.025, low - 0.007, 0.085, 'metal:#a6b1b3')
}

function elevation(
  k: Kit,
  a: number,
  b: number,
  z: number,
  low: number,
  high: number,
  finish: Coat,
  lights: Light[]
) {
  const holes = lights.map(
    ([x, sill, w, h]): Hole => ({
      kind: 'window',
      x: x - a,
      low: sill,
      top: sill + h,
      w,
      lights: 1,
      deep: 0.135,
    })
  )
  k.at(a, 0, z, 0, () => {
    paintWall(k, {
      w: b - a,
      base: low,
      tops: [
        [0, high],
        [b - a, high],
      ],
      holes,
      phase: a,
      paint: () => finish,
      reveal: flat('#3e4142'),
      sills: 'street',
    })
    holes.forEach((o, i) => glazing(k, o, lights[i][4] ?? 'open', Math.round((o.x + a) * 29 + o.low * 5)))
  })
}

// Joints stop at the windows, including on the continuous blue-grey
// spandrel under the roof. No extra full faces over the openings.
function cladding(k: Kit, a: number, b: number, z: number, low: number, high: number, lights: Light[]) {
  elevation(k, a, b, z, low, high, blue, lights)
  const count = Math.round((b - a) / 1.04)
  for (let i = 1; i < count; i++) {
    const x = a + (i * (b - a)) / count
    const light = lights.find(([u, , w]) => Math.abs(u - x) < w / 2)
    sheet(k, x - 0.01, x + 0.01, low, light ? light[1] : high, z + 0.012, seam)
    if (light) sheet(k, x - 0.01, x + 0.01, light[1] + light[3], high, z + 0.012, seam)
  }
  for (let y = low + 0.49; y < high - 0.05; y += 0.49) {
    let from = a
    for (const [x, sill, w, h] of lights) {
      if (sill > y || sill + h < y) continue
      sheet(k, from, x - w / 2, y - 0.006, y + 0.006, z + 0.009, '#8399a6')
      from = x + w / 2
    }
    sheet(k, from, b, y - 0.006, y + 0.006, z + 0.009, '#8399a6')
  }
}

function sign(k: Kit) {
  const x = 10.21,
    y = 13.14
  const navy = '#17203e'
  k.box(x, y, front + 0.08, 2.39, 2.38, 0.153, navy)
  const line = (up: number, high: number, tracking: number, text: string) =>
    k.sign(x, y + up, front + 0.166, 2.14, high, text, 'transparent', '#fcfaf3', 0, {
      font: 'Georgia, serif',
      weight: 400,
      tracking,
      height: 0.95,
      pixelsPerMetre: 220,
      border: false,
      raised: true,
    })
  line(0.34, 0.62, 0.045, 'ABBEY')
  line(-0.15, 0.427, 0.12, 'COLLEGE')
  line(-0.53, 0.29, 0.26, 'CAMBRIDGE')
}

// Dark metal drip above a deep soffit. The flat decks extend back to
// the recessed fifth-storey line on the busway side.
function cap(k: Kit, a: number, b: number, z: number, y: number, back = -16.9, thickness = 0.234) {
  const base = y - thickness
  k.box((a + b) / 2, base + thickness / 2, (z + back) / 2, b - a, thickness, z - back, 'metal:#62686a')
  sheet(k, a, b, y - 0.031, y, z + 0.011, 'metal:#a0acb3')
  flashing(k, a, b, base - 0.056, base + 0.001, z - 0.62, z + 0.013, 'metal:#393f44')
}

// Preserve the line of upper rooms along the rear on each raised range.
function upper(k: Kit, l: number, r: number, z: number, high: number, finish: string) {
  const back = -16.8
  k.box((l + r) / 2, (high + 11.8) / 2, (z + back) / 2, r - l, high - 11.8, z - back, finish)
  const count = Math.max(1, Math.floor((r - l) / 3))
  k.at(r, 0, back, Math.PI, () => {
    for (let i = 0; i < count; i++) {
      const x = ((r - l) * (i + 0.5)) / count
      sheet(k, x - 0.61, x + 0.61, 12.51, 14.13, 0.018, dark)
      windowGlass(k, x, 13.32, 0.036, 1.08, 1.47, i + 4)
    }
  })
}

// Dark, closely spaced boards in the slot to the left of the sign.
// Opposite, the central lights have separate blue-grey spandrels and
// a short run of lowered blinds in the top window.
function stair(k: Kit) {
  k.box(10.21, (deck + eaves) / 2, front - 0.95, 4.14, eaves - deck, 1.9, white.tint)
  const boards = flat('#80543a')
  sheet(k, 7.39, 8.14, deck, 11.89, front - 0.21, '#342b27')
  for (let i = 0; i < 60; i++) {
    const y = deck + i * 0.152
    const light = i % 9 === 0 ? 1.22 : i % 5 === 0 ? 0.85 : 0.62
    panel(k, 7.39, 8.14, y, y + 0.128, front - 0.185, boards, 0, light, light * 0.39)
  }
  k.cyl(7.48, 7.32, front + 0.023, 0.063, 0.063, 9.14, 'metal:#727679', 7)
  sheet(k, 12.28, 13.39, deck, 11.89, front - 0.164, dark)
  for (let i = 0; i < 3; i++) {
    const y = 4.85 + 2.77 * i
    windowGlass(k, 12.835, y, front - 0.142, 0.97, 2.46, 0, false, 'glass:#727f89')
    sheet(k, 12.35, 13.32, y - 0.55, y - 0.49, front - 0.11, dark)
    sheet(k, 12.32, 13.35, y + 1.28, y + 1.46, front - 0.119, seam)
  }
  for (const x of [12.31, 13.36]) k.box(x, 7.33, front - 0.073, 0.032, 9.12, 0.132, 'metal:#778184')
  for (let i = 0; i < 5; i++) {
    const y = 12.61 + 0.19 * i
    sheet(k, 12.38, 13.22, y, y + 0.024, front - 0.104, '#899297')
  }
}

function redWing(k: Kit) {
  const left: Light[] = [],
    right: Light[] = []
  for (let i = 0; i < 3; i++) {
    const sill = 4.04 + 2.77 * i
    left.push([3.79, sill + 0.94, 1.07, 0.5], [5.84, sill, 1.08, 1.88, i ? 'parted' : 'drawn'])
    right.push([14.77, sill, 1.03, 1.88, i === 1 ? 'none' : 'drawn'], [16.84, sill + 0.94, 1.01, 0.5])
  }
  elevation(k, 2.18, 7.39, front, deck, 11.89, brick, left)
  elevation(k, 13.39, 18.4, front, deck, 11.89, brick, right)
  // Both returns have the same courses as the front. Continue the
  // right jamb to the dark stair glass alongside the sign.
  for (const [x, side] of [
    [2.18, -1],
    [7.39, 1],
    [13.39, -1],
    [18.4, 1],
  ]) {
    const run = x === 7.39 || x === 13.39 ? 0.24 : front - inset
    k.at(x, 0, front, (side * Math.PI) / 2, () =>
      panel(k, Math.min(0, side * run), Math.max(0, side * run), deck, 11.89, 0, brick, x)
    )
  }
  stair(k)
  upper(k, 2.18, 18.4, front - 0.23, soffit, blue.tint)
  for (const [x, side] of [
    [2.18, -1],
    [18.4, 1],
  ])
    k.at(x, 0, front, (side * Math.PI) / 2, () =>
      sheet(k, Math.min(0, side * 0.23), Math.max(0, side * 0.23), 11.89, soffit, 0, blue.tint)
    )
  cladding(k, 2.18, 8.14, front, 11.89, soffit, [
    [3.79, 13.29, 1.07, 0.5],
    [5.84, 12.35, 1.08, 1.88, 'parted'],
  ])
  cladding(k, 12.28, 18.4, front, 11.89, soffit, [
    [12.8, 12.42, 0.97, 1.31],
    [14.77, 12.35, 1.03, 1.88, 'parted'],
    [16.84, 13.29, 1.01, 0.5],
  ])
  for (const [a, b] of [
    [2.18, 8.14],
    [12.28, 18.4],
  ])
    flashing(k, a, b, 11.86, 11.91, front - 0.23, front + 0.04, '#dddeda')
  cap(k, 1.66, 8.43, front + 0.43, eaves)
  cap(k, 12, 18.79, front + 0.43, eaves)
  cap(k, 8.43, 12, -6.32, eaves)
  k.box(10.21, (eaves + 15.43) / 2, -6.95, 4.14, 15.43 - eaves, 5.1, blue.tint)
  for (const x of [9.18, 10.21, 11.24]) sheet(k, x - 0.012, x + 0.012, eaves, 15.43, front + 0.01, seam)
  cap(k, 7.87, 12.55, front + 0.51, 15.66, -9.61)
  sign(k)
}

// Pale continuous ribbons between the windows on the returns.
function ribbon(k: Kit, a: number, b: number, y: number) {
  sheet(k, a, b, y, y + 0.48, inset + 0.023, blue.tint)
  sheet(k, a, b, y - 0.024, y, inset + 0.021, seam)
  const count = Math.ceil((b - a) / 1.22)
  for (let i = 1; i < count; i++) {
    const x = a + ((b - a) * i) / count
    sheet(k, x - 0.011, x + 0.011, y, y + 0.48, inset + 0.038, seam)
  }
}

function rail(k: Kit, a: number, b: number, y: number, z: number, returning = false) {
  const count = Math.round((b - a) / 1.08)
  // The return shares its last upright with the front run.
  for (let i = 0; i < (returning ? count : count + 1); i++) {
    const x = a + ((b - a) * i) / count
    k.box(x, y + 0.47, z, 0.037, 0.94, 0.036, 'metal:#94999b')
    k.box(x, y + 0.68, z + 0.026, 0.19, 0.042, 0.048, 'metal:#acb0b3')
  }
  k.box((a + b) / 2, y + 0.93, z, b - a, 0.04, 0.05, 'metal:#666a6d')
  sheet(k, a, b, y + 0.11, y + 0.91, z, 'plateGlass:#bbcbd0')
}

function wings(k: Kit, start: number) {
  const lights: Light[] = []
  for (const sill of [4, 6.8]) {
    lights.push([-2.6, sill + 0.37, 1.12, 1.45], [0.52, sill, 1.09, 1.87])
    ribbon(k, -2.04, -0.025, sill + 0.78)
  }
  elevation(k, start, 2.18, inset, deck, 9.16, white, lights)
  cladding(k, start, 2.18, inset, 9.16, 11.82, [
    [-2.6, 9.97, 1.12, 1.45],
    [0.52, 9.6, 1.09, 1.87, 'drawn'],
  ])
  cap(k, start - 0.34, 2.18, inset + 0.46, 12.06, inset - 0.29)
  rail(k, start + 0.78, 2.18, 12, inset - 0.22)
  // The central band is at a lower level on the north return.
  for (let i = 0; i < 3; i++) {
    const sill = 4.15 + 2.77 * i
    const row: Light[] = [
      [19.94, sill, 1.05, 1.82, i === 1 ? 'none' : 'drawn'],
      [23.11, sill + 0.4, 0.88, 1.42],
      [25.21, sill + 0.4, 0.88, 1.42],
      [28.28, sill, 0.99, 1.82, 'parted'],
    ]
    if (i === 1) cladding(k, 18.4, 29.55, inset, 6.49, 9.13, row)
    else {
      elevation(k, 18.4, 29.55, inset, i ? 9.13 : deck, i ? 11.95 : 6.49, white, row)
      ribbon(k, 20.465, 22.67, sill + 0.82)
      ribbon(k, 23.55, 24.77, sill + 0.82)
      ribbon(k, 25.65, 27.785, sill + 0.82)
    }
  }
  flashing(k, 18.4, 23.84, 11.91, 12.02, inset - 0.12, inset + 0.055, seam)
  rail(k, 18.4, 23.84, 11.97, inset - 0.25)
  upper(k, 23.84, 29.55, inset - 0.2, 14.93, white.tint)
  k.at(23.84, 0, inset, -Math.PI / 2, () => sheet(k, -0.2, 0, 11.95, 14.93, 0, white.tint))
  elevation(k, 23.84, 29.55, inset, 11.95, 14.93, white, [
    [25.21, 12.86, 0.88, 1.42],
    [28.28, 12.47, 0.99, 1.82, 'parted'],
  ])
  ribbon(k, 25.65, 27.785, 13.29)
  cap(k, 23.79, 29.55, inset + 0.07, 15.04, -16.9, 0.12)
  rail(k, 23.91, 29.12, 15.02, inset - 0.06)
  k.at(23.91, 0, inset - 0.06, -Math.PI / 2, () => rail(k, -7.4, 0, 15.02, 0, true))
}

// EA roof step to about 17.5 m at the north end. Only its southern
// return is in the photograph. Continue the grey upper panels and
// the existing window rhythm out of frame, short of the party wall.
function north(k: Kit, turn: number) {
  k.box((29.55 + turn) / 2, (deck + 11.82) / 2, -5.33, turn - 29.55, 11.82 - deck, 1.86, brick.tint)
  k.at(turn, 0, 0, -Math.PI / 2, () => panel(k, front, 0, deck, 11.95, 0, brick))
  upper(k, 29.55, 47.5, front, 14.65, brick.tint)
  upper(k, 47.5, 49.7, front, 14.65, blue.tint)
  k.box(38.525, 15.93, -10.6, 17.95, 2.62, 12.4, blue.tint)
  k.at(29.55, 0, front, -Math.PI / 2, () => {
    for (let x = -1.04; x > -12.39; x -= 1.04) sheet(k, x - 0.01, x + 0.01, 14.65, 17.24, 0.01, seam)
    for (let y = 15.1; y < 17.24; y += 0.48) sheet(k, -12.4, 0, y, y + 0.008, 0.011, '#8499a3')
  })
  cap(k, 29.28, 47.75, front + 0.4, 17.47)
  cap(k, 47.5, 49.73, front + 0.07, 14.79)
  for (let i = 0; i < 6; i++) {
    const x = 31.04 + 2.99 * i
    for (const sill of [12.37, 15.11]) {
      sheet(k, x - 0.54, x + 0.54, sill, sill + 1.79, front + 0.02, dark)
      windowGlass(k, x, sill + 0.9, front + 0.046, 0.95, 1.65, i + Math.round(sill))
    }
    k.at(x, 0, -16.8, Math.PI, () => {
      sheet(k, -0.54, 0.54, 15.11, 16.9, 0.02, dark)
      windowGlass(k, 0, 16.01, 0.046, 0.95, 1.65, i)
    })
  }
}

function undercroft(k: Kit, { corner, turn, end }: ReturnType<typeof shell>) {
  // The screened entrance projects to the old boundary on the left.
  // The right wing is carried over a dark, railed court. The front
  // boundary, low wall, planting and rail are in purbeckGarden.
  k.tri([corner[0], deck, inset], [0, deck, 0], [end, deck, 0], '#494b4a')
  k.tri([corner[0], deck, inset], [end, deck, 0], [end, deck, inset], '#494b4a')
  const back = inset - 2
  k.at(end, 0, 0, Math.PI / 2, () => sheet(k, 0, -back, -0.7, deck, 0, '#282927'))
  sheet(k, end, 30, -0.7, deck, back, '#141618')
  // Return at the last railing upright, leaving all three columns
  // visible in front of the rear wall. Keep the soffit inside the skin.
  k.box((30 + turn) / 2, (deck - 0.7) / 2, back / 2, turn - 30, deck + 0.7, -back, '#433e39')
  for (const [left, right, z] of [
    [end, 18.4, front],
    [18.4, 29.55, inset],
    [29.55, 30, front],
  ])
    k.box(
      (left + right) / 2,
      deck + 0.04,
      (back + z - 0.02) / 2,
      right - left,
      0.08,
      z - back - 0.02,
      '#37393a'
    )
  for (const [x, z] of [
    [18.13, -4.82],
    [23.88, -6.22],
    [27.01, -6.22],
  ]) {
    k.cyl(x, 1.01, z, 0.13, 0.13, 3.52, 'castConcrete:#e0ddcf', 8)
    k.box(x - 1.36, deck - 0.156, z - 0.04, 1.28, 0.03, 0.05, '#c7caca')
  }
}

function residence(k: Kit, site: Feature) {
  const plan = blockPlans.get(site.id)!
  const edges = shell(k, plan)
  const { x, z, dx, dz } = plan.frame
  k.at(x, 0, z, Math.atan2(-dz, dx), () => {
    later(k, () => undercroft(k, edges))
    later(k, () => redWing(k))
    later(k, () => wings(k, edges.corner[0]))
    later(k, () => north(k, edges.turn))
  })
}

export default { homes: { w650348233: residence } } satisfies Place
