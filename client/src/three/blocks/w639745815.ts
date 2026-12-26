import type { Kit } from '../kit'
import { coat } from '../regional/homeFinish'
import { lid } from '../regional/forumFrame'
import { elevation, masonry, opening, panel, type Opening } from './botolphMasonry'
import { casementDormer, clipsham, copedGable, iron, roofStrip } from './boundsMasonry'
import type { BuildingDetail } from './types'

// BB&C's east front, 30 October 2017. Two red brick ranges and a glazed stair.
// https://commons.wikimedia.org/wiki/File:Woolf_Institute_Building.jpg
// Revised scheme, 6 August 2014, sections 2.3–4 and 6.4–6.6.
// https://democracy.cambridge.gov.uk/documents/s25349/14-0922-FUL%20planning%20report%20-%20Westminster.pdf
const brick = coat('brick:#a45942').tint,
  tile = coat('plain:#574e47').tint
const bronze = 'metal:#403a39',
  glass = 'glass:#465360'
const eave = 7.52,
  crest = 11.7,
  course = 3.56,
  upper = 3.92

function light(k: Kit, o: Opening, count: number, louvres = false) {
  const { x, w, sill, head, depth } = o
  const y = (sill + head) / 2,
    h = head - sill
  panel(k, x, y, -depth, w, h, y > 4 ? 'glass:#52606a' : glass, 1, 0.56)
  for (let i = 0; i <= count; i++) {
    const u = x + (w - 0.08) * (i / count - 0.5)
    k.box(u, y, -depth + 0.038, 0.088, h, 0.086, bronze)
  }
  for (const v of [sill + 0.045, head - 0.045]) panel(k, x, v, -depth + 0.05, w, 0.09, bronze)
  if (louvres) {
    for (let i = 0; i < 4; i++) k.box(x, head - 0.16 - i * 0.19, -0.052, w, 0.082, 0.145, iron, 0.25)
  } else if (count === 2) k.box(x, y, -0.035, 0.112, h, 0.26, clipsham)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 + 0.051), y, -0.06, 0.126, h + 0.024, 0.2, clipsham)
  k.box(x, sill - 0.044, -0.036, w + 0.24, 0.112, 0.27, clipsham)
}

// Seven facets trace the library bow. The map omits the projection, so
// keep its centre and both returns within one step of the collision surface.
function readingRoom(k: Kit, start: number, end: number, base: number) {
  const point = (i: number) => ({ x: start + ((end - start) * i) / 7, z: 0.17 - 0.37 * ((i - 3.5) / 3.5) ** 2 })
  for (let i = 0; i < 7; i++) {
    const a = point(i),
      b = point(i + 1)
    const w = Math.hypot(b.x - a.x, b.z - a.z)
    k.at((a.x + b.x) / 2, 0, (a.z + b.z) / 2, Math.atan2(a.z - b.z, b.x - a.x), () => {
      const slot = opening(0, 0.82, 0.5, course)
      masonry(k, w, base, course, brick, [slot])
      light(k, slot, 1, true)
      k.box(0, 0.34, -0.09, w, 0.1, 0.25, clipsham)
      k.box(0, (upper + course) / 2, -0.14, w + 0.025, upper - course + 0.024, 0.4, clipsham)
      k.box(0, 4.16, -0.17, w + 0.01, 0.48, 0.37, brick)
      k.box(0, 4.43, -0.17, w + 0.035, 0.075, 0.47, clipsham)
      panel(k, 0, 4.85, -0.16, w - 0.016, 0.79, 'plateGlass:#b6c9cc')
      k.box(0, 5.25, -0.16, w + 0.015, 0.036, 0.04, iron)
    })
  }
}

// Timber doors under the four tall panes. The sloping glass above them
// takes the place of one section of the eastern roof.
function atrium(k: Kit, step: number) {
  const timber = '#95613d'
  panel(k, 0, (eave + step) / 2, -0.198, 4.2, eave - step, 'glass:#35404a', 0.67, 1)
  for (let i = -2; i <= 2; i++) k.box(i * 1.033, (eave + step) / 2, -0.12, 0.075, eave - step, 0.125, bronze)
  for (const y of [step + 2.55, course, 4.85, 6.43, 7.45]) k.box(0, y, -0.1, 4.2, 0.074, 0.14, bronze)
  for (const s of [-1, 1]) {
    const x = s * 0.52
    k.box(x, step + 1.24, -0.066, 1.02, 2.48, 0.104, timber)
    panel(k, x, step + 1.3, -0.004, 0.73, 1.93, 'glass:#34424c')
    k.box(s * 0.092, step + 1.17, 0.061, 0.044, 0.62, 0.065, iron)
    for (const h of [0.89, 1.45]) k.box(s * 0.092, step + h, 0.017, 0.041, 0.038, 0.096, iron)
    k.box(x, 6.91, 0.015, 0.92, 0.78, 0.07, bronze, -0.18)
    panel(k, x, 6.88, 0.13, 0.78, 0.6, 'glass:#6b7e82')
  }
  k.box(0, step - 0.084, -0.016, 4.25, 0.17, 0.46, clipsham)
  k.box(0, 3.698, 0.106, 4.46, 0.26, 1.03, clipsham)
}

// The stone bands are continuous at the two end walls and across the west.
function regularWall(k: Kit, w: number, base: number, edge: number, step: number) {
  const end = edge !== 2,
    north = edge === 1
  const centres = end ? [-5.42, -2.55, 2.55, 5.42] : [-10.54, -7.31, -4.01, 4.01, 7.31, 10.54]
  const openings: Opening[] = []
  if (!north)
    for (const x of centres) {
      const sill = end ? 0.55 : 0.8
      openings.push(opening(x, 1.78, sill, course))
    }
  const doors = edge === 2 ? opening(0, 2.26, step, course) : undefined
  if (doors) openings.push(doors)
  masonry(k, w, base, course, brick, openings)
  if (north) {
    // Rectangular grille below the first of the projecting windows.
    k.box(-4.18, 1.23, 0.039, 1.06, 0.98, 0.103, iron)
    for (let j = -3; j <= 3; j++) k.box(-4.18 + 0.137 * j, 1.23, 0.113, 0.052, 0.94, 0.056, 'metal:#949a99')
  }
  for (const o of openings) {
    if (o === doors) {
      light(k, o, 2, true)
      for (const s of [-1, 1]) k.box(s * 0.18, step + 1.33, -0.056, 0.045, 0.54, 0.076, iron)
      k.box(0, step - 0.07, 0, 2.51, 0.18, 0.42, clipsham)
    } else light(k, o, 2, true)
  }
  k.box(0, (course + upper) / 2, -0.069, w, upper - course + 0.024, 0.24, clipsham)
  const high = (north ? [-4, 4] : centres).map((x) => opening(x, north ? 3.18 : 1.39, 4.28, 6.48))
  if (!end) high.push(opening(0, 2.2, upper + 0.08, 6.48))
  masonry(k, w, upper, eave, brick, high)
  for (const o of high) {
    if (north) {
      // Deep paired oriels on stepped brick corbels, visible past the bow.
      k.box(o.x, 5.34, 0.29, 3.6, 2.46, 0.97, brick)
      for (let i = 0; i < 4; i++)
        k.box(o.x, 4.03 - i * 0.134, 0.313 - i * 0.084, 3.43 - i * 0.24, 0.133, 0.8 - i * 0.144, brick)
      for (const y of [4.19, 6.55]) k.box(o.x, y, 0.345, 3.68, 0.21, 1, clipsham)
      k.at(o.x, 0, 0.806, 0, () => light(k, opening(0, 3.1, 4.32, 6.44, 0.019), 3))
    } else light(k, o, 2)
  }
  k.box(0, 6.63, -0.057, w, 0.324, 0.23, clipsham)
  if (end) {
    for (const s of [-1, 1]) {
      const x = (s * w) / 4
      copedGable(k, x, w / 4, eave, crest, brick)
      if (north) k.box(x, 9.47, 0.017, 0.165, 2.9, 0.132, clipsham)
      else k.at(x, 0, 0.046, 0, () => light(k, opening(0, 1.51, 8, 9.72, 0.02), 2))
    }
  } else {
    k.box(0, 7.14, -0.02, w, 0.69, 0.21, bronze)
    k.box(0, 7.54, 0.095, w, 0.128, 0.16, iron)
  }
}

function east(k: Kit, w: number, base: number, step: number) {
  const half = w / 2
  for (const s of [-1, 1]) {
    const left = s === -1 ? -half : 2.1,
      right = s === -1 ? -2.1 : half
    const span = right - left
    k.at((left + right) / 2, 0, 0, 0, () => {
      const upperRow = [-3.35, 0, 3.35].map((x) => opening(x, 1.42, s === 1 && x !== 0 ? 4.01 : 4.46, 6.48))
      k.at(0, 0, s === 1 ? -0.31 : 0, 0, () => {
        masonry(k, span, upper, eave, brick, upperRow)
        for (const o of upperRow) light(k, o, 2)
      })
      if (s === -1) {
        const row = [
          opening(-3.47, 2.09, 0.23, course),
          opening(0, 3.13, 0.04, course),
          opening(3.47, 1.92, 0.23, course),
        ]
        masonry(k, span, base, course, brick, row)
        row.forEach((o, i) => light(k, o, i === 1 ? 4 : 2, true))
        for (const sign of [-1, 1]) k.box(sign * 0.13, 1.36, -0.06, 0.039, 0.46, 0.064, 'metal:#aeafb2')
        k.box(0, (course + upper) / 2, -0.06, span, upper - course + 0.024, 0.24, clipsham)
      } else {
        readingRoom(k, -span / 2, span / 2, base)
        for (const sign of [-1, 1]) {
          k.box(sign * (span / 2 - 0.08), 5.08, -0.21, 0.19, 4.88, 0.465, brick)
          k.box(sign * (span / 2 - 0.076), (base + 2.64) / 2, -0.18, 0.19, 2.64 - base, 0.38, brick)
        }
      }
      k.box(0, 6.63, -0.17, span, 0.324, 0.46, clipsham)
      k.box(0, 7.14, -0.17, span - 0.32, 0.705, 0.46, bronze)
      k.box(0, 7.54, 0.095, span, 0.128, 0.16, iron)
    })
  }
  // The taller ground-level reveal follows the actual terrain at the door.
  masonry(k, 4.2, base, eave, brick, [opening(0, 4.2, step, eave, 0.198)])
  atrium(k, step)
}

function tiledSide(k: Kit, w: number, east: boolean) {
  const left = -w / 2 - 0.055,
    right = w / 2 + 0.055
  if (east) {
    roofStrip(k, left, -2.1, eave, crest, 4, tile)
    roofStrip(k, 2.1, right, eave, crest, 4, tile)
    roofStrip(k, -2.1, 2.1, eave, crest, 4, 'glass:#657888')
    const angle = Math.atan2(crest - eave, 4)
    for (const i of [-2, -1, 0, 1, 2]) {
      const edge = Math.abs(i) === 2
      k.box(
        i * 1.04,
        (eave + crest) / 2 + 0.05,
        -2,
        edge ? 0.28 : 0.065,
        0.126,
        5.87,
        edge ? clipsham : bronze,
        angle
      )
    }
    k.box(0, 10.34, -2.64, 3.91, 0.095, 1.12, bronze, angle)
  } else roofStrip(k, left, right, eave, crest, 4, tile)
  // The measured north wall is 9 cm shorter than the south. End the west
  // inner slope slightly lower in the valley to avoid overlapping tile faces.
  k.at(0, 0, -8, Math.PI, () => roofStrip(k, left, right, east ? eave : eave - 0.16, crest, 4, tile))
  k.box(0, crest, -4, w + 0.08, 0.14, 0.24, tile)
  for (const x of [-10.67, -7.31, -3.95, 3.95, 7.31, 10.67])
    casementDormer(k, x, 7.83, -0.21, 1.56, 1.55, bronze)
  for (const x of [-11.68, -2.51, 2.51, 11.68]) {
    k.box(x, 11.25, -3.22, 0.77, 3.62, 1.23, brick)
    k.box(x, 13.06, -3.22, 0.91, 0.102, 1.32, clipsham)
    k.box(x, 13.34, -3.22, 0.77, 0.5, 1.2, iron)
    k.box(x, 13.62, -3.22, 0.97, 0.09, 1.39, bronze)
  }
}

export default {
  id: 'w639745815',
  name: 'Woolf Institute',
  view: [-414.71, -740.181, -435.356, -748.122, 4.64],
  wall: brick,
  roof: tile,
  eaves: eave,
  roofRise: 5.37,
  mass(k, site) {
    lid(k, site.points, eave - 0.02, '#4b4744')
    site.points.forEach((a, i) => {
      elevation(k, site, a, site.points[(i + 1) % 4], (w, base, grade) => {
        if (i === 0) east(k, w, base, grade(0) + 0.082)
        else regularWall(k, w, base, i, grade(0) + 0.08)
        if (i === 0 || i === 2) tiledSide(k, w, i === 0)
        if (i === 3) {
          // Recessed glazed storey between the ridges, with zinc fascias.
          k.box(0, 10.04, -12.56, 9.56, 4.94, 19.62, glass)
          k.box(0, 12.62, -12.56, 9.87, 0.54, 20, iron)
          for (const s of [-1, 1]) {
            for (let j = -5; j <= 5; j++) k.box(s * 4.805, 11.55, -12.56 + j * 1.78, 0.09, 1.72, 0.083, bronze)
            k.box(0, 12.4, -12.56 + s * 9.96, 10, 0.12, 0.29, bronze)
            for (let j = -3; j <= 3; j++) k.box(j * 1.42, 10.02, -12.56 + s * 9.84, 0.08, 4.8, 0.12, bronze)
          }
        }
      })
    })
    return true
  },
} satisfies BuildingDetail
