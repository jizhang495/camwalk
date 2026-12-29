import { buildingLevel } from '../foundations'
import type { Kit } from '../kit'
import { sheet as roof } from '../regional/placeParts'
import { masonry, opening, panel, sheet, type Point } from './botolphMasonry'
import { arch, pediment } from './clareOldCourt'
import { collegeGlazing } from './collegeGlazing'

// Colin Smith, 6 June 2021, CC BY-SA 2.0, looking north from the sundial.
// https://www.geograph.org.uk/photo/6885212
// Coordinates run east from the middle arch on the quadrangle side.
// Widths are estimates within the three mapped walls. The gate end of
// each vault is narrower and lower than the opening onto the court.
export const courtPitch = 3.96,
  courtRadius = 1.63,
  courtSpring = 3.56,
  courtLintel = 5.61
const edge = 1.5 * courtPitch
// The red dressings retain some dark headers. Keep the cooler lime
// joints, darkened cornice and warm stone bands distinct in sun.
export const courtBrick = 'mixedStock:#a7978d:#a3947e:0.58'
const stone = 'portland:#c9b08e'
const red = 'mixedStock:#c78c76:#a28f77:0.61'
const trim = 'portland:#b29975'
const worn = 'portland:#8a775d'
const drip = 'portland:#645744'
const lead = 'metal:#635d59'
const timber = '#eee9df'
const clay = 'plainClay:#a4684e'
const sides = [-1, 1]

/** Recessed inner order and two rolls on the open end of the vault. */
function mouth(k: Kit, x: number) {
  const at = (i: number, r: number, z: number): Point => {
    const a = (Math.PI * i) / 26
    return [x + r * Math.cos(a), courtSpring + r * Math.sin(a), z]
  }
  const profile: [number, number, string][] = [
    [0, 0, worn],
    [0, 0.081, drip],
    [0.073, 0.087, worn],
    [0.103, 0.14, trim],
    [0.15, 0.14, stone],
    [0.18, 0.105, drip],
    [0.228, 0.178, worn],
    [0.316, 0.178, trim],
    [0.316, 0, worn],
  ]
  for (let i = 0; i < 26; i++) {
    for (let j = 1; j < profile.length; j++) {
      const [r, z] = profile[j - 1]
      const [s, d, face] = profile[j]
      sheet(
        k,
        at(i, courtRadius + r, z),
        at(i, courtRadius + s, d),
        at(i + 1, courtRadius + s, d),
        at(i + 1, courtRadius + r, z),
        face
      )
    }
    if (i % 2 === 1)
      k.rod(...at(i, courtRadius + 0.225, 0.184), ...at(i, courtRadius + 0.316, 0.184), 0.011, drip, 4)
  }
  k.box(x, courtSpring + courtRadius + 0.161, 0.125, 0.21, 0.358, 0.25, worn)
}

/** Banded red piers below and narrower buttresses between the lights. */
function buttress(k: Kit, x: number) {
  const w = courtPitch - 2 * courtRadius
  k.box(x, 2.74, 0.085, w, 5.84, 0.36, courtBrick)
  k.box(x, 2.79, 0.266, w - 0.24, 5.58, 0.13, red)
  for (const y of [0.36, 1.31, 2.27, 3.22, 4.2, 5.43])
    k.box(x, y, 0.19, w + 0.12, y < 0.4 ? 0.62 : 0.19, 0.36, worn)
  k.box(x, 5.8, 0.23, 0.88, 0.55, 0.64, stone)
  k.box(x, 6.19, 0.31, 1.02, 0.19, 0.65, worn)
  k.box(x, 8.56, 0.4, 0.63, 4.6, 0.48, courtBrick)
  panel(k, x, 8.56, 0.654, 0.396, 4.6, red, 0.97, 0.71)
  for (const y of [6.78, 8.94, 10.23]) k.box(x, y, 0.43, 0.71, 0.15, 0.54, stone)
  for (const y of [7.29, 10.98]) {
    k.box(x, y, 0.43, 0.7, 0.47, 0.57, trim)
    k.box(x, y + 0.192, 0.47, 0.732, 0.061, 0.6, drip)
    k.box(x, y + 0.29, 0.47, 0.76, 0.16, 0.65, worn)
    k.box(x, y + 0.45, 0.398, 0.72, 0.11, 0.6, drip, 0.57)
  }
  pediment(k, x, 10.35, 0.642, 0.66, 0.2, trim)
}

// The dark recess between the stone lips is visible even at lawn distance.
function hood(k: Kit, x: number, round: boolean) {
  if (round) {
    arch(k, x, 13.28, 0.219, 1.696, 0.536, 0.114, drip, worn, false, 0.266)
    arch(k, x, 13.297, 0.24, 1.49, 0.351, 0.069, worn, trim)
  } else {
    pediment(k, x, 13.28, 0.168, 3.5, 0.57, worn)
    pediment(k, x, 13.305, 0.197, 2.71, 0.353, drip)
    k.tri([x - 1.094, 13.33, 0.228], [x + 1.094, 13.33, 0.228], [x, 13.606, 0.228], worn)
  }
  k.box(x, 13.275, 0.144, 3.64, 0.07, 0.43, trim)
  k.box(x, 13.203, 0.098, 3.68, 0.079, 0.49, lead)
}

/** A four-light library window, with two broad transoms and arched upper panes. */
function libraryWindow(k: Kit, x: number, round: boolean) {
  const low = 6.98,
    high = 12.2,
    middle = (low + high) / 2
  for (let i = -2; i < 2; i++) {
    const u = x + (i + 0.5) * 0.696
    collegeGlazing(k, u, middle, -0.137, 0.697, high - low, {
      style: 'leaded',
      seed: Math.round(17 * x) + i,
      cols: 2,
      rows: 18,
      skyRows: 11 + (i % 2),
    })
    arch(k, u, high - 0.24, -0.09, 0.29, 0.16, 0.067, 'glass:#8c9593', worn, false, 0.06)
  }
  for (let i = -2; i <= 2; i++) {
    const u = x + i * 0.696
    const w = i % 2 ? 0.095 : i === 0 ? 0.221 : 0.17
    k.box(u, middle, -0.026, w, high - low + 0.1, 0.26, trim)
    if (!(i % 2)) k.box(u, middle, 0.107, w - 0.062, high - low + 0.107, 0.056, stone)
  }
  for (const y of [8.72, 10.46]) k.box(x, y, -0.037, 2.79, 0.112, 0.23, trim)
  k.box(x, 6.72, 0.013, 3.07, 0.48, 0.24, stone)
  k.box(x, 6.511, 0.117, 3.087, 0.082, 0.105, worn)
  k.box(x, 6.912, 0.136, 0.213, 0.403, 0.092, trim)
  k.box(x, 6.97, 0.04, 3.1, 0.09, 0.29, trim)
  k.box(x, 12.25, 0.024, 3.1, 0.146, 0.26, stone)
  hood(k, x, round)
}

/** The flat court elevation runs across the two museum party lines. */
function wall(k: Kit, left: number, right: number, centres: number[]) {
  const end = centres.length === 1
  const mid = (left + right) / 2,
    width = right - left
  const lower = end ? [centres[0] - 0.89, centres[0] + 0.89] : []
  const openings = [
    ...centres.map((x) => opening(x - mid, 2.8, 6.98, 12.2, 0.14)),
    ...lower.map((x) => opening(x - mid, 1.05, 2.1, 4.85, 0.14)),
  ]
  k.at(mid, 0, 0.27, 0, () => masonry(k, width, end ? -0.26 : courtLintel, 14.75, courtBrick, openings, worn))
  k.at(0, 0, 0.27, 0, () => {
    for (const x of centres) libraryWindow(k, x, x === 0 || end)
    for (const x of lower) {
      collegeGlazing(k, x, 3.475, -0.134, 1.05, 2.75, {
        style: 'leaded',
        seed: 3,
        cols: 4,
        rows: 9,
        skyRows: 0,
      })
      for (const s of [-1, 0, 1]) k.box(x + s * 0.528, 3.475, -0.014, 0.102, 2.81, 0.265, stone)
      for (const y of [2.08, 3.56, 4.88]) k.box(x, y, 0.01, 1.18, 0.104, 0.308, stone)
    }
    if (end) for (const y of [0.36, 1.73, 5.02]) k.box(mid, y, -0.03, width, 0.164, 0.213, stone)
    for (const [y, h, d, tint] of [
      [5.69, 0.16, 0.68, worn],
      [5.868, 0.073, 0.341, drip],
      [6.01, 0.47, 0.32, trim],
      [6.195, 0.076, 0.38, worn],
      [6.31, 0.13, 0.48, lead],
      [12.4, 0.081, 0.37, trim],
      [12.56, 0.27, 0.26, trim],
      [12.765, 0.14, 0.28, drip],
      [12.95, 0.18, 0.4, trim],
      [13.08, 0.092, 0.51, worn],
      [14.69, 0.13, 0.39, lead],
    ] as const)
      k.box(mid, y, 0.05, width, h, d, tint)
  })
}

// Start every dormer at the tile edge. Its panes sit 17 mm forward
// of even the steeper apron over the Sedgwick return.
const eaveZ = 0.55
function dormer(k: Kit, x: number, round: boolean) {
  k.box(x, 15.46, -1.05, 1.53, 1.59, 2.12, lead)
  panel(k, x, 15.47, 0.017, 1.46, 1.51, 'glass:#85939b')
  for (const u of [-0.72, 0, 0.72]) k.box(x + u, 15.49, 0.071, 0.107, 1.57, 0.141, timber)
  for (const y of [14.75, 15.46, 16.22]) k.box(x, y, 0.093, 1.59, 0.106, 0.164, timber)
  if (round) arch(k, x, 16.3, 0.095, 0.764, 0.56, 0.109, timber, timber, false, 2.35)
  else {
    pediment(k, x, 16.29, 0.097, 1.69, 0.59, timber)
    for (const s of sides) k.box(x + s * 0.417, 16.58, -1.04, 1.071, 0.093, 2.41, lead, 0, 0, -s * 0.61)
  }
}

// One casing on the ridge. Both faces read the same approximate time in
// their own outward-facing coordinates. Keep the dark, gilt street dial.
function belfry(k: Kit, h: number) {
  const copper = 'metal:#75a79c'
  const minute = 21
  const hour = 11 + minute / 60
  k.at(0, h + 4.28, -3.99, 0, () => {
    k.box(0, -0.61, 0, 1.66, 2.81, 2.22, copper)
    k.box(0, 1.46, 0, 1.54, 1.31, 2.06, 'metal:#434345')
    for (const y of [0.82, 2.07]) k.box(0, y, 0, 1.86, 0.124, 2.45, timber)
    for (const side of sides) {
      const court = side > 0
      const hands = court ? lead : 'metal:#deb469'
      k.at(0, 0, side * 1.11, court ? 0 : Math.PI, () => {
        if (court) panel(k, 0, 0, 0.016, 1.56, 1.48, timber)
        k.cyl(0, 0, 0.041, 0.718, 0.718, 0.044, lead, 32, Math.PI / 2)
        k.cyl(0, 0, 0.073, 0.665, 0.665, 0.035, court ? '#e7d8b6' : 'metal:#28282b', 32, Math.PI / 2)
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI) / 6
          k.box(0.56 * Math.sin(a), 0.56 * Math.cos(a), 0.101, 0.061, 0.162, 0.026, hands, 0, 0, -a)
        }
        for (const [a, r, d] of [
          [(minute * Math.PI) / 30, 0.533, 0.034],
          [(hour * Math.PI) / 6, 0.37, 0.047],
        ])
          k.rod(0, 0, 0.122, r * Math.sin(a), r * Math.cos(a), 0.122, d, hands)
        for (const u of [-0.75, -0.25, 0.25, 0.75]) k.box(u, 1.44, 0.011, 0.108, 1.21, 0.138, timber)
        for (let i = 0; i < 9; i++) k.box(0, 0.91 + i * 0.13, -0.036, 1.5, 0.045, 0.102, timber, 0.37)
        pediment(k, 0, 2.13, 0.046, 1.72, 0.338, timber)
      })
      k.box(side * 0.44, 2.304, 0, 0.954, 0.079, 2.31, copper, 0, 0, -side * 0.374)
    }
    k.box(0, 2.756, 0, 1.17, 0.987, 1.27, timber)
    for (const y of [2.77, 3.24]) k.box(0, y, 0, 1.265, 0.088, 1.363, copper)
    k.cyl(0, 4.03, 0, 0.023, 0.065, 1.52, lead, 6)
    k.ball(0, 4.23, 0, 0.091, 0.151, 0.091, lead)
  })
}

export function courtFront(k: Kit, h: number) {
  for (const x of [-courtPitch, 0, courtPitch]) mouth(k, x)
  for (const s of sides) {
    buttress(k, (s * courtPitch) / 2)
    buttress(k, s * edge)
  }
  wall(k, -edge, edge, [-4.16, 0, 4.16])
  roof(
    k,
    [
      [-edge, 14.75, eaveZ],
      [edge, 14.75, eaveZ],
      [edge, h + 4, -3.99],
      [-edge, h + 4, -3.99],
    ],
    clay
  )
  for (const x of [-4.16, 0, 4.16]) k.at(x, 0, eaveZ, 0, () => dormer(k, 0, x === 0))
  belfry(k, h)
}

// The end lights and banded stacks sit on the two neighbouring museums.
// Use their own floors in isolation, the library datum in the whole court.
export function courtEnd(k: Kit, side: -1 | 1) {
  const east = side > 0
  const id = east ? 'w40900608' : 'w28343062'
  const lift = k.scope === 'district' ? buildingLevel('w131636315') - buildingLevel(id) : 0
  k.at(269.4775, lift, 123.2578, Math.atan2(4.54, 10.57), () => {
    const l = east ? edge : -11.48,
      r = east ? 12.26 : -edge
    const x = side * 8.63
    wall(k, l, r, [x])
    // The eastern lab rises above the western museum. Fold the tile
    // apron back over its higher wall cap, retaining the surveyed roof.
    const pitch = (y: number, z: number, top: number, back: number) =>
      roof(
        k,
        [
          [l, y, z],
          [r, y, z],
          [r, top, back],
          [l, top, back],
        ],
        clay
      )
    if (east) {
      const top = 16.55 - lift
      pitch(14.75, eaveZ, top, 0.11)
      pitch(top, 0.11, 19.1, -3.99)
      for (const u of [l, r]) k.tri([u, 14.75, eaveZ], [u, top, 0.11], [u, 19.1, -3.99], red)
    } else pitch(14.75, eaveZ, 19.1, -3.99)
    k.at(x, 0, eaveZ, 0, () => dormer(k, 0, true))
    const stack = side * 10.98
    k.box(stack, 18.9, -2.97, 0.956, 5.82, 2.14, red)
    for (const y of [17.16, 18.29, 19.42, 20.55, 21.68]) k.box(stack, y, -2.97, 1.012, 0.14, 2.18, stone)
    k.box(stack, 21.83, -2.97, 1.147, 0.157, 2.29, worn)
    k.cyl(side * 6.8, 13.72, 0.33, 0.228, 0.228, 0.156, red, 14, Math.PI / 2)
    k.cyl(side * 6.8, 13.72, 0.415, 0.155, 0.155, 0.026, '#312928', 14, Math.PI / 2)
    k.rod(side * 6.8, 13.65, 0.457, side * 6.8, 11.78, 0.457, 0.049, lead, 7)
    k.rod(side * 6.8, 11.78, 0.457, side * 6.15, 11.36, 0.457, 0.049, lead, 7)
    k.box(side * 6.8, 11.91, 0.374, 0.12, 0.075, 0.267, lead)
  })
}

/** Banded inner corner between the library and the Sedgwick range. */
export function corner(k: Kit, w: number, h: number) {
  k.box(0, h / 2, 0.029, w, h, 0.12, courtBrick)
  for (const y of [0.45, 1.73, 3.48, 5.02, 6.14, 8.77, 10.41, 12.6, 14.65])
    k.box(0, y, 0.08, w + 0.19, 0.185, 0.214, stone)
}

// A shallow projecting bay turns the corner. Stop before the second of
// the six laboratory bays and retain the existing long frontage and door.
export function sedgwickReturn(k: Kit, w: number, h: number) {
  const width = w / 6
  k.at((width - w) / 2, 0, 0.474, 0, () => {
    k.box(0, h / 2, -0.261, width, h, 0.316, courtBrick)
    const openings = [opening(0.219, 2.02, 1.08, 3.73, 0.092), opening(0.219, 1.67, 5.43, 10.13, 0.092)]
    for (const s of sides) openings.push(opening(s * 0.75, 0.937, 10.99, 14.58, 0.092))
    masonry(k, width, -0.16, h, courtBrick, openings, worn)
    const iron = 'metal:#393735'
    for (const { x, w, sill, head } of openings) {
      const y = (sill + head) / 2
      collegeGlazing(k, x, y, -0.087, w, head - sill, {
        style: 'leaded',
        seed: 3,
        rows: 7,
        cols: 4,
        skyRows: sill < 5 ? 0 : 4,
      })
      for (const side of sides) k.box(x + side * (w / 2 + 0.063), y, 0.045, 0.15, head - sill, 0.203, trim)
      k.box(x, y, 0, 0.057, head - sill, 0.169, iron)
      k.box(x, y + 0.427, 0, w, 0.066, 0.177, iron)
      for (const v of [sill, head]) k.box(x, v, 0.026, w + 0.374, 0.152, 0.315, stone)
    }
    arch(k, 0.219, 3.73, 0.061, 1.016, 0.969, 0.186, 'glass:#524f45', trim, true, 0.115)
    for (const a of [0.74, Math.PI / 2, Math.PI - 0.74])
      k.rod(0.219, 3.73, 0.105, 0.219 + Math.cos(a), 3.73 + 0.956 * Math.sin(a), 0.105, 0.023, iron, 5)
    for (const s of sides) {
      k.box(s * (width / 2 - 0.038), h / 2, -0.209, 0.081, h, 0.421, courtBrick)
      const run = width / 2 - 1.08 - s * 0.219
      for (const y of [1.72, 2.65, 3.48]) k.box((s * (width - run)) / 2, y, -0.257, run, 0.174, 0.65, worn)
    }
    for (const y of [0.65, 5.039, 10.614, 14.99, h - 0.17]) k.box(0, y, -0.138, width + 0.09, 0.174, 0.65, trim)
  })
}

/** Small segmental hood over the dark door at mapped node n1448453427. */
export function museumDoor(k: Kit) {
  k.at(258.3, 0, 133.89, Math.atan2(1.61, 3.44), () => {
    k.box(0, 1.53, 0.067, 1.74, 3.41, 0.204, 'matte:#483129')
    for (const s of sides) {
      k.box(s * 0.455, 1.59, 0.179, 0.731, 2.94, 0.058, 'matte:#392923')
      k.box(s * 1.016, 1.53, 0.192, 0.272, 3.41, 0.46, worn)
      k.box(s * 1.016, 3.17, 0.241, 0.438, 0.197, 0.58, stone)
      k.ball(s * 0.086, 1.235, 0.21, 0.042, 0.046, 0.09, lead)
    }
    k.box(0, 3.486, 0.185, 2.51, 0.45, 0.542, worn)
    k.box(0, 3.81, 0.241, 2.92, 0.21, 0.682, stone)
    arch(k, 0, 3.923, 0.471, 1.357, 0.59, 0.135, worn, stone, false, 0.562)
  })
}
