import type { Kit } from '../kit'
import {
  apron,
  cover,
  cutWall,
  footing,
  front,
  hole,
  lining,
  pane,
  quad,
  type Hole,
} from '../regional/sidgwickFronts'
import type { BuildingDetail } from './types'

// FAMES, formerly the Institute of Oriental Studies. The long entrance front
// faces south towards Classics. The tall library windows face west across the lawn.
// AccessAble, 3 September 2024, front, end and close views of the entrance
// https://www.accessable.co.uk/university-of-cambridge/sidgwick-site/access-guides/faculty-of-asian-and-middle-eastern-studies
// The groups above the entrance in 2008 and 2015
// https://www.geograph.org.uk/photo/787436
// https://libguides.cam.ac.uk/ames
// West front, seven bays, name board and rail above the parapet
// https://www.ames.cam.ac.uk/news/ames-recognised-among-uks-leading-institutions-asian-middle-eastern-studies

const brick = 'stock:#998d8b',
  concrete = 'portland:#d0c7b9',
  black = 'enamel:#1c2024',
  aluminium = 'metal:#d8dada',
  steel = 'metal:#a9acac',
  bronze = 'metal:#a69d8e',
  dark = 'glass:#2c333a',
  smoked = 'glass:#424f52',
  sky = 'glass:#667987'
const soffit = 2.62,
  libraryFoot = 3.36,
  libraryHead = 5.74,
  parapet = 11.04
type Side = 'west' | 'south' | 'east' | 'north'

function board(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.023, w, h, 0.05, black)
  k.sign(x, y, 0.054, w, h, 'FACULTY OF ASIAN AND MIDDLE EASTERN STUDIES', '#1a1c21', '#f4f6f0', 0, {
    border: false,
    tracking: 0.09,
    height: 0.48,
  })
}

// Fold the guard rails back into the entrance recess. The approach runs up
// to the footprint on the existing axis between the two Classics buildings.
function entrance(k: Kit, o: Hole) {
  const { x, y, w, h } = o,
    mid = x + w / 2,
    z = -0.56
  lining(k, o, -0.19 - z, [brick, brick, concrete, 'flags:#c2bbae'], -0.19)
  k.box(mid, y - 0.08, -0.055, w, 0.16, 0.27, 'flags:#c2bbae')
  pane(k, x, y, z, w, h, dark)
  for (const a of [x + 0.04, mid - 0.85, mid + 0.85, x + w - 0.04])
    k.box(a, y + h / 2, z + 0.046, 0.08, h, 0.1, bronze)
  for (const v of [y + 0.025, 2.12, soffit - 0.03])
    k.box(mid, v, z + 0.05, w, v === 2.12 ? 0.18 : 0.06, 0.09, bronze)
  k.box(mid, 2, z + 0.1, 1.3, 0.04, 0.055, black)
  for (const s of [-1, 1]) {
    const c = mid + s * 0.405
    for (const u of [c - 0.38, c + 0.38]) k.box(u, 1.05, z + 0.055, 0.047, 1.98, 0.055, aluminium)
    for (const v of [0.13, 1.04, 1.99]) k.box(c, v, z + 0.06, 0.81, v === 1.04 ? 0.2 : 0.1, 0.06, aluminium)
    k.box(mid + s * 0.086, 1.04, z + 0.095, 0.16, 0.28, 0.045, steel)
    // Blue safety stickers on the two automatic leaves.
    const u = mid + s * 0.24
    pane(k, u - 0.055, 1.19, z + 0.01, 0.11, 0.17, '#eeeae4')
    k.cyl(u, 1.3, z + 0.019, 0.046, 0.046, 0.01, '#215080', 10, Math.PI / 2)
    const rail = mid + s * 0.91
    for (const [d, bend] of [
      [-0.4, -0.31],
      [0.04, -0.05],
    ]) {
      k.rod(rail, y, d, rail, 0.81, d, 0.025, steel)
      k.rod(rail, 0.81, d, rail, 0.92, bend, 0.025, steel)
    }
    k.rod(rail, 0.92, -0.31, rail, 0.92, -0.05, 0.025, steel)
  }
  k.box(mid + 1.12, 0.56, -0.035, 0.12, 1.1, 0.13, steel)
  k.box(mid + 1.12, 1.02, 0.042, 0.11, 0.12, 0.035, black)
  k.cyl(mid + 1.12, 1.02, 0.064, 0.037, 0.037, 0.016, aluminium, 10, Math.PI / 2)
  for (const offset of [-1.21, -0.4, 0.4, 1.21]) {
    k.cyl(mid + offset, soffit - 0.04, -0.28, 0.117, 0.117, 0.08, black, 12)
    k.cyl(mid + offset, soffit - 0.084, -0.28, 0.099, 0.099, 0.014, '#dddcd4', 12)
  }
  board(k, mid - 0.14, 2.82, 3.58, 0.235)
  // The paving in the 2024 view runs from the west corner to the bed
  // beyond the entrance pier. Meet the north edge of footway w132558197.
  apron(k, 0, x + w + 0.72, 1.8, 'flags:#cfc8bc', -0.19)
}

// Pale concrete posts stand proud of a darker wall. A run of high lights
// turns the corner above the brick and stops against the door transom.
function ground(k: Kit, w: number, low: number, side: Side) {
  const bay = w / 7,
    door = side === 'south' ? hole(bay + 1.38, 0.07, 3.55, soffit - 0.07) : undefined
  const lights: Hole[] = []
  const tall = (x: number) => lights.push(hole(x, 0.45, 0.58, 1.39))
  for (let i = 0; i < 7; i++) {
    const x = bay * i
    // Each corner pier also closes the wall to its left.
    k.box(i ? x : 0.17, (low + soffit) / 2, -0.17, 0.365, soffit - low, 0.365, concrete)
    if (side === 'south' && i < 3) {
      if (i === 0) tall(bay - 1.25)
      if (i === 1 || i === 2) tall(x + 0.59)
    } else if (side === 'west' && i === 6) lights.push(hole(w - 2.13, 0.41, 1.28, 1.4))
    else if (side === 'west' && i === 5) tall(x + 1)
    else if (side === 'east' && i === 5) tall(x + 1.71)
    else lights.push(hole(x + 0.35, 0.67, bay - 0.7, 1.33))
  }
  cutWall(k, w - 0.15, low, 2.17, door ? [...lights, door] : lights, brick, -0.19, 0.15)
  for (const o of lights) {
    lining(k, o, 0.11, [brick, brick, black, black], -0.19)
    const { x, y, w, h } = o
    pane(k, x, y, -0.3, w, h, black)
    pane(k, x + 0.052, y + 0.052, -0.286, w - 0.104, h - 0.104, smoked)
    if (w > 2) {
      const n = w > 4 ? 3 : 2
      for (let i = 1; i < n; i++) k.box(x + (w * i) / n, y + h / 2, -0.26, 0.065, h, 0.065, steel)
    }
    k.box(x + w / 2, y, -0.21, w + 0.06, 0.05, 0.22, w > 2 ? concrete : black)
  }
  cutWall(k, w - 0.15, 2.17, soffit, door ? [door] : [], dark, -0.19, 0.15)
  for (const v of [2.2, soffit - 0.035]) {
    if (door) {
      pane(k, 0.16, v - 0.03, -0.16, door.x - 0.16, 0.06, black)
      pane(k, door.x + door.w, v - 0.03, -0.16, w - door.x - door.w - 0.16, 0.06, black)
    } else pane(k, 0.16, v - 0.03, -0.16, w - 0.32, 0.06, black)
  }
  for (let i = 0; i < 7; i++) {
    if (door && i === 1) continue
    pane(k, bay * (i + 0.5) - 0.025, 2.22, -0.17, 0.05, 0.35, black)
  }
  quad(k, [0, soffit, -0.2], [w, soffit, -0.2], [w, soffit, 0], [0, soffit, 0], concrete)
  if (door) entrance(k, door)
  if (side === 'west') board(k, w * 0.62, 2.99, 6.75, 0.47)
}

// Each band of windows is a single recess. The paired aluminium casements
// sit forward of the black vertical infill. A single narrow light lines up
// with the west entrance pier on all three levels of the south front.
function windows(k: Kit, x: number, end: number, y: number, top: number, groups: number, single = false) {
  const h = top - y,
    w = end - x,
    pitch = (w - (single ? 1.32 : 0)) / groups
  lining(k, hole(x, y, w, h), 0.13, [black, black, black, black])
  k.box(x + w / 2, y, -0.03, w, 0.053, 0.18, black)
  for (let i = single ? -1 : 0; i < groups; i++) {
    const a = i < 0 ? x : end - (groups - i) * pitch,
      span = i < 0 ? 1.32 : pitch
    const frame = a + 0.098,
      width = span - 0.196
    pane(k, a, y, -0.13, span, h, black)
    // The tan and green blinds over the doorway show in both the 2015
    // and 2024 photographs. The two higher bands reflect the sky.
    const blinds = single && y < 6 && i <= 0
    const tint = blinds ? (i < 0 ? 'glass:#68574b' : 'glass:#49554d') : y >= 9 ? sky : y >= 6 ? smoked : dark
    pane(k, frame, y + 0.048, -0.075, width, h - 0.096, tint)
    if (blinds)
      for (let u = 0.12; u < width - 0.05; u += 0.102)
        pane(k, frame + u, y + 0.09, -0.066, 0.019, h - 0.18, i < 0 ? 'glass:#46392f' : 'glass:#33423d')
    for (const v of [y + 0.048, top - 0.09]) pane(k, frame, v, -0.045, width, 0.045, aluminium)
    for (const u of [frame, frame + width - 0.044]) pane(k, u, y + 0.05, -0.044, 0.044, h - 0.1, aluminium)
    if (i >= 0) pane(k, a + span / 2 - 0.017, y + 0.09, -0.05, 0.034, h - 0.18, aluminium)
    if (i > 0) k.box(a, y + h / 2, -0.067, 0.07, h, 0.15, black)
  }
}

function library(k: Kit, x: number, w: number, n: number) {
  const h = libraryHead - libraryFoot,
    pitch = w / n
  lining(k, hole(x, libraryFoot, w, h), 0.095, [black, black, black, black])
  pane(k, x, libraryFoot, -0.095, w, h, dark)
  for (const y of [libraryFoot, libraryHead - 0.03]) k.box(x + w / 2, y, -0.03, w, 0.06, 0.17, black)
  for (let i = 0; i <= n; i++) {
    const u = x + i * pitch
    k.box(u, libraryFoot + h / 2, -0.024, 0.055, h, 0.146, black)
    if (i === n) break
    if (n > 2 && (i === 6 || i === 7 || i === 28 || i === 29 || i === 30))
      pane(k, u, libraryFoot + 0.09, -0.085, pitch, h - 0.11, 'glass:#686053')
    if (i % 5 === 2)
      for (const y of [libraryFoot + 0.16, libraryHead - 0.28]) {
        pane(k, u, y, -0.039, pitch, 0.066, black)
        pane(k, u, y + 0.076, -0.043, pitch, 0.021, steel)
      }
  }
}

function upper(k: Kit, w: number, side: Side) {
  const long = side === 'south' || side === 'north'
  const beamTop = side === 'west' ? libraryFoot : 3.02
  pane(k, 0, soffit, 0, w, beamTop - soffit, concrete)
  if (side === 'west') library(k, 0, w, 35)
  else {
    const openings: Hole[] = []
    if (long) {
      // Two narrow panes around the southwest corner.
      const x = side === 'south' ? 0 : w - 0.98
      pane(k, x, beamTop, 0, 0.98, libraryFoot - beamTop, concrete)
      library(k, x, 0.98, 2)
      openings.push(hole(x, beamTop, 0.98, libraryHead - beamTop))
    }
    const start = side === 'south' ? w / 7 : 0,
      end = side === 'north' ? w - 1.24 : w
    openings.push(hole(start, 4.43, end - start, libraryHead - 4.43))
    cutWall(k, w, beamTop, libraryHead, openings, brick)
    windows(k, start, end, 4.43, libraryHead, side === 'south' ? 15 : long ? 17 : 7, side === 'south')
  }
  for (const [foot, bottom, top] of [
    [libraryHead, 7.1, 8.39],
    [8.39, 9.8, parapet],
  ]) {
    pane(k, 0, foot, 0, w, bottom - foot, brick)
    if (side === 'south') {
      windows(k, 0, w / 7, bottom, top, 2)
      windows(k, w / 7, w, bottom, top, 15, true)
    } else windows(k, 0, w, bottom, top, long ? 18 : 7)
  }
}

function roofEdge(k: Kit, w: number) {
  const panels = Math.round(w / 0.52)
  // The metal fascia laps the dark window head by 20 mm.
  k.box(w / 2, 11.39, -0.11, w, 0.74, 0.22, 'metal:#c0c3c3')
  for (let i = 1; i < panels; i++) pane(k, (w * i) / panels, 11.06, 0.006, 0.015, 0.68, 'metal:#656968')
  k.box(w / 2, 11.77, -0.1, w + 0.03, 0.06, 0.28, black)
  const n = Math.round(w / 2.84)
  k.box(w / 2, 12.19, -0.7, w - 1.4, 0.04, 0.04, steel)
  for (let i = 0; i < n; i++) k.box(0.7 + ((w - 1.4) * i) / n, 11.88, -0.7, 0.037, 0.68, 0.037, steel)
}

export default {
  id: 'w26987093',
  name: 'FAMES south frontage, Sidgwick Site',
  view: [-456.1, 373.2, -461.4, 357.4, 5.2],
  mass(k, site) {
    const [nw, sw, , se, ne] = site.points
    const ring = [nw, sw, se, ne]
    const sides: Side[] = ['west', 'south', 'east', 'north']
    for (const [i, side] of sides.entries()) {
      const a = ring[i],
        b = ring[(i + 1) % 4]
      front(k, a, b, (w) => {
        ground(k, w, footing(k, site, a, b), side)
        upper(k, w, side)
        roofEdge(k, w)
      })
    }
    cover(k, ring, 11.54, 'matte:#777978')
    return true
  },
} satisfies BuildingDetail
