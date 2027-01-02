import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { mix, opening, panel, stroke, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { innovation, labHeight } from './whittleInnovation'
import { brick, felt, labRoof, labWalls, louvres, serviceDoor, type Wall } from './whittleWalls'

// The retained halls, Geograph 6069498 (2019) and 7720686 (2022).
// The old west fan wall now faces into the covered atrium.
const lowSpeed = 9
const highSpeed = 8.26
const frame = 'metal:#898e89'

// The exposed fan is on two struts against the first brick panel. Give the
// blades a twist about their radii so their highlights change around the hub.
function fan(k: Kit, x: number, base: number) {
  const y = 3.58
  for (const s of [-1, 1])
    k.rod(x + s * 0.069, base, 0.113, x + s * 0.66, y - 0.43, 0.223, 0.078, 'metal:#939396', 8)
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12
    const blade = (r: number, angle: number, z: number): Point => [
      x + r * Math.cos(a + angle),
      y + r * Math.sin(a + angle),
      z,
    ]
    const root = blade(0.265, 0, 0.27)
    const tip = blade(1.19, -0.105, 0.15)
    const edge = blade(1.22, 0.104, 0.45)
    k.tri(root, tip, edge, 'metal:#83858a')
    k.tri(root, edge, blade(0.31, 0.23, 0.36), 'metal:#474444')
  }
  k.cyl(x, y, 0.217, 0.382, 0.382, 0.45, 'metal:#514e47', 16, Math.PI / 2)
  k.cyl(x, y, 0.466, 0.33, 0.33, 0.082, 'metal:#ab8656', 16, Math.PI / 2)
  k.cyl(x, y, 0.648, 0.058, 0.292, 0.31, 'metal:#332f2c', 16, Math.PI / 2)
}

function slot({ k, grade, holes }: Wall, x: number) {
  const sill = grade(x) + 0.115
  const head = 6.14,
    h = head - sill,
    y = (head + sill) / 2
  holes.push(opening(x, 0.954, sill, head, 0.18))
  panel(k, x, y, -0.18, 0.954, h, 'glass:#3e5056', 1, 0.46)
  for (const side of [-1, 1]) {
    panel(k, x + side * 0.431, y, -0.16, 0.087, h, frame)
    k.box(x + side * 0.617, (head + sill - 0.3) / 2, 0.11, 0.285, h + 0.3, 0.218, brick)
  }
  for (const dy of [0.063, 2.43, h - 0.12]) k.box(x, sill + dy, -0.115, 0.954, 0.088, 0.106, frame)
}

function west(wall: Wall) {
  const { k, w, grade } = wall
  for (const x of [-10.97, -4.84, 2.55, 10.89]) slot(wall, x)
  k.box(0, 7.57, 0.125, w, 2.86, 0.25, brick)
  k.box(0, 9.029, 0.169, w, 0.06, 0.244, felt)
  for (const x of [-4.84, 2.55]) {
    k.box(x, 6.45, 0.482, 0.079, 0.064, 0.51, 'metal:#53514a')
    k.box(x, 6.412, 0.727, 0.392, 0.105, 0.254, frame)
  }
  fan(k, -8.2, grade(-8.2))
  const letters = { font: 'Arial,sans-serif', height: 1.03, border: false, raised: true, tracking: 0.035 }
  k.sign(8.69, 7.84, 0.327, 4.78, 1.29, 'Whittle', 'transparent', '#4f5763', 0, letters)
  k.sign(8.69, 6.85, 0.327, 4.78, 0.847, 'Laboratory', 'transparent', '#464c56', 0, letters)
  // Dark spiral beside the two lines of raised lettering.
  let x = 5.26,
    y = 7.37
  for (let i = 1; i <= 24; i++) {
    const a = i * 0.325,
      r = 0.153 + i * 0.037
    const u = 5.26 + r * 0.75 * Math.cos(a),
      v = 7.37 + r * Math.sin(a)
    stroke(k, x, y, u, v, 0.31, 0.123 - 0.003 * i, 'metal:#494952')
    x = u
    y = v
  }
}

// Saunders Boston extension on the north-west corner. Its aluminium
// casing hangs out above a low brick base and a full-width inlet.
function windTunnel({ k, w }: Wall) {
  k.box(0, 6.255, 0.16, w, 4.05, 0.345, 'metal:#a2afb8')
  k.box(0, 4.263, 0.1, w, 0.12, 0.563, 'metal:#545f64')
  k.box(0, 8.265, 0.213, w, 0.114, 0.418, 'metal:#c1c7c7')
  louvres(k, 0, 6.26, 0.354, w - 1.49, 2.56, 11)
  for (const side of [-1, 1]) k.box(side * (w / 2 - 0.72), 6.26, 0.391, 0.094, 2.63, 0.144, frame)
}

function halls(k: Kit, site: Feature) {
  // The junctions with the new wing follow the corners of the two old
  // halls. The service court now opens to the east.
  const p = site.points
  const south = labWalls(k, site, lowSpeed)
  labRoof(k, [p[1], p[2], p[16], p[0]], lowSpeed)
  south(p[2], p[16], west)
  south(p[16], p[0], (wall) => {
    for (const x of [-15.97, -9.77, -2.98, 3.38, 9.83, 15.98]) slot(wall, x)
    k.box(0, 7.569, 0.116, wall.w, 2.858, 0.241, brick)
    k.box(0, 9.03, 0.17, wall.w, 0.064, 0.22, felt)
  })
  south(p[0], p[1], (wall) => {
    for (const x of [-8.66, 8.65]) slot(wall, x)
    serviceDoor(wall, 5.51, 1.76, 2.59, 'enamel:#918f87')
    louvres(wall.k, -1.05, 6.49, 0.03, 12.54, 1.82, 8)
  })
  south(p[1], p[2], (wall) => {
    for (const x of [-15.87, -9.8, 3.57, 15.96]) slot(wall, x)
    serviceDoor(wall, -3.1, 3.58, 4.52, 'metal:#777e7f')
    louvres(k, 10.24, 4.64, 0.03, 4.23, 1.13, 7)
  })

  const join = mix(p[12], p[13], 0.574)
  const north = labWalls(k, site, highSpeed)
  labRoof(k, p.slice(5, 14), highSpeed)
  north(p[11], p[12], (wall) => {
    slot(wall, -8.64)
    slot(wall, 8.35)
    louvres(k, 0, 5.4, 0.027, 8.13, 1.45, 7)
  })
  north(p[12], join, (wall) => {
    for (const x of [-10.34, -3.67, 3.58, 10.07]) slot(wall, x)
  })
  north(join, p[13], windTunnel)
  north(p[5], p[6], windTunnel)
  north(p[6], p[7])
  north(p[7], p[8])
  north(p[8], p[9], (wall) => serviceDoor(wall, 1.68, 1.21, 2.37, 'enamel:#817a6d'))
  north(p[9], p[10], (wall) => {
    serviceDoor(wall, -4.73, 3.68, 4.25, 'enamel:#948b78')
    louvres(k, 1.21, 6.54, 0.022, 13.72, 1.42, 8)
  })
  north(p[10], p[11])
}

export default {
  id: 'r2192012',
  name: 'Whittle Laboratory',
  view: [-1746.7, -856.35, -1743.9, -870.95, 4.71],
  eaves: labHeight,
  roofRise: 0,
  wall: 'metal:#e0e3e5',
  roof: felt,
  mass(k, site) {
    halls(k, site)
    innovation(k, site)
    return true
  },
} satisfies BuildingDetail
