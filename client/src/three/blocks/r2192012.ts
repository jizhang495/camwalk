import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { mix, opening, panel, stroke, type Point } from './botolphMasonry'
import type { BuildingDetail } from './types'
import { brick, felt, labRoof, labWalls, louvres, serviceDoor, type Wall } from './whittleWalls'

// The outline still describes the laboratory before the 2023–26 redevelopment.
// https://www.geograph.org.uk/photo/6069498 (2019), /photo/7720686 (2022).
const lowSpeed = 9
const highSpeed = 8.26
const offices = 4.18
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
  const p = site.points
  const split = mix(p[19], p[0], 0.421)
  const south = labWalls(k, site, lowSpeed)
  labRoof(k, [p[17], p[18], p[19], split], lowSpeed)
  south(p[18], p[19], west)
  south(p[19], split, (wall) => {
    for (const x of [-15.97, -9.77, -2.98, 3.38, 9.83, 15.98]) slot(wall, x)
    k.box(0, 7.569, 0.116, wall.w, 2.858, 0.241, brick)
    k.box(0, 9.03, 0.17, wall.w, 0.064, 0.22, felt)
  })
  south(split, p[17], undefined, offices)
  south(p[17], p[18], (wall) => {
    for (const x of [-15.87, -9.8, 3.57, 15.96]) slot(wall, x)
    serviceDoor(wall, -3.1, 3.58, 4.52, 'metal:#777e7f')
    louvres(k, 10.24, 4.64, 0.03, 4.23, 1.13, 7)
  })

  const join = mix(p[5], p[6], 0.574)
  const north = labWalls(k, site, highSpeed)
  labRoof(k, p.slice(4, 13), highSpeed)
  north(p[4], p[5], (wall) => {
    slot(wall, -8.64)
    slot(wall, 8.35)
    louvres(k, 0, 5.4, 0.027, 8.13, 1.45, 7)
  })
  north(p[5], join, (wall) => {
    for (const x of [-10.34, -3.67, 3.58, 10.07]) slot(wall, x)
  })
  north(join, p[6], windTunnel)
  north(p[6], p[7], windTunnel)
  north(p[7], p[8], windTunnel)
  north(p[8], p[9])
  north(p[9], p[10])
  north(p[10], p[11], (wall) => serviceDoor(wall, 1.68, 1.21, 2.37, 'enamel:#8b8678'))
  north(p[11], p[12], (wall) => {
    serviceDoor(wall, -4.73, 3.68, 4.25, 'enamel:#817a6d')
    louvres(k, 1.21, 6.54, 0.022, 13.72, 1.42, 8)
    for (const x of [-5.68, 1.21, 8.1]) k.box(x, 6.54, 0.081, 0.099, 1.54, 0.214, frame)
  })
  north(p[12], p[4], undefined, offices)
  return split
}

function lights({ k, holes }: Wall, x: number, width: number, count = 3) {
  const sill = 0.943,
    head = 2.973
  holes.push(opening(x, width, sill, head))
  panel(k, x, 1.958, -0.16, width, head - sill, x < 0 ? 'glass:#55646d' : 'glass:#4c5961', 0.96, 0.57)
  for (let i = 0; i <= count; i++) {
    const u = x + (width - 0.067) * (i / count - 0.5)
    panel(k, u, 1.958, -0.112, 0.065, head - sill, frame)
  }
  k.box(x, 2.49, -0.095, width, 0.065, 0.113, frame)
  k.box(x, sill, -0.048, width + 0.073, 0.081, 0.252, 'stone:#b8ad96')
}

function entrance(wall: Wall) {
  const { k, grade, holes } = wall
  lights(wall, -5.32, 4.14)
  lights(wall, -1.57, 2.15, 2)
  lights(wall, 5.85, 3.36)
  const x = 1.55
  const step = grade(x) + 0.034
  holes.push(opening(x, 3.45, step, 3, 0.19))
  panel(k, x, (3 + step) / 2, -0.19, 3.45, 3 - step, 'glass:#38464e')
  for (const dx of [-1.684, -1.02, 0, 1.02, 1.684])
    k.box(x + dx, (3 + step) / 2, -0.126, 0.081, 3 - step, 0.12, frame)
  for (const dx of [-0.134, 0.134]) k.box(x + dx, step + 1.19, -0.046, 0.046, 0.62, 0.077, 'metal:#d1cec0')
  for (const dy of [0.122, 1.002, 2.35])
    k.box(x, step + dy, -0.077, 3.45, dy < 0.2 ? 0.243 : 0.079, 0.081, frame)
  k.box(x, step - 0.083, -0.007, 3.52, 0.167, 0.385, 'stone:#bdb6aa')
  k.box(x, 3.152, 0.61, 4.35, 0.184, 1.34, frame)
  k.box(x, 3.057, 0.61, 4.29, 0.047, 1.3, '#e7deca')
}

export default {
  id: 'r2192012',
  name: 'Whittle Laboratory',
  view: [-1748.534, -883.34, -1727.84, -881.244, 4.05],
  eaves: lowSpeed,
  roofRise: 0,
  wall: brick,
  roof: felt,
  mass(k, site) {
    const p = site.points
    const split = halls(k, site)
    const face = labWalls(k, site, offices)
    labRoof(k, [split, ...p.slice(0, 5), ...p.slice(12, 18)], offices, site.holes)
    face(p[12], p[13], entrance)
    face(p[13], p[14], (wall) => lights(wall, 0, 2.53, 2))
    face(p[14], p[15])
    face(p[15], p[16], (wall) => louvres(k, 0, 2.41, 0.022, 6.47, 0.96, 6))
    face(p[16], p[17])
    face(split, p[0], (wall) => {
      for (const x of [-20.64, -15.85, -11.06, -6.27, -1.48, 3.31, 8.1, 12.89]) lights(wall, x, 3.72)
      lights(wall, 19.35, 5.29, 4)
    })
    face(p[0], p[1], (wall) => {
      for (const x of [-5.53, 0, 5.53]) lights(wall, x, 4.24)
    })
    face(p[1], p[2], (wall) => lights(wall, -1.24, 5.58, 4))
    face(p[2], p[3], (wall) => {
      for (const x of [-8.31, -3.47, 1.37, 6.21]) lights(wall, x, 3.86)
      serviceDoor(wall, 9.55, 1.12, 2.23, 'enamel:#6d7168')
    })
    face(p[3], p[4], (wall) => {
      for (const x of [-7.27, -1.79, 3.69]) lights(wall, x, 4.19)
    })
    for (const loop of site.holes ?? []) {
      loop.forEach((a, i) =>
        face(a, loop[(i + 1) % loop.length], (wall) => {
          const n = wall.w > 10 ? 3 : 2
          const step = (wall.w - 0.89) / n
          for (let j = 0; j < n; j++) lights(wall, (j - (n - 1) / 2) * step, step - 0.74, 2)
        })
      )
    }

    // Ventilation turrets above the write-up and seminar room extension.
    k.at(-1652.6, offices, -870.08, -0.119, () => {
      for (const z of [-3.75, 3.75]) {
        k.box(0, 0.468, z, 1.43, 0.94, 1.44, 'metal:#565f61')
        for (const y of [0.53, 0.73, 0.93]) k.box(0, y, z, 1.59, 0.082, 1.59, frame)
        k.box(0, 1.05, z, 1.75, 0.16, 1.75, 'metal:#b5bab4')
      }
    })
    return true
  },
} satisfies BuildingDetail
