import { ShapeUtils, Vector2 } from 'three'
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { chalk, iron, light, pairedDoor, panel, stone } from './physiologyLabs'
import type { BuildingDetail } from './types'

// D040, Anatomy. The western laboratory has a glazed rooftop lantern.
// At the east end the lecture theatre turns the corner below the main block.
const brick = 'stock:#af9793'
const zinc = 'metal:#709394'
const lead = 'metal:#7f8786'
const roof = 'slate:#8d8b84'
const base = 8.08
const westTop = 13.5
const eastTop = 16

function parapet(k: Kit, w: number, y: number) {
  k.box(0, y, 0.019, w + 0.106, 0.134, 0.24, lead)
  for (const dy of [0.435, 0.794]) k.box(0, y + dy, 0.014, w, 0.04, 0.045, iron)
  const n = Math.ceil(w / 2.65)
  for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), y + 0.404, 0.015, 0.038, 0.831, 0.038, iron)
}

function upper(k: Kit, ring: Vec2[], top: number) {
  const points = ring.map((p) => new Vector2(...p))
  const p = (i: number): [number, number, number] => [ring[i][0], top, ring[i][1]]
  for (const [a, b, c] of ShapeUtils.triangulateShape(points, [])) k.tri(p(a), p(c), p(b), roof)
  for (let i = 0; i < ring.length; i++) {
    const [ax, az] = ring[i],
      [bx, bz] = ring[(i + 1) % ring.length]
    const w = Math.hypot(bx - ax, bz - az)
    k.at((ax + bx) / 2, 0, (az + bz) / 2, Math.atan2(az - bz, bx - ax), () => {
      k.box(0, (top + base) / 2, -0.098, w + 0.016, top - base, 0.21, brick)
      k.box(0, top - 0.071, -0.019, w + 0.154, 0.205, 0.354, top === eastTop ? 'stone:#decdb4' : lead)
    })
  }
}

// Broad opening casement with a narrow hopper and an opaque kick panel.
function steel(k: Kit, x: number, y: number, w: number, h: number, window = 0) {
  const pane = ['glass:#556a79', 'glass:#465160', 'glass:#7c8890', 'glass:#536371'][window % 4]
  light(k, x, y, w, h, 1, 1, { pane })
  panel(k, x, y + h - 0.364, 0.09, w, 0.058, chalk)
  panel(k, x, y + 0.238, 0.09, w, 0.038, chalk)
  panel(k, x + (window % 2 ? 1 : -1) * w * 0.305, y + h / 2 - 0.068, 0.101, 0.036, h - 0.59, chalk)
  if (y > 6) panel(k, x, y + h + 0.046, 0.083, w + 0.132, 0.089, 'stone:#cac4b5')
  else k.box(x, y + h + 0.046, 0.058, w + 0.132, 0.089, 0.142, 'stone:#cac4b5')
}

function researchWing(k: Kit, w: number, count: number, low: boolean) {
  const spacing = (w - 0.991) / count
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * spacing
    if (low) {
      steel(k, x, 0.413, 1.29, 1.74, i)
      steel(k, x, 3.763, 1.29, 2.124, i + 1)
    }
    steel(k, x, 7.793, 1.29, 2.051, i + 2)
    steel(k, x, 11.32, 1.29, 2.041, i + 3)
    light(k, x, 14.826, 1.069, 0.429, 1, 1, { surround: stone })
  }
}

function portal(k: Kit) {
  // Cast-glass stair screen with a single intermediate horizontal joint.
  light(k, -0.373, 2.084, 2.233, 10.272, 11, 52, { pane: 'glass:#839da3', paint: '#bfc7c3' })
  k.box(-0.373, 6.398, 0.103, 2.243, 0.1, 0.069, '#888479')
  const x = 2.104,
    landing = 1.976
  k.box(x, 3.488, 0.019, 2.058, 3.049, 0.077, '#3c3430')
  pairedDoor(k, x, landing, 1.476, 2.544, iron, 2.052)
  k.at(x, 0, 0.042, 0, () => light(k, 0, 4.527, 1.432, 0.454, 2, 1, { paint: iron }))
  for (const s of [-1, 1]) k.box(x + s * 0.891, 3.505, 0.118, 0.256, 3.158, 0.2, stone)
  k.box(x, 5.365, 0.089, 2.058, 0.747, 0.231, stone)
  k.box(x, 5.008, 0.113, 2.288, 0.108, 0.269, 'stone:#bba88c')
  k.sign(x, 5.408, 0.214, 1.69, 0.366, 'ANATOMY', '#d0bc9c', '#77604c', 0, {
    font: 'serif',
    tracking: 0.08,
    weight: 400,
  })
  // The run follows the face to the left of D040-A. Flatten its depth
  // so that the apron and handrail stay on the mapped building edge.
  for (let i = 0; i < 11; i++) {
    const y = (landing * (i + 1)) / 11
    const u = -1.826 + i * 0.282
    k.box(u, y / 2, 0.083, 0.282, y, 0.232, brick)
    k.box(u, y - 0.058, 0.117, 0.29, 0.118, 0.24, 'portland:#d9cdb6')
    if (i % 2 === 0) k.box(u, y + 0.427, 0.211, 0.042, 0.949, 0.044, iron)
  }
  k.rod(-1.835, 1.069, 0.214, 0.994, 2.871, 0.214, 0.029, iron)
  k.box(2.379, 0.986, 0.048, 2.479, 1.973, 0.23, brick)
  k.box(2.38, landing - 0.043, 0.104, 2.492, 0.084, 0.276, stone)
  for (const u of [1.19, 2.34, 3.57]) k.box(u, 2.416, 0.21, 0.047, 0.927, 0.044, iron)
  for (const y of [2.62, 2.857]) k.box(2.274, y, 0.219, 2.594, 0.047, 0.051, iron)
  k.cyl(3.046, 0.931, 0.169, 0.332, 0.332, 0.084, iron, 16, Math.PI / 2)
  k.box(-1.746, 1.623, 0.071, 0.448, 0.673, 0.142, '#46342a')
  panel(k, -1.746, 1.647, 0.151, 0.338, 0.422, '#e2d9c5')
}

function northFront(k: Kit, w: number) {
  for (let i = 0; i < 9; i++) {
    const x = -5.158 + 1.481 * i
    if (i === 0) pairedDoor(k, x, 0, 1.062, 2.215, '#53463d', 0.455)
    else steel(k, x, 0.432, 1.091, 1.803, i + 3)
    steel(k, x, 3.789, 1.099, 2.045, i + 1)
    steel(k, x, 7.653, 1.099, 2.079, i + 2)
  }
  steel(k, -7.048, 7.653, 1.109, 2.079)
  for (let i = 0; i < 6; i++) light(k, -7.073 + i * 2.732, 11.079, 1.104, 1.43, 1, 2)
  parapet(k, w, westTop)
  k.at(0, 0, -0.578, 0, () => {
    k.box(0, 14.613, -5.85, 16.002, 2.252, 11.7, zinc)
    light(k, 0, 13.706, 15.671, 1.731, 20, 2, { paint: '#525c5e', pane: 'glass:#859caf' })
    k.box(0, 15.632, -5.851, 16.208, 0.242, 11.871, zinc)
  })
}

function westEnd(k: Kit) {
  for (let i = 0; i < 4; i++) {
    const x = -12.592 + i * 2.021
    steel(k, x, 0.413, 1.321, 1.759, i)
    steel(k, x, 3.769, 1.321, 2.089, i + 1)
    steel(k, x, 7.654, 1.321, 2.081, i + 2)
  }
  for (let i = 0; i < 6; i++) k.box(-9.468, 11.108 + i * 0.231, 0.047, 7.902, 0.103, 0.134, '#635044')
  k.box(-3.967, 9.511, 0.323, 0.746, 2.323, 0.722, lead)
  k.box(-3.967, 9.511, 0.693, 0.589, 1.547, 0.084, '#464b4d')
  k.at(-8.181, 0, 0, 0, () => parapet(k, 16.33, westTop))
  k.box(-9.742, 15.209, -1.241, 6.05, 3.742, 2.033, zinc)
  for (let i = 0; i < 7; i++) k.box(-12.38 + i * 0.867, 15.206, -0.219, 0.046, 3.748, 0.065, '#557879')
}

function lowWing(k: Kit, start: number, w: number, door?: number) {
  const count = Math.max(1, Math.floor(w / 2.827))
  const pitch = w / count
  for (let i = 0; i < count; i++) {
    const x = start + pitch * (i + 0.5)
    if (door === undefined || Math.abs(x - door) > 1.643)
      light(k, x, 0.819, 1.814, 1.794, 3, 2, { sill: stone })
    light(k, x, 3.845, 1.813, 1.979, 3, 2, { sill: stone })
    light(k, x, 7.006, 1.813, 1.817, 3, 2)
  }
  if (door !== undefined) pairedDoor(k, door, 0.009, 1.581, 2.326, '#5a4841', 1.167)
}

function theatre(k: Kit, w: number, side: boolean) {
  for (const y of [4.817, 6.267]) k.box(0, y, 0.019, w + 0.036, 0.142, 0.113, stone)
  if (w > 8) {
    light(k, 0, 4.847, w - 1.269, 1.349, 11, 1, { paint: '#d2c8b5' })
    for (const x of [-3.031, 2.381]) light(k, x, 0.906, 2.064, 0.621, 3, 1, { sill: stone })
  } else if (side) {
    k.box(-1.411, 4.29, 0.049, 1.014, 2.173, 0.123, iron)
    light(k, 0.81, 4.852, 0.826, 1.335, 1, 1, { sill: stone })
    for (let i = 0; i < 16; i++) {
      const x = -0.95 + i * 0.208
      const y = 3.221 - i * 0.201
      k.box(x, y, 0.075, 0.236, 0.074, 0.236, iron)
      if (i % 3 === 0) k.box(x, y + 0.429, 0.19, 0.032, 0.875, 0.033, iron)
    }
    k.rod(-0.978, 4.104, 0.19, 2.198, 1.052, 0.19, 0.025, iron)
  } else {
    light(k, 0, 4.851, 0.864, 1.326, 1, 1, { sill: stone })
    light(k, 0, 0.925, 0.601, 0.627, 1, 1)
  }
  parapet(k, w, base)
}

const model: BuildingDetail = {
  id: 'w28342897',
  name: 'Anatomy glass stair',
  view: [326.584, 236.748, 320.475, 252.515, 7.514],
  wall: brick,
  eaves: base,
  roofRise: 0,
  roof,
  extra(k, { points: p }) {
    // The survey ridge crosses the northern bar. End the high walls
    // behind the low curved theatre, preserving all mapped ground edges.
    const frontEast: Vec2 = [354.447, 243.411],
      rearEast: Vec2 = [359.947, 255.626]
    const west: Vec2 = [311.618, 275.647],
      joint: Vec2 = [330.389, 268.414]
    upper(k, [west, p[13], p[14], p[15], p[17], p[18], joint], 9.783)
    upper(k, [p[8], p[9], p[10], p[11], p[12], west, joint], westTop)
    upper(k, [frontEast, p[7], p[8], joint, p[18], p[19], rearEast], eastTop)
    k.at(347.778, 0, 246.156, Math.atan2(-5.489, -13.337), () => researchWing(k, 14.418, 7, false))
    k.at(357.197, 0, 249.519, Math.atan2(12.215, -5.5), () => {
      for (const base of [7.792, 11.32])
        for (let i = 0; i < 4; i++) steel(k, -3.553 + i * 2.313, base, 1.524, 2.098, i)
      k.box(-4.869, 12.145, 0.081, 0.228, 7.809, 0.267, lead)
      k.box(-3.851, 16.604, -1.531, 1.049, 3.447, 1.237, brick)
      for (const x of [-4.086, -3.668]) k.cyl(x, 18.627, -1.49, 0.121, 0.123, 1.082, lead, 7)
    })
  },
  facade(k, { x, z, w }) {
    if (z < 250) theatre(k, w, z > 242 && w > 4 && w < 5)
    else if (x < 315 && w > 30) {
      westEnd(k)
      lowWing(k, 0, 16.336)
    } else if (x < 315) northFront(k, w)
    else if (x < 323 && z < 255) {
      portal(k)
      parapet(k, w, westTop)
    } else if (x < 325 && z < 255) {
      for (let i = 0; i < 6; i++) {
        const y = 1.779 + i * 1.81
        k.cyl(0.423, y, 0.043, 0.418, 0.418, 0.12, '#53433a', 12, Math.PI / 2)
        k.cyl(0.423, y, 0.099, 0.325, 0.325, 0.055, chalk, 12, Math.PI / 2)
        k.cyl(0.423, y, 0.132, 0.273, 0.273, 0.017, 'glass:#6c818f', 12, Math.PI / 2)
      }
    } else if (z < 255) {
      researchWing(k, w, 9, true)
      k.box(-3.706, 7.995, 0.096, 0.141, 15.96, 0.176, lead)
      k.box(1.483, 7.19, 0.098, 0.092, 14.35, 0.111, iron)
    } else if (z > 267) lowWing(k, -w / 2, w, z > 290 && w > 20 ? 9.012 : undefined)
    else if (x < 350) researchWing(k, w, 8, true)
    return true
  },
}
export default model
