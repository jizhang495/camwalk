import { streetThreshold } from '../coreFrontage'
import type { Kit } from '../kit'
import { along, camber, levelPoint, pitch } from './laundressMasonry'
import type { BuildingDetail, Elevation } from './types'

const id = 'w136330934'
const brick = 'stock:#cfbfa8',
  cement = 'stone:#b6aea0',
  joinery = '#eeeae0',
  blue = '#303f5a',
  slate = 'slate:#77767a'
const eave = 5.82,
  ridge = 8.02

function surround(k: Kit, x: number, bottom: number, top: number, w: number) {
  k.box(x, (top + bottom) / 2, 0.032, w + 0.17, top - bottom, 0.084, '#534c40')
  camber(k, x, top + 0.095, 0.078, w + 0.17, 0.096, '#534c40', '#9e866f', '#ad977f')
}

// The outer two lights continue past the centre vent on the first floor.
function workshopWindow(k: Kit, x: number, bottom: number, top: number, w: number, upper: boolean) {
  const h = top - bottom,
    y = top - h / 2
  surround(k, x, bottom, top, w)
  k.box(x, y, 0.081, w, h, 0.058, joinery)
  k.box(x, y, 0.111, w - 0.12, h - 0.113, 0.036, upper ? 'glass:#485266' : 'glass:#373e46')
  for (const side of [-1, 1]) k.box(x + side * w * 0.24, y, 0.135, 0.062, h, 0.052, joinery)
  k.box(x, top - h * 0.31, 0.134, upper ? w * 0.47 : w, 0.069, 0.042, joinery)
  k.box(x, bottom - 0.047, 0.089, w + 0.235, 0.096, 0.267, cement)
}

// The high bracket is the cut-off front of a real bicycle. Hang the frame
// perpendicular to the wall, with the tyre well above a walker's head.
function wheelSign(k: Kit, x: number, y: number) {
  const red = 'enamel:#ac2822',
    steel = 'metal:#c8c5bd'
  k.at(x, y, 0.56, -Math.PI / 2, () => {
    const r = 0.356
    for (let i = 0; i < 20; i++) {
      const t = (i * Math.PI) / 10,
        u = t + Math.PI / 10
      const dx = r * Math.cos(t),
        dy = r * Math.sin(t)
      k.rod(dx, dy, 0, r * Math.cos(u), r * Math.sin(u), 0, 0.024, '#272526', 6)
      if (i % 2 === 0) k.rod(0, 0, 0, dx, dy, 0, 0.005, steel, 4)
    }
    k.rod(-0.56, 0.34, 0, -0.56, 0.94, 0, 0.024, red)
    k.rod(-0.56, 0.79, 0, -0.042, 0.69, 0, 0.022, red)
    k.rod(-0.56, 0.41, 0, -0.022, 0.64, 0, 0.024, red)
    k.rod(0, 0, -0.042, -0.045, 0.99, -0.022, 0.022, red)
    k.rod(-0.045, 0.99, -0.022, -0.228, 1.04, -0.022, 0.017, red)
    k.rod(-0.223, 1.04, -0.15, -0.223, 1.04, 0.15, 0.018, red)
    k.cyl(0.122, 0.702, 0, 0.191, 0.118, 0.216, '#735138', 8, 0, 0, -0.19)
    k.cyl(0.141, 0.808, 0, 0.208, 0.208, 0.024, '#543b2b', 8, 0, 0, -0.19)
  })
}

function lane(k: Kit, face: Elevation) {
  const grade = streetThreshold(k, id, face, -5.31)
  k.box(0, 0.068, 0.011, face.w, 0.892, 0.028, 'stock:#ab9e8b')
  k.box(0, eave - 0.045, 0.064, face.w + 0.08, 0.156, 0.224, 'metal:#7b7b75')
  for (const [x, w] of [
    [-3.24, 1.33],
    [-1.2, 1.35],
    [1.23, 1.55],
    [3.55, 1.44],
    [5.63, 1.16],
  ])
    workshopWindow(k, x, 3.673, 5.295, w, true)

  // Tall boarded loading hatch over the glazed shop entrance.
  const door = -5.31
  surround(k, door, 3.032, 5.298, 1.434)
  k.box(door, 4.15, 0.088, 1.434, 2.286, 0.095, joinery)
  k.box(door, 4.883, 0.138, 1.27, 0.68, 0.028, 'glass:#485568')
  for (const dx of [-0.37, 0, 0.37]) k.box(door + dx, 4.883, 0.158, 0.04, 0.68, 0.052, joinery)
  for (let i = -3; i <= 3; i++) k.box(door + i * 0.17, 3.771, 0.14, 0.012, 1.475, 0.012, '#d3cdc3')
  k.box(door, 2.997, 0.119, 1.642, 0.091, 0.224, blue)
  surround(k, door, grade, 2.61, 1.408)
  k.box(door, (grade + 2.605) / 2, 0.078, 1.455, 2.605 - grade, 0.067, 'glass:#242b2e')
  for (const x of [door - 0.662, door + 0.148, door + 0.662])
    k.box(x, (grade + 2.604) / 2, 0.121, 0.076, 2.604 - grade, 0.084, joinery)
  k.box(door, grade + 0.139, 0.112, 1.38, 0.256, 0.085, blue)
  k.box(door, grade, 0.118, 1.586, 0.114, 0.248, cement)
  k.box(door + 0.027, grade + 1.111, 0.179, 0.164, 0.037, 0.064, 'metal:#d4c8a2')
  for (const x of [-3.24, -1.2]) {
    surround(k, x, 1.003, 2.638, 1.347)
    k.box(x, 1.82, 0.075, 1.36, 1.638, 0.059, joinery)
    k.box(x, 1.82, 0.107, 1.233, 1.522, 0.043, 'glass:#3d4650')
    k.box(x, 0.951, 0.113, 1.526, 0.09, 0.223, blue)
  }
  for (const [x, w] of [
    [1.23, 1.901],
    [3.65, 1.229],
    [5.641, 1.098],
  ])
    workshopWindow(k, x, 0.874, 2.275, w, false)
  k.rod(-0.189, -0.21, 0.122, -0.189, eave, 0.122, 0.062, 'metal:#8c8983')
  for (const y of [0.742, 2.931, 5.31]) k.box(-0.189, y, 0.085, 0.205, 0.055, 0.132, '#6b6b65')

  wheelSign(k, -6.433, Math.max(2.803, grade + 2.77))
  // Three wall baskets and the workshop board occupy the narrow brick pier.
  for (const y of [0.811, 1.39, 1.99]) {
    k.cyl(-6.428, grade + y, 0.033, 0.186, 0.126, 0.286, '#b46e43', 8, 0.13)
    for (const v of [-0.084, 0.03, 0.131]) {
      const radius = 0.168 + v * 0.213
      k.cyl(-6.428, grade + y + v, 0.033 + v * 0.13, radius, radius, 0.021, '#875033', 8, 0.13)
    }
    k.cyl(-6.428, grade + y + 0.147, 0.052, 0.159, 0.159, 0.01, '#583c29', 8, 0.13)
    k.box(-6.428, grade + y + 0.188, 0.061, 0.036, 0.124, 0.084, 'metal:#513d32')
  }
  k.box(-6.395, grade + 0.357, 0.091, 0.531, 0.694, 0.084, '#2a3036')
  k.sign(-6.395, grade + 0.495, 0.141, 0.486, 0.157, 'WORKSHOP', '#2a3036', '#f5ebd9', 0, { font: 'Georgia' })
  k.sign(-6.395, grade + 0.235, 0.141, 0.437, 0.116, 'Repairs', '#2a3036', '#efe6d3', 0, { font: 'Georgia' })
}

export default {
  id,
  name: 'Laundress Lane cycle workshop',
  tenantUnverified: true,
  view: [-111.14, 228.963, -106.301, 234.022, 2.377],
  wall: brick,
  eaves: eave,
  roof: slate,
  roofRise: 0,
  extra(k, { points: [a, b, c, d] }) {
    const north = levelPoint(along(a, b, 0.5), ridge),
      south = levelPoint(along(c, d, 0.5), ridge)
    pitch(k, levelPoint(b, eave), levelPoint(c, eave), south, north, slate)
    pitch(k, levelPoint(d, eave), levelPoint(a, eave), north, south, slate)
    k.rod(...north, ...south, 0.097, '#6a6663')
  },
  facade(k, face) {
    const { w, yaw } = face
    if (Math.sin(yaw) < -0.9) lane(k, face)
    if (Math.abs(Math.cos(yaw)) > 0.9) {
      k.tri([-w / 2, eave, 0], [w / 2, eave, 0], [0, ridge, 0], brick)
      if (Math.cos(yaw) < 0) {
        // The older courses and partly screened window continue into the yard.
        k.box(0, 1.103, 0.009, w, 2.998, 0.034, 'stock:#958573')
        for (const x of [-1.86, 1.79]) workshopWindow(k, x, 3.464, 5.215, 1.723, true)
        workshopWindow(k, 1.457, 0.695, 2.12, 1.718, false)
        k.box(3.492, 3.934, 0.042, 0.771, 0.933, 0.044, '#dbd4bf')
        k.sign(3.492, 4.046, 0.069, 0.701, 0.346, 'CYCLES', '#dbd4bf', '#454e55', 0, { font: 'Georgia' })
        k.sign(3.492, 3.726, 0.069, 0.698, 0.201, 'REPAIRS', '#dbd4bf', '#454e55')
      }
    }
    return true
  },
} satisfies BuildingDetail
