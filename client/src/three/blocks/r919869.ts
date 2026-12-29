import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { archBand } from '../regional/libraryParts'
import { roofBand, type RoofSection } from './botolphBrickwork'
import { chimneyPot, iron, masonry, opening, panel, sash, trim, type Opening } from './botolphMasonry'
import { sashWindow } from './sashWindow'
import { shallowDisplay } from './shopDisplays'
import type { BuildingDetail, Elevation } from './types'

// The white range on the left, between No. 5A and the low cafe at No. 13.
// N Chadwick, 16 July 2023 and 22 April 2018.
// https://www.geograph.org.uk/photo/7818439
// https://www.geograph.org.uk/photo/5897643
const brick = 'paintedStock:#c9bbae',
  foot = 'paintedStock:#504b47',
  red = '#783b32',
  lead = 'metal:#676464',
  face = 0.133

// The 1 m grid smooths away the steep first metre of tiles between the
// dormers. Fit this short pitch to the 8.2–8.5 m shoulder, then tuck it
// into the survey behind. Mitre both runs at the 8 degree turn.
function apron(k: Kit, w: number, h: number, west: boolean) {
  const half = w / 2
  const section = (z: number, y: number): RoofSection => {
    const turn = z * 0.07
    return west ? [-half - z * 0.089, half + turn, y, z] : [-half - turn, half - Math.max(0, -z) * 1.058, y, z]
  }
  const edge = section(0.214, h - 0.119),
    brow = section(-1.081, h + 1.756),
    back = section(-2.277, h + 1.409)
  roofBand(k, edge, brow, 'agedClay:#60554a', edge[2], brick)
  roofBand(k, brow, back, 'agedClay:#65594e', edge[2], brick)
  // Close the ends where the sampled ridge falls away beside 5A and No. 13.
  k.box((back[0] + back[1]) / 2, h + 0.696, back[3], back[1] - back[0], 1.414, 0.041, lead)
}

function dormer(k: Kit, x: number, h: number) {
  k.box(x, h + 0.883, -0.594, 1.271, 1.524, 1.184, lead)
  k.box(x, h + 1.669, -0.493, 1.423, 0.077, 1.268, 'metal:#858582')
  k.box(x, h + 1.586, 0.037, 1.348, 0.096, 0.147, trim)
  k.box(x, h + 0.322, 0.033, 1.327, 0.081, 0.201, trim)
  sashWindow(k, x, h + 0.949, 0.004, 1.151, 1.187, 3, trim)
}

// The 1 m roof grid has three isolated high returns above the front ridge.
// Pots and oversailing courses are smaller than a survey cell.
function stack(k: Kit, x: number, top: number) {
  k.box(x, top - 0.847, -2.592, 0.824, 1.691, 1.282, 'stock:#b6a48b')
  k.box(x, top - 0.088, -2.592, 0.938, 0.164, 1.399, 'stock:#a38e76')
  k.box(x, top + 0.009, -2.592, 0.954, 0.067, 1.424, '#857769')
  for (const z of [-3.018, -2.592, -2.166]) chimneyPot(k, x, top + 0.024, z)
}

function door(k: Kit, o: Opening, paint: string) {
  const { x, w, sill, head, depth } = o,
    h = head - sill,
    z = -depth
  panel(k, x, sill + h / 2, z, w, h, paint, 0.83, 0.65)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.035), sill + h / 2, z + 0.018, 0.071, h, 0.061, trim)
    for (const y of [0.241, 0.731]) {
      const u = x + s * w * 0.205
      panel(k, u, sill + y * h, z + 0.011, w * 0.336, h * 0.386, '#352927')
      panel(k, u, sill + y * h, z + 0.018, w * 0.298, h * 0.364, paint, 0.79, 0.97)
    }
  }
  k.box(x, head - 0.042, z + 0.019, w, 0.089, 0.069, trim)
  k.box(x, sill + 0.476 * h, z + 0.022, 0.275, 0.063, 0.031, 'metal:#af9363')
  k.ball(x + 0.349, sill + 0.977, z + 0.044, 0.037, 0.037, 0.048, 'metal:#b49a70')
  k.box(x, sill - 0.056, -0.025, w + 0.063, 0.115, 0.208, 'honedStone:#aba292')
}

function display(k: Kit, o: Opening, west: boolean) {
  const { x, w, sill, head, depth } = o,
    height = head - sill
  // Two shallow glazed bays, with the moulding carried on the end consoles.
  // No legible tenant name in either reference.
  // A separate display in each light keeps the centre mullion clear.
  const bay = w / 2
  for (const s of [-1, 1]) {
    k.at(x + (s * bay) / 2, sill, -depth + 0.014, 0, () => shallowDisplay(k, bay, height, (west ? 1 : 3) + s))
  }
  for (const s of [-1, 0, 1]) {
    const u = x + s * (w / 2 - 0.066)
    k.box(u, sill + height / 2, 0.023, 0.124, height, 0.145, trim)
    k.box(u, head - 0.066, 0.047, 0.183, 0.119, 0.154, trim)
    k.box(u, sill + 0.136, 0.032, 0.166, 0.271, 0.157, '#c8c2b6')
    if (s) {
      k.box(u, head + 0.286, 0.142, 0.164, 0.585, 0.194, trim, 0.315)
      k.box(u, head + 0.538, 0.211, 0.252, 0.111, 0.314, trim)
    }
  }
  k.box(x, head - 0.312, 0.052, w, 0.048, 0.091, trim)
  k.box(x, sill - 0.048, 0.014, w + 0.114, 0.101, 0.216, trim)
  k.box(x, head + 0.257, 0.04, w + 0.074, 0.515, 0.146, west ? '#cbc8bd' : '#954941')
  k.box(x, head + 0.042, 0.093, w + 0.183, 0.093, 0.19, trim)
  k.box(x, head + 0.529, 0.125, w + 0.259, 0.088, 0.286, trim)
  k.box(x, head + 0.587, 0.138, w + 0.304, 0.039, 0.351, lead)
}

function street(k: Kit, wall: Elevation, west: boolean) {
  const { w, h } = wall
  const left = -w / 2
  const grade = (u: number) => streetThreshold(k, 'r919869', wall, u)
  const base = k.scope === 'district' ? Math.min(grade(left), grade(-left), 0) - 0.19 : 0
  // Distances from the 5A party wall, then from the bend at point 4.
  // The display sits under two sashes. The adjacent door pair is off axis.
  // The sash just before the turn is at the near left in the 2018 view.
  const centres = west ? [2.483, 4.953, 8.661, 14.162] : [2.374, 5.696, 8.423, 11.071, 14.703]
  const upper = centres.map((u) => opening(left + u, 1.132, 3.541, 5.689, 0.112))
  const lower = (west ? [8.269, 14.081] : [5.586, 14.821]).map((u) =>
    opening(left + u, 1.391, 0.537, 2.576, 0.112)
  )
  const doors = (west ? [10.521, 12.127] : [0.844, 2.339, 3.863]).map((u) => {
    const x = left + u
    return opening(x, 1.036, grade(x) + 0.058, 2.473, 0.115)
  })
  const shop = opening(left + (west ? 3.738 : 9.752), west ? 4.218 : 5.834, 0.31, 2.659, 0.105)

  // The existing shell backs the recesses. Return the thin facing to the
  // shell at both party walls and across the small angle at the bend.
  k.at(0, 0, face, 0, () => {
    masonry(k, w, base, h, brick, [...upper, ...lower, ...doors, shop], '#d8cabe')
    for (const sign of [-1, 1]) {
      const bend = west ? sign > 0 : sign < 0
      k.box(sign * (w / 2 - 0.014), (base + h) / 2, -0.072, bend ? 0.058 : 0.028, h - base, 0.135, brick)
    }
    // Pale blinds behind the narrow upper sashes. The lower frames have
    // a single central vertical bar and a shallow segmental head.
    const glass = ['#83837f', '#737475', '#676b68', '#888681', '#727071']
    for (const [i, o] of upper.entries()) sash(k, o, glass[i], false, i === 1 ? 0.327 : 0)
    for (const { x, head, sill, w, depth } of lower) {
      const y = (head + sill) / 2
      panel(k, x, y, -depth, w, head - sill, 'glass:#767976', 0.87, 0.58)
      for (const s of [-1, 1]) {
        k.box(x + s * (w / 2 - 0.043), y, -0.072, 0.089, head - sill, 0.084, trim)
        k.box(x, y + (s * (head - sill - 0.081)) / 2, -0.072, w, 0.081, 0.085, trim)
      }
      k.box(x, y, -0.061, 0.039, head - sill, 0.052, trim)
      k.box(x, y + 0.045, -0.038, w, 0.076, 0.079, trim)
      k.box(x, sill - 0.039, -0.014, w + 0.119, 0.081, 0.203, trim)
      archBand(k, { x, spring: head, w, rise: 0.208 }, 0.111, 0.054, 0.006, '#c9c0b2')
      k.box(x, head + 0.263, 0.051, 0.128, 0.195, 0.107, trim)
    }
    // Dark painted courses follow the pavement, stopping at the jambs.
    let start = left
    const skirt = (end: number) => {
      const x = (start + end) / 2,
        top = Math.min(0.239, grade(x) + 0.367)
      k.box(x, (base + top) / 2, -0.012, end - start, top - base, 0.047, foot)
    }
    for (const [i, o] of doors.entries()) {
      skirt(o.x - o.w / 2)
      door(k, o, west ? '#897364' : i === 1 ? '#9a5145' : '#544442')
      start = o.x + o.w / 2
    }
    skirt(-left)
    display(k, shop, west)
    if (west) {
      // Small red plaque beside the display. Lettering is indistinct.
      k.box(left + 0.946, 1.812, 0.024, 0.926, 0.904, 0.047, '#874f42')
      k.box(left + 0.946, 2.699, 0.019, 1.348, 0.039, 0.07, '#aa9883')
      k.rod(left + 6.632, base, 0.034, left + 6.632, h - 0.293, 0.034, 0.026, '#968677')
    }
    k.box(0, h - 0.434, 0.024, w, 0.297, 0.143, '#e0d6c6')
    k.box(0, h - 0.237, -0.011, w, 0.151, 0.246, red)
    k.box(0, h - 0.148, -0.002, w, 0.061, 0.327, '#632f2c')
    const pipe = west ? left + 0.142 : -left - 0.122
    k.rod(pipe, base, 0.053, pipe, h - 0.164, 0.053, 0.046, iron)
    for (const y of [0.408, 3.344, 5.929]) k.box(pipe, y, 0.048, 0.128, 0.062, 0.122, iron)
  })

  apron(k, w, h, west)
  for (const u of west ? [1.922, 4.551, 8.213] : [1.587, 5.581, 8.544, 12.901]) dormer(k, left + u, h)
  if (west) {
    stack(k, left + 5.963, 9.122)
    stack(k, left + 15.147, 9.032)
  } else stack(k, left + 10.164, 9.147)
}

export default {
  id: 'r919869',
  // The room name and its Corpus alias already lead to the Porters' Lodge.
  name: 'Botolph Court on Pembroke Street',
  view: [95.4, 205.6, 91.924, 198.758, 3.486],
  roof: 'agedClay:#786757',
  facade(k, wall) {
    // Keep the court, Botolph Lane and all four party walls independent.
    const west = Math.hypot(wall.x - 92.66, wall.z - 198.4) < 0.1
    if (!west && Math.hypot(wall.x - 106.99, wall.z - 190.07) >= 0.1) return false
    street(k, wall, west)
    return true
  },
} satisfies BuildingDetail
