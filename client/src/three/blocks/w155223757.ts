import type { Kit } from '../kit'
import { diaper, oxblood, pointed, russet, terra, tiles, tracery } from '../regional/girtonJoinery'
import { sheet, walls } from '../regional/placeParts'
import { hole, level, pierced, quad } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Paul Waterhouse's Dining Hall above the lower walk of Cloister Court.
// The principal room spans the six bays on edge 13. The irregular footprint
// below it includes both the Eliza Baker arcade and the western flue.
// https://historicengland.org.uk/listing/the-list/list-entry/1331334
// https://www.girton.cam.ac.uk/news/cloister-court-plaque
const plinth = 3.67,
  eaves = 9.34,
  peak = 16.1,
  half = 7.94

function fleche(k: Kit) {
  const lead = 'metal:#616565'
  k.cyl(0, 15.82, 0, 0.86, 0.95, 2.77, russet, 8)
  k.cyl(0, 17.72, 0, 0.73, 0.78, 1.38, '#302e2d', 8)
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0, ((i + 0.5) * Math.PI) / 4, () => k.box(0, 17.75, 0.723, 0.078, 1.36, 0.1, lead))
  for (let j = 0; j <= 6; j++) k.cyl(0, 17.09 + j * 0.205, 0, 0.77, 0.865, 0.11, lead, 8)
  k.cyl(0, 18.69, 0, 0.636, 1.006, 0.648, lead, 8)
  k.cyl(0, 20.48, 0, 0.067, 0.636, 2.932, 'metal:#798081', 8)
  k.cyl(0, 22.28, 0, 0.025, 0.042, 1.19, lead, 6)
  k.box(0, 22.53, 0, 0.48, 0.06, 0.05, 'metal:#c7ae65')
}

function flue(k: Kit) {
  k.cyl(0, 10.84, 0.51, 1.1, 1.23, 14.66, diaper, 8)
  k.cyl(0, 18.76, 0.51, 1.08, 1.13, 1.21, terra, 8)
  for (const y of [6.25, 8.64, 11.65, 13.48, 16.84, 18.2, 19.33])
    k.cyl(0, y, 0.51, 1.226, 1.237, 0.21, y > 18 ? oxblood : terra, 8)
  for (let i = 0; i < 8; i++)
    k.at(0, 0, 0.51, ((i + 0.5) * Math.PI) / 4, () => k.box(0, 18.9, 1.023, 0.19, 0.43, 0.085, '#513534'))
  k.cyl(0, 19.63, 0.51, 0.851, 1.12, 0.49, 'metal:#6a7379', 8)
}

// The east window head is near 10.85 m in both the 2014 oblique and
// 2018 frontal photographs. A shallow reveal keeps the lights visible
// at the acute angle from Cloister Court.
function eastWindow(k: Kit) {
  pointed(k, 0, 8.51, 4.81, 2.61, oxblood, 0.111, 0.073, false)
  for (let i = -2; i <= 2; i++) {
    const x = i * 0.868,
      y = 10.32 - 0.272 * i * i
    k.box(x, 8.427, 0.013, 0.857, 0.093, 0.134, oxblood)
    k.box(x, 6.511, 0.009, 0.861, 0.085, 0.111, oxblood)
    k.cyl(x, y, -0.006, 0.177, 0.177, 0.068, terra, 8, Math.PI / 2)
    for (let j = 0; j < 4; j++) {
      const a = (j * Math.PI) / 2
      k.cyl(
        x + 0.086 * Math.cos(a),
        y + 0.086 * Math.sin(a),
        0.037,
        0.061,
        0.061,
        0.027,
        'glass:#413d4e',
        6,
        Math.PI / 2
      )
    }
  }
}

// Cut the masonry right up to the sloping verges.
function gable(k: Kit, east: boolean) {
  const trim = east ? russet : diaper,
    b = east ? 3.03 : 5.52,
    c = peak - ((peak - eaves) * b) / half
  const openings = east
    ? [hole(0, 4.34, 4.03, 6.82, 0.132)]
    : [-1, 1].map((s) => hole(3.56 * s, 3.43, 4.04, 6.67, 0.28))
  pierced(k, [-b, b], [plinth, c], openings, trim)
  for (const [i, g] of openings.entries()) tracery(k, g, east ? 5 : 3, east ? 2.34 : 1.85, 13 * i + 3, trim)
  if (east) eastWindow(k)
  sheet(
    k,
    [
      [-b, c, 0],
      [b, c, 0],
      [0, peak, 0],
    ],
    trim
  )
  for (const s of [-1, 1]) {
    const l = s > 0 ? b : -half,
      r = s > 0 ? half : -b
    sheet(
      k,
      [
        [l, plinth, 0],
        [r, plinth, 0],
        [r, s > 0 ? eaves : c, 0],
        [l, s > 0 ? c : eaves, 0],
      ],
      trim
    )
    const pitch = Math.atan2(peak - eaves, half)
    k.box(
      (s * half) / 2,
      (peak + eaves) / 2,
      0.104,
      Math.hypot(half, peak - eaves) + 0.38,
      0.29,
      0.28,
      terra,
      0,
      0,
      -s * pitch
    )
    for (const y of [5.95, 8.42, 11.25, 13.12]) {
      const inner = y > (east ? 11.2 : 12) ? 0 : east ? 2.48 : 5.46
      const outer = half * Math.min(1, (peak - y) / (peak - eaves))
      if (outer > inner) k.box((s * (inner + outer)) / 2, y, 0.039, outer - inner, 0.203, 0.104, terra)
    }
  }
  quad(k, -0.26, 0.26, 13.22, 14.17, 0.022, '#352f2e')
  pointed(k, 0, 13.97, 0.54, 0.31, terra, 0.114)
  if (!east) flue(k)
}

function gallery(k: Kit, w: number, base: number) {
  const step = w / 3
  const arches = [-1, 0, 1].map((i) => hole(i * step, step - 0.43, base, 2.85 - base, 0.56))
  pierced(k, [-w / 2, w / 2], [base, plinth], arches, diaper)
  for (const g of arches) {
    quad(k, g.l, g.r, g.y, g.Y, -0.56, '#2f2622')
    for (let i = 0; i < 6; i++)
      quad(
        k,
        g.l + (i * (g.r - g.l)) / 6,
        g.l + ((i + 0.97) * (g.r - g.l)) / 6,
        0.25,
        2.81,
        -0.52,
        'weatheredOak:#392d29'
      )
    pointed(k, (g.l + g.r) / 2, 2.19, g.r - g.l, 0.66, 'stone:#d4ad92', 0.163)
    for (const x of [g.l, g.r]) k.box(x, 1.09, 0.037, 0.174, 2.21, 0.265, 'stone:#d4ad92')
  }
  k.box(0, 3.61, 0.054, w + 0.22, 0.201, 0.31, 'stone:#b7a080')
}

function upperHall(k: Kit, w: number) {
  const step = w / 6,
    run = w / 2
  const openings = Array.from({ length: 6 }, (_, i) => hole((i - 2.5) * step, 3.05, 4.27, 4.09, 0.24))
  pierced(k, [-run, run], [plinth, eaves], openings, russet)
  for (const [i, g] of openings.entries()) tracery(k, g, 3, 0.93, 19 + i * 7)
  for (let i = 0; i <= 6; i++) {
    const x = (i - 3) * step
    k.box(x, 5.69, 0.13, 0.52, 4, 0.33, diaper)
    // Raking buttresses land over the parapet, clear of the covered walk.
    k.box(x, 5.87, 1.39, 0.51, 4.33, 0.62, diaper, -0.691)
    k.box(x, 6.14, 1.56, 0.613, 4.29, 0.106, terra, -0.691)
    k.box(x, 4.31, 2.72, 0.833, 1.38, 0.78, russet)
    k.box(x, 4.96, 2.79, 0.912, 0.159, 0.82, terra, 0.27)
  }
  k.at(0, 0, -half, 0, () => {
    k.at(0, 0, -half, Math.PI, () => quad(k, -run, run, plinth, eaves, 0, russet))
    for (const s of [-1, 1]) {
      k.at(s * run, 0, 0, (s * Math.PI) / 2, () => gable(k, s > 0))
      const z = s * (half + 0.19),
        y = eaves - 0.16
      sheet(
        k,
        [
          [-s * run, y, z],
          [s * run, y, z],
          [s * run, peak, 0],
          [-s * run, peak, 0],
        ],
        tiles
      )
      k.box(0, y, z, w + 0.15, 0.16, 0.145, 'metal:#51483f')
    }
    k.rod(-run, peak, 0, run, peak, 0, 0.114, terra, 8)
    fleche(k)
  })
}

export default {
  id: 'w155223757',
  name: 'Girton College Dining Hall',
  partOf: 'w155223719',
  view: [-2292, -2733, -2278.95, -2753.75, 8.4],
  eaves,
  roofRise: peak - eaves,
  mass(k, site) {
    walls(k, site, plinth, ({ w }, base, i) => {
      if (i === 2) return gallery(k, w, base)
      quad(k, -w / 2, w / 2, base, plinth, 0, russet)
      if (i === 13) upperHall(k, w)
    })
    level(k, site.points, plinth, 'metal:#777274')
    return true
  },
} satisfies BuildingDetail
