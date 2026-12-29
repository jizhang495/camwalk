import { useEffect, useLayoutEffect, useMemo } from 'react'
import type { Vec2 } from '../geo'
import { length, yawOf } from './streetPlan'
import { Panels } from './MarketPhoto'
import { districtPhotos } from './materials'
import { Model } from './Model'
import { usePrepareShader } from './Optics'
import { millQuayDetail } from './millQuay'
import { flowerBox, millBoard, millDoor, millFront, millRoof } from './millPub'
import { MillAttendant } from './life/MillAttendant'
import type { Kit } from './kit'
import { buildingLevel, wallFooting } from './foundations'
import { millGate, millLanding, millSlots, millOffice, millOfficeWall, terrainHeight } from '@camwalk/shared'

// Mapped edges of 14 Mill Lane, clockwise from the eastern end of the
// long elevation. The change of plane is the corner with Granta Place.
type Wall = [Vec2, Vec2]
const corner: Vec2 = [-98.64, 277.88]
const north: Wall = [[-72.54, 270.6], corner]
const west: Wall = [corner, [-95.23, 288.52]]
const ink = 'metal:#292a28'
const chalk = '#e7e0d7'
const blue = 'metal:#425d74'
function stationPanels() {
  // Keep the painted fascia from the clear end of the 2026 photo.
  // Letter it at street resolution in ticketHatch, above the open bays.
  const name = new Panels(960, 640)
  for (const side of [-1, 1]) {
    const pane = (depth: number, halfWidth: number): Wall => [
      [millOffice.x + side * depth, millOffice.z + side * halfWidth],
      [millOffice.x + side * depth, millOffice.z - side * halfWidth],
    ]
    name.patch(pane(1.46, 2.35), 0, 1, 2.401, 2.89, [747, 452, 795, 450, 795, 472, 747, 474], 0.012)
    // Restrict the reflected sky to the fanlights.
    name.patch(pane(1.183, 2.08), 0, 1, 2.04, 2.365, [578, 485, 766, 480, 766, 495, 578, 498], 0.03)
  }
  return name.geometry()
}

// The Mill, w136330946. Keep the building on one datum. The street
// rises to the east and along Granta Place so the two thresholds have
// different offsets. Entrance depths and the obscured return are estimates.
const entrances = [
  { wall: north, left: 0.83, right: 0.865, step: 0.275, lintel: 2.81 },
  { wall: west, left: 0.428, right: 0.508, step: 0.222, lintel: 2.438 },
]
function pubDoor(k: Kit, entrance: (typeof entrances)[number], span: number) {
  const { wall, left, right, step, lintel } = entrance
  const x = ((left + right) * span) / 2
  const half = ((right - left) * span) / 2
  const foot = wallFooting(wall[0], wall[1], buildingLevel('w136330946'), -0.019)
  function plinth(a: number, b: number) {
    k.box((a + b) / 2, (foot + 0.443) / 2, 0.046, b - a, 0.443 - foot, 0.157, 'paintedStock:#494339')
  }
  millFront(k, span, wall === north, { x, w: half * 2, sill: 0.43, head: lintel, depth: 0.091 })
  millDoor(k, x, half * 2, step, lintel)
  plinth(0, x - half - 0.16)
  plinth(x + half + 0.16, span)
  k.at(x, 0, 0, 0, () => {
    const width = 2 * half + 0.328
    const h = lintel - step
    k.box(0, (foot + step) / 2, 0.11, width, step - foot, 0.228, 'stone:#ae9b85')
    k.box(0, step - 0.028, 0.214, width + 0.012, 0.056, 0.052, 'stone:#cebea7')
    for (const side of [-1, 1]) {
      // Deep painted jambs and the small inset stop around the door.
      k.box(side * (half + 0.078), step + h / 2, 0.114, 0.172, h, 0.142, 'enamel:#383637')
      k.box(side * (half + 0.137), step + h / 2, 0.194, 0.033, h, 0.035, '#554f46')
      k.box(side * (half + 0.044), step + h / 2, 0.19, 0.021, h, 0.031, '#514c48')
      k.box(side * (half + 0.078), lintel - 0.057, 0.137, 0.215, 0.065, 0.174, '#4d4740')
      k.box(side * (half - 0.015), step + h / 2, 0.093, 0.044, h, 0.044, '#4e4539')
      k.box(side * (half + 0.078), step + 0.116, 0.12, 0.193, 0.232, 0.17, ink)
    }
    k.box(0, lintel + 0.014, 0.119, width + 0.046, 0.092, 0.162, wall === north ? ink : 'stone:#aca79a')
    k.box(0, lintel - 0.326, 0.093, width - 0.29, 0.061, 0.062, ink)
    k.box(0, step + 0.074, 0.083, width - 0.338, 0.112, 0.036, 'metal:#775f39')
    k.rod(-half + 0.113, 1.206, 0.139, -half + 0.113, 1.443, 0.139, 0.014, brass)
    for (const y of [1.206, 1.443]) k.rod(-half + 0.113, y, 0.082, -half + 0.113, y, 0.139, 0.014, brass)
    if (wall === north) {
      k.box(0, 3.108, 0.11, 1.46, 0.413, 0.135, 'enamel:#302e2c')
      for (const y of [2.917, 3.319]) {
        k.box(0, y, 0.129, 1.542, 0.042, 0.185, ink)
        k.box(0, y + 0.019, 0.184, 1.562, 0.024, 0.098, '#5a5349')
      }
      k.sign(0, 3.112, 0.188, 1.083, 0.27, 'THE MILL', 'transparent', '#fffaf0', 0, {
        border: false,
        font: 'Arial,sans-serif',
        weight: 600,
        tracking: 0.043,
        height: 0.776,
        pixelsPerMetre: 423,
        raised: true,
      })
    }
  })
}
function menuCase(k: Kit, x: number, w: number, y: number, h: number) {
  // Glass-fronted timber frame, narrow paper within a brass mount.
  const wood = '#853f24'
  k.box(x, y, 0.132, w, h, 0.051, '#a97651')
  k.box(x, y, 0.162, w * 0.744, h * 0.899, 0.009, '#f8f1e3')
  k.sign(x, y + h * 0.357, 0.174, w * 0.524, h * 0.079, 'THE MILL', 'transparent', '#573020', 0, {
    border: false,
    height: 0.82,
  })
  for (let j = 0; j < 16; j++) {
    const width = j % 4 ? 0.509 - (j % 3) * 0.045 : 0.263
    k.box(x, y + h * (0.266 - j * 0.041), 0.17, w * width, j % 4 ? 0.007 : 0.011, 0.004, '#8b755e')
  }
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y, 0.161, 0.074, h, 0.098, wood)
    k.box(x, y + (s * h) / 2, 0.167, w + (s > 0 ? 0.143 : 0.07), 0.077, s > 0 ? 0.152 : 0.097, wood)
    k.box(x + s * w * 0.411, y, 0.178, 0.012, h - 0.079, 0.026, '#bb8f55')
  }
  if (h > 0.8) {
    k.box(x, 2.156, 0.172, 0.119, 0.136, 0.117, '#efe9d4')
    k.box(x, 2.241, 0.18, 0.157, 0.054, 0.161, ink)
  }
}

function house(k: Kit) {
  for (const entrance of entrances) {
    const { wall } = entrance
    const [a, b] = wall,
      w = length(a, b)
    k.at(a[0], 0, a[1], yawOf(a, b), () => {
      pubDoor(k, entrance, w)
      if (wall === north) {
        // Both eastern openings are above the main threshold. Keep
        // them unlettered as their use is uncertain.
        for (const [r, bottom, top] of [
          [0.363, 0.61, 2.68],
          [0.565, 0.462, 2.598],
        ]) {
          const x = r * w
          millDoor(k, x, 1.05, bottom, top, false)
          k.box(x, bottom - 0.064, 0.071, 1.173, 0.128, 0.215, 'stone:#837568')
          for (const side of [-1, 1])
            k.box(x + side * 0.528, (top + bottom) / 2, 0.096, 0.132, top - bottom, 0.117, ink)
          k.box(x, top, 0.102, 1.225, 0.107, 0.137, ink)
        }
        menuCase(k, 0.889 * w, 0.622, 1.366, 0.899)
      } else menuCase(k, 0.379 * w, 0.504, 1.472, 0.699)
      k.box(w / 2, 6.557, 0.064, w, 0.133, 0.304, ink)
      k.rod(0, 6.544, 0.247, w, 6.544, 0.247, 0.081, ink)
      for (const x of wall === north ? [0.315 * w, w - 0.193] : [0.144, w - 0.201]) {
        k.cyl(x, 3.278, 0.139, 0.052, 0.055, 6.55, ink, 10)
        for (let i = 0; i < 4; i++) k.cyl(x, 0.66 + i * 1.77, 0.139, 0.075, 0.074, 0.101, ink, 10)
      }
      if (wall === north) {
        flowerBox(k, 0.328 * w, 0.826 * w)
        flowerBox(k, 0.88 * w, w + 0.159)
        k.at(w - 0.759, 4.916, 0.592, Math.PI / 2, () => millBoard(k))
      } else {
        flowerBox(k, -0.089, 0.454 * w)
        flowerBox(k, 0.676 * w, 0.97 * w)
      }
      millRoof(k, w, wall === north)
      for (const u of wall === north ? [0.373, 0.768] : [0.443]) {
        k.box(w * u, 8.455, -2.443, 1.154, 3.608, 0.816, 'mixedStock:#bea487:#aba08d:0.68')
        k.box(w * u, 10.183, -2.443, 1.24, 0.192, 0.914, 'stock:#786d62')
        k.box(w * u, 9.973, -2.443, 1.182, 0.077, 0.847, 'stock:#9e8a72')
        for (const s of [-1, 0, 1]) {
          const x = w * u + s * 0.328
          k.cyl(x, 10.552, -2.443, 0.118, 0.149, 0.702, '#a57952', 10)
          k.cyl(x, 10.866, -2.443, 0.135, 0.136, 0.062, '#725545', 10)
        }
      }
    })
  }
}

const steel = 'metal:#b9b7a9'
const brass = 'metal:#dbac59'
const deck = 'aggregate:#fffaf3'
const marineBlue = '#255580'
const wetEdge = '#172d39'

// Shore rails follow the bank between posts. The long pontoon rails stay
// level with the deck, in the landing's local frame.
function rail(k: Kit, a: Vec2, b: Vec2, deckY?: number, sharedEnd = false) {
  const w = length(a, b),
    n = Math.ceil(w / 1.517)
  const level = (t: number) => terrainHeight(a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1]))
  k.at(a[0], 0, a[1], yawOf(a, b), () => {
    let last = 0
    for (let i = 0; i <= n; i++) {
      const x = (i * w) / n
      const ground = deckY === undefined ? level(i / n) : 0
      if (i && deckY === undefined) {
        const rise = ground - last
        k.box(
          x - w / (2 * n),
          (ground + last) / 2 - 0.052,
          0,
          Math.hypot(w / n, rise),
          0.115,
          0.113,
          wetEdge,
          0,
          0,
          Math.atan2(rise, w / n)
        )
        for (const h of [0.338, 0.757, 1.265])
          k.rod(x - w / n, h + last, 0, x, h + ground, 0, h > 1 ? 0.031 : 0.018, blue)
      }
      last = ground
      if (sharedEnd && i === n) break
      k.rod(x, deckY ?? ground, 0, x, ground + 1.265, 0, 0.03, blue)
      if (deckY !== undefined) k.box(x, deckY, -0.021, 0.11, 0.01, 0.095, blue)
    }
    if (deckY !== undefined)
      for (const h of [0.338, 0.757, 1.265]) k.rod(0, h, 0, w, h, 0, h > 1 ? 0.031 : 0.018, blue)
  })
}

// A short length of spare line wound around the post. Keep the loose
// end on the post, so it never trails after a departing hire boat.
function mooringLine(k: Kit, x: number, z: number) {
  const hemp = '#c2a475'
  let a = x + 0.057,
    b = z,
    h = 0.65
  for (let i = 1; i <= 16; i++) {
    const t = (i * Math.PI) / 4
    const X = x + Math.cos(t) * 0.057,
      Z = z + Math.sin(t) * 0.057
    k.rod(a, h, b, X, h + 0.003, Z, 0.013, hemp)
    a = X
    b = Z
    h += 0.003
  }
  k.rod(a, h, b, a + 0.024, h - 0.17, b + 0.024, 0.013, hemp)
}

function hireGate(k: Kit) {
  const { u, halfWidth, ramp, height, edge } = millGate
  const left = u - halfWidth,
    right = u + halfWidth
  const teal = '#185052',
    gold = '#efbd61'
  rail(k, [0, 0], [left, 0], height)
  rail(k, [right, 0], [millLanding.length, 0], height)
  const sign = left - 0.93
  k.box(sign, 1.01, 0.031, 1.336, 0.394, 0.122, teal)
  for (const side of [-1, 1]) {
    k.box(sign + side * 0.55, 1.01, 0.031, 0.044, 0.55, 0.078, brass)
    k.sign(sign, 1.01, 0.031 + side * 0.065, 1.31, 0.365, 'SELF HIRE', teal, '#ffe1a1', side > 0 ? 0 : Math.PI)
  }

  // Both sides of the gate are on the same floating platform. Finish
  // the short crossing with flush threshold plates at the two joints.
  k.box(u, height - 0.03, ramp / 2, halfWidth * 2, 0.06, ramp, deck)
  for (const t of [0.06, 0.94]) {
    k.box(u, height, t * ramp, halfWidth * 2, 0.009, 0.087, steel)
    for (const d of [-0.75, -0.39, 0.39, 0.75])
      k.cyl(u + d, height + 0.005, t * ramp, 0.012, 0.012, 0.004, ink, 8)
  }
  for (const side of [left, right]) {
    k.box(side, height, ramp / 2, 0.067, 0.045, ramp, blue)
    k.rod(side, 1.265, 0, side, 1.265, ramp, 0.032, blue)
    k.rod(side, 1.265, ramp, side, height, ramp, 0.031, blue)
    k.cyl(side, height + 1.018, ramp, 0.038, 0.038, 0.09, blue, 8)
    for (const h of [0.045, 0.975]) k.cyl(side, height + h, ramp, 0.042, 0.042, 0.036, steel, 8)
    k.box(side, height + 0.008, ramp, 0.124, 0.023, 0.112, blue)
    k.box(side, height + 0.015, edge + 0.13, 0.173, 0.033, 0.166, teal)
    k.cyl(side, 0.73, edge + 0.13, 0.047, 0.047, 1.09, teal, 8)
    k.cyl(side, 1.26, edge + 0.13, 0.052, 0.052, 0.075, gold, 8)
    k.cyl(side, 0.302, edge + 0.13, 0.061, 0.061, 0.084, brass, 8)
  }
  mooringLine(k, right, edge + 0.13)
  for (const slot of millSlots) {
    k.box(slot, height - 0.018, edge + 0.055, 1.34, 0.045, 0.11, gold)
    if (slot < right) continue
    const post = slot + 0.95
    k.box(post, height + 0.018, edge + 0.104, 0.224, 0.04, 0.207, blue)
    k.cyl(post, 0.455, edge + 0.104, 0.067, 0.067, 1.169, blue, 8)
    k.cyl(post, 1.02, edge + 0.104, 0.072, 0.072, 0.06, chalk, 8)
  }
}

// Blue box pontoons with non-slip concrete tops (w165371916). Put the
// dark waterline, rubbing strip and mooring hardware inside the footprint.
function landing(k: Kit) {
  const { length } = millLanding
  const { edge, height } = millGate
  const span = length / 8
  k.box(length / 2, 0.014, edge / 2, length, 0.133, -edge, wetEdge)
  // The blue backing also closes the joints between anti-slip panels.
  k.box(length / 2, height - 0.094, edge / 2 + 0.003, length, 0.18, -edge - 0.006, marineBlue)
  for (let i = 0; i < 8; i++) {
    const x = (i + 0.5) * span
    k.box(x, height - 0.021, edge / 2, span - 0.014, 0.042, -edge - 0.056, deck)
    k.box(x, 0.173, edge + 0.019, span - 0.026, 0.068, 0.038, '#837057')
    if (i) for (const z of [-0.18, edge + 0.221]) k.box(i * span, height, z, 0.173, 0.01, 0.082, steel)
  }
  hireGate(k)
}

// A small print of the timber bridge on the river side, built from the
// same instanced colours as the kiosk. No extra texture or sign canvas.
function bridgePrint(k: Kit) {
  const timber = '#703c28'
  k.box(0, 0, 0, 0.813, 0.451, 0.007, '#ffeac2')
  k.box(0, -0.146, 0.006, 0.813, 0.159, 0.006, '#317977')
  k.cyl(-0.135, 0.159, 0.006, 0.049, 0.049, 0.006, '#eea54a', 8, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.box(0.354 * s, -0.023, 0.01, 0.105, 0.126, 0.005, '#59643b')
    k.box(0.194 * s, 0.064, 0.014, 0.385, 0.026, 0.006, timber, 0, 0, -s * 0.221)
    k.box(0.226 * s, 0.009, 0.018, 0.251, 0.023, 0.005, timber, 0, 0, -s * 0.464)
  }
  k.box(0, 0.085, 0.021, 0.324, 0.024, 0.006, timber)
  k.box(0.061, -0.134, 0.014, 0.304, 0.032, 0.006, '#542b29')
  k.box(0.16, -0.083, 0.018, 0.013, 0.178, 0.006, timber, 0, 0, -0.31)
}

function ticketHatch(k: Kit, riverSide: boolean) {
  const paint = '#edece4'
  k.sign(0, 2.626, 1.481, 3.018, 0.432, 'SCUDAMORE’S', 'transparent', '#eeebe1', 0, {
    font: 'Arial,sans-serif',
    weight: 500,
    height: 0.94,
    tracking: 0.041,
    raised: true,
    border: false,
  })
  if (!riverSide) {
    // Mill Lane overlooks the rear of the office. The hatch faces
    // the level queue on the water side. Keep only the high lights here.
    k.box(0, 1.127, 1.25, 4.325, 1.804, 0.174, paint)
    k.box(0, 2.185, 1.195, 4.215, 0.342, 0.055, 'glass:#506572')
    k.box(0, 2.042, 1.248, 4.205, 0.062, 0.124, ink)
    for (const j of [-1, 0, 1]) k.box(j * 0.996, 2.194, 1.236, 0.056, 0.305, 0.083, ink)
    return
  }
  // Recesses thinner than a pixel flash white when seen across the pond.
  k.box(0, 0.573, 1.25, 4.325, 0.697, 0.174, paint)
  for (const y of [0.454, 0.682]) k.box(0, y, 1.338, 4.24, 0.02, 0.006, '#c6c9c0')
  k.box(0, 0.948, 1.249, 4.352, 0.089, 0.389, ink)
  k.box(0, 0.975, 1.445, 4.352, 0.038, 0.019, '#ab906d')
  k.box(0, 2.042, 1.248, 4.205, 0.062, 0.124, ink)
  for (const x of [-1.512, 1.512]) k.box(x, 1.509, 1.181, 1.03, 1.048, 0.055, 'glass:#506572')
  for (const j of [-1, 0, 1]) k.box(j * 0.996, 1.65, 1.27, 0.056, 1.434, 0.083, ink)

  // The two centre bays are open. Recess the back wall and shelf,
  // and set a small rack of folded leaflets against the counter.
  k.box(0, 1.628, 0.423, 4.215, 1.501, 0.075, '#47423a')
  k.box(0, 0.939, 0.722, 4.213, 0.097, 0.804, '#705442')
  k.box(-0.074, 1.714, 0.502, 1.652, 0.046, 0.177, '#866448')
  for (const x of [-0.58, 0.08, 0.39]) k.box(x, 1.806, 0.525, 0.25, 0.136, 0.105, '#d1c6aa')
  k.box(-0.492, 1.112, 1.039, 0.425, 0.238, 0.067, ink, -0.18)
  k.box(-0.492, 1.115, 1.074, 0.371, 0.185, 0.017, 'glass:#30404d', -0.18)
  const covers = ['#288783', '#d4a459', '#9d3854', '#2c6892']
  for (const [i, colour] of covers.entries()) {
    const x = 0.215 + i * 0.182
    k.box(x, 1.126, 1.199, 0.162, 0.253, 0.063, colour, -0.2)
    k.box(x, 1.173, 1.224, 0.129, 0.041, 0.012, paint, -0.2)
  }
  k.box(0.485, 1.029, 1.279, 0.781, 0.079, 0.041, '#714831')

  k.box(-1.512, 1.532, 1.238, 0.873, 0.739, 0.069, '#162f47')
  k.sign(-1.512, 1.751, 1.278, 0.813, 0.192, 'COLLEGE BACKS', '#204975', '#eddaaf')
  k.at(-1.512, 1.419, 1.275, 0, () => bridgePrint(k))
}

function wharf(k: Kit) {
  // The kiosk and floating landing sit west of the mapped edge of the
  // pond. Leave Mill Lane and the cycle bridge unobstructed.
  const { x: officeX, z: officeZ, roofWidth, roofDepth, top } = millOffice
  k.at(officeX, 0, officeZ, 0, () => {
    const paint = '#edece4',
      roof = 'metal:#303b47'
    k.box(0, 0.008, 0, 3.89, 0.128, 6.137, wetEdge)
    k.box(0, 0.131, 0, 3.83, 0.148, 6.125, marineBlue)
    for (const z of [-2.04, 0, 2.04]) k.box(0, 0.205, z, 3.826, 0.042, 2.029, deck)
    k.box(0, 2.623, 0, 2.92, 0.516, 4.7, roof)
    k.box(0, top - 0.066, 0, roofWidth, 0.132, roofDepth, ink)
    k.box(0, 2.355, 0, 2.963, 0.061, 4.731, ink)
    for (const side of [-1, 1]) {
      k.box(side * 1.925, 0.166, 0, 0.031, 0.073, 6.101, '#837057')
      for (const z of [-2.741, 0, 2.741]) k.box(side * 1.92, 0.081, z, 0.058, 0.282, 0.134, wetEdge)
      k.box(0, 1.311, side * 2.189, 2.614, 2.188, 0.144, paint)
      for (const y of [0.454, 0.682]) k.box(0, y, side * 2.265, 2.53, 0.018, 0.012, '#c6c9c0')
      k.box(-0.505, 1.624, side * 2.275, 0.841, 1.318, 0.046, ink)
      k.box(-0.505, 1.624, side * 2.299, 0.766, 1.243, 0.012, 'glass:#78909a')
      for (const s of [-1, 1]) k.box(s * 1.233, 1.322, side * 2.107, 0.186, 2.208, 0.222, paint)
      k.at(0, 0, 0, (side * Math.PI) / 2, () => ticketHatch(k, side < 0))
    }

    k.sign(-0.505, 1.386, -2.318, 0.666, 0.853, 'PUNTING', '#224773', '#f0d383', Math.PI)
  })
  // The north bank runs behind the Laundress Lane buildings.
  const { x, z, yaw } = millLanding
  k.at(x, 0, z, yaw, () => landing(k))
  const bend: Vec2 = [-111.13, 283.098]
  millQuayDetail(k)
  rail(k, millOfficeWall.at(-1)!, bend, undefined, true)
  rail(k, bend, [-120.06, 288.166])
}
function architecture(k: Kit) {
  k.at(0, buildingLevel('w136330946'), 0, 0, () => house(k))
  wharf(k)
}
const photos = districtPhotos()
export function MillLane() {
  useLayoutEffect(photos.mount, [])
  const geometry = useMemo(stationPanels, [])
  const prepare = usePrepareShader()
  useEffect(() => () => geometry.dispose(), [geometry])
  return (
    <>
      <Model paint={architecture} />
      <MillAttendant />
      <mesh receiveShadow ref={prepare} geometry={geometry}>
        <meshStandardMaterial map={photos.get('/mill-lane/station.jpg')} roughness={0.9} color="#fffaf4" />
      </mesh>
    </>
  )
}
