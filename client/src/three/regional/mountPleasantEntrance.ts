import type { Vec2 } from '../../geo'
import { absolute, rigid, terrain, type Kit } from '../kit'
import { clump } from '../plants'
import type { Opening } from './homeBlockPlan'
import { coat, panel, sheet } from './homeFinish'
import {
  arrivalLevel,
  flight,
  gate,
  halfway,
  landing,
  lips,
  landings,
  lower,
  marker,
  intercom,
  lights,
  release,
  road,
  roadYaw,
  second,
  resting,
  stairBase,
  stairTop,
  terraceStart,
  terraceWidth,
  totem,
} from './places/plans/mountPleasantHalls'
import { pave } from './placeParts'

// AccessAble, St Edmund's College, Getting To and Around, views 3–6,
// and Outside Access, Block D. Camera dates 9 September 2025 where present.
// https://www.accessable.co.uk/st-edmund-s-college/access-guides/mount-pleasant-halls-meeting-room
const iron = 'metal:#87909b'
const trim = '#262932'
const steel = 'metal:#afb5b9'
const stone = 'stone:#e2d6c2'
const light = '#f3efe4'
const blue = '#1885b0'

function stand(k: Kit, [x, z]: Vec2, paint: () => void, yaw = roadYaw, elevation = k.ground(x, z)) {
  rigid(k, elevation, () => k.at(x, 0, z, yaw, paint))
}

// Enamel shield on the small college nameplate and on the wayfinding blade.
function shield(k: Kit, x: number, y: number, z: number, size: number) {
  const w = size / 2
  sheet(k, x - w, x + w, y - w * 0.39, y + w, z, light)
  k.tri([x - w, y - w * 0.39, z], [x, y - w * 1.42, z], [x + w, y - w * 0.39, z], light)
  sheet(k, x - w * 0.83, x, y - w * 0.32, y + w * 0.83, z + 0.002, '#ac4d41')
  sheet(k, x, x + w * 0.83, y - w * 0.32, y + w * 0.83, z + 0.002, '#525778')
  for (const u of [-0.45, 0.45])
    for (const v of [0, 0.52]) {
      const a = x + u * w,
        b = y + v * w
      sheet(k, a - 0.16 * w, a + 0.16 * w, b - 0.12 * w, b + 0.12 * w, z + 0.004, '#eee3c1')
    }
}

function grille(k: Kit) {
  // One 1.4 m leaf. The adjacent fixed bars carry the college plate.
  stand(k, gate[0], () => {
    for (const u of [0, 1.46]) {
      k.box(u, 0.846, 0, 0.079, 1.857, 0.08, iron)
      k.box(u, 1.78, 0, 0.083, 0.018, 0.084, '#777c83')
    }
    for (const u of [0.095, 1.38]) k.box(u, 0.91, 0, 0.04, 1.667, 0.043, iron)
    for (const y of [0.091, 1.611]) k.box(0.738, y, 0, 1.32, 0.039, 0.043, iron)
    for (let i = 1; i <= 10; i++) k.box(0.095 + i * 0.117, 0.926, 0, 0.019, 1.639, 0.021, iron)
    for (const y of [0.151, 1.51]) {
      k.box(0.043, y, 0.018, 0.141, 0.043, 0.045, iron)
      k.cyl(0.051, y, 0.043, 0.021, 0.021, 0.095, steel, 6)
    }
    // Surface closer, latch case and the large rectangular D pulls.
    k.box(0.37, 0.067, 0.033, 0.634, 0.048, 0.063, 'metal:#90949c')
    k.box(1.369, 1.237, 0, 0.139, 0.29, 0.097, trim)
    for (const face of [-1, 1]) {
      const z = face * 0.122
      for (const y of [1.111, 1.355]) k.box(1.245, y, z, 0.345, 0.038, 0.042, iron)
      k.box(1.084, 1.233, z, 0.042, 0.273, 0.046, iron)
      k.box(1.391, 1.23, face * 0.078, 0.077, 0.283, 0.126, trim)
      for (const y of [1.142, 1.32]) k.cyl(1.39, y, face * 0.147, 0.009, 0.009, 0.013, steel, 6, Math.PI / 2)
    }
    k.box(2.027, 1.267, 0.036, 0.451, 0.219, 0.034, '#34313a')
    k.box(2.027, 1.267, 0.014, 0.448, 0.209, 0.012, '#487195')
    k.box(2.027, 1.17, 0.055, 0.451, 0.02, 0.011, blue)
    shield(k, 1.885, 1.28, 0.058, 0.091)
    const style = { border: false, font: 'Georgia', height: 0.92, weight: 500, pixelsPerMetre: 1024 }
    k.sign(2.089, 1.298, 0.059, 0.28, 0.037, 'St Edmund’s College', 'transparent', light, 0, style)
    k.sign(2.089, 1.253, 0.059, 0.243, 0.025, 'University of Cambridge', 'transparent', light, 0, style)
    k.box(3.59, 1.33, 0.034, 0.242, 0.333, 0.023, '#d9d7ce')
    for (let i = 0; i < 5; i++) k.box(3.59, 1.386 - i * 0.029, 0.05, 0.176, 0.008, 0.008, '#767875')
  })
}

function controls(k: Kit) {
  // Heights are measured from the path, on opposite sides of the gate.
  stand(k, intercom, () => {
    k.box(0, 0.681, 0, 0.154, 1.51, 0.107, steel)
    k.box(0, 1.185, 0.064, 0.145, 0.37, 0.04, 'metal:#7a8086')
    k.cyl(0, 1.294, 0.089, 0.036, 0.036, 0.021, trim, 10, Math.PI / 2)
    for (let i = 0; i < 4; i++) k.box(0, 1.247 - i * 0.017, 0.088, 0.081, 0.007, 0.014, trim)
    k.cyl(0, 1.14, 0.094, 0.042, 0.042, 0.024, trim, 12, Math.PI / 2)
    k.cyl(0, 1.14, 0.111, 0.03, 0.03, 0.014, 'metal:#ece3cc', 12, Math.PI / 2)
    k.box(0, 0.99, 0.082, 0.109, 0.136, 0.062, '#13191f')
    k.box(0, 1.037, 0.117, 0.05, 0.008, 0.01, 'light:#67d59c')
  })
  stand(
    k,
    release,
    () => {
      k.box(0, 0.66, 0, 0.148, 1.512, 0.108, 'metal:#827b70')
      k.box(0, 0.907, 0.079, 0.15, 0.146, 0.081, '#168a6b')
      k.box(0, 0.906, 0.12, 0.124, 0.122, 0.015, 'metal:#317c66')
      k.cyl(0, 0.9, 0.14, 0.045, 0.045, 0.036, trim, 12, Math.PI / 2)
      k.cyl(0, 0.9, 0.163, 0.036, 0.036, 0.019, '#58bf72', 12, Math.PI / 2)
      k.sign(0, 1.043, 0.06, 0.141, 0.04, 'PRESS TO EXIT', trim, light, 0, {
        border: false,
        font: 'Arial',
        pixelsPerMetre: 1024,
      })
    },
    roadYaw + Math.PI - 0.25,
    arrivalLevel(30.06, 8.69)
  )
}

export function entrance(k: Kit) {
  grille(k)
  controls(k)
  for (const [s, v] of lights)
    stand(
      k,
      road(s, v),
      () => {
        k.cyl(0, 0.35, 0, 0.088, 0.092, 0.83, iron, 10)
        k.cyl(0, 0.811, 0, 0.088, 0.088, 0.112, 'light:#f0d997', 10)
        k.cyl(0, 0.876, 0, 0.086, 0.092, 0.02, trim, 10)
        k.ball(0, 0.878, 0, 0.087, 0.071, 0.087, iron)
      },
      roadYaw,
      arrivalLevel(s, v)
    )
  stand(
    k,
    road(...totem),
    () => {
      k.box(0, 1.15, 0, 0.319, 2.48, 0.112, '#342e30')
      k.box(-0.159, 1.15, 0.01, 0.024, 2.48, 0.125, blue)
      shield(k, 0, 2.194, 0.063, 0.157)
      k.sign(0, 1.358, 0.064, 1.41, 0.126, 'MOUNT PLEASANT HALLS', 'transparent', light, 0, {
        border: false,
        font: 'Georgia',
        height: 0.98,
        weight: 400,
        vertical: true,
        pixelsPerMetre: 620,
      })
    },
    roadYaw,
    arrivalLevel(...totem)
  )
  stand(
    k,
    marker,
    () => {
      k.box(0, 0.53, 0, 0.22, 1.074, 0.12, '#3e393c')
      k.box(0, 0.021, 0, 0.302, 0.052, 0.195, iron)
      shield(k, 0, 0.108, 0.064, 0.074)
      k.box(0, 1.058, 0.066, 0.185, 0.014, 0.013, blue)
    },
    roadYaw,
    landing
  )

  pave(
    k,
    [
      road(27.24, -0.18),
      road(41.14, -0.18),
      road(41.14, 3.81),
      road(36.26, 3.81),
      road(36.26, 14.7),
      road(29.57, 13.62),
      road(29.57, 4.09),
      road(27.24, 3.81),
    ],
    -0.004,
    flags,
    flagUV
  )
  forecourt(k)
  const [x, z] = gate[0]
  terrain(k, () =>
    k.at(x, 0, z, roadYaw, () => {
      for (let j = 0; j < 5; j++) k.box(0.76, 0.006, 0.39 + j * 0.027, 1.88, 0.021, 0.014, '#616361')
    })
  )
}

const flags = 'flags:#c7c1b4'
const [originX, originZ] = road(0, 0)
function flagUV([x, z]: Vec2): Vec2 {
  const a = x - originX,
    b = z - originZ
  return [
    (a * Math.sin(roadYaw) + b * Math.cos(roadYaw)) * 1.32,
    (a * Math.cos(roadYaw) - b * Math.sin(roadYaw)) * 2.31,
  ]
}

// The paving and its collision surfaces share exactly the same corners.
// Lay long flags towards the gate, with a narrow bed along the left return.
function forecourt(k: Kit) {
  absolute(k, () => {
    const uv = ([x, , z]: [number, number, number]) => flagUV([x, z])
    for (const {
      corners: [a, b, c, d],
    } of landings) {
      k.tri(a, b, c, flags, [uv(a), uv(b), uv(c)])
      k.tri(a, c, d, flags, [uv(a), uv(c), uv(d)])
    }
    const [x, z] = road(0, 0)
    k.at(x, 0, z, roadYaw, () => {
      for (const s of lips) {
        const start = arrivalLevel(s, 3.42)
        const end = arrivalLevel(s, 10.24)
        const pitch = Math.atan((start - end) / 6.82)
        k.box(s, (start + end) / 2 - 0.511, 6.83, 0.096, 1.061, 6.89, stone, pitch)
      }
      const soil = arrivalLevel(28.66, 6.32) - 0.05
      k.box(28.66, soil - 0.39, 6.32, 1.78, 0.78, 5.68, 'aggregate:#7a6350', 0.046)
      for (let i = 0; i < 26; i++) {
        const s = 28.17 + 0.37 * ((i * 3) % 4),
          v = 3.81 + i * 0.198
        clump(
          k,
          [s, arrivalLevel(s, v) - 0.067, v],
          1.19 + (i % 3) * 0.117,
          0.78,
          i % 2 ? '#cfaa61' : '#e7c983',
          { seed: 53 + i, cards: 6, spikes: true }
        )
      }
    })
  })
}

// A glazed leaf and sidelight at the back of the recess, with a narrow
// return window and staggered ochre strips across the metal ceiling.
export function courtDoor(k: Kit, { x, w, top, deep }: Opening, datum: number) {
  const floor = landing - datum
  const z = 0.035 - deep
  const left = x - w / 2
  const right = x + w / 2
  const cream = coat('gault:#cfbe9e:#e9dec5:1')
  panel(k, left, right, floor, top, z, cream)
  k.box(x, top - 0.034, 0, w + 0.034, 0.242, 0.17, iron)
  for (let i = 0; i < 11; i++) {
    const v = -0.12 - i * 0.222
    k.box(x, top - 0.096, v, w, 0.107, 0.089, trim)
    if (i === 1 || i === 3)
      k.box(x + (i === 1 ? 0.511 : -0.561), top - 0.157, v, 1.072, 0.048, 0.056, 'light:#edc22b')
  }
  // Projecting bands of light brick turn the corner.
  k.at(left + 0.012, 0, 0, Math.PI / 2, () => {
    panel(k, 0, -z, floor, top - 0.11, 0, cream)
    for (let j = 0; j < 13; j++) k.box(0.283, floor + 0.115 + j * 0.191, 0.023, 0.561, 0.094, 0.059, '#e4d3b7')
    sheet(k, 0.575, 2.103, floor + 0.53, top - 0.185, 0.021, trim)
    sheet(k, 0.651, 2.024, floor + 0.711, top - 0.274, 0.037, 'glass:#536879')
    k.box(1.33, floor + 0.994, 0.073, 1.53, 0.05, 0.113, iron)
  })
  panel(k, left - 1.578, left, floor, top, 0.032, cream)
  for (let i = 0; i < 13; i++)
    k.box(left - 0.789, floor + 0.115 + i * 0.191, 0.057, 1.578, 0.096, 0.071, '#e1d0b3')
  const jamb = left + 0.076
  const head = floor + 2.321
  sheet(k, jamb, jamb + 2.087, floor, head, z + 0.021, trim)
  for (const [a, b] of [
    [0.079, 0.778],
    [0.874, 1.954],
  ]) {
    sheet(k, jamb + a, jamb + b, floor + 0.135, head - 0.085, z + 0.044, 'glass:#68777b')
    sheet(k, jamb + a, jamb + b, floor + 0.14, floor + 0.712, z + 0.049, 'glass:#454c52')
  }
  for (let i = 0; i < 4; i++)
    k.cyl(jamb + 0.177 + i * 0.148, floor + 0.937, z + 0.053, 0.022, 0.022, 0.01, light, 7, Math.PI / 2)
  k.rod(jamb + 1.91, floor + 0.26, z + 0.115, jamb + 1.91, head - 0.172, z + 0.115, 0.016, steel, 6)
  for (const y of [floor + 0.35, head - 0.25]) k.box(jamb + 1.91, y, z + 0.081, 0.024, 0.024, 0.094, steel)
  shield(k, jamb + 1.414, floor + 1.164, z + 0.052, 0.24)
  k.box(jamb + 1.08, head - 0.19, z + 0.055, 0.255, 0.084, 0.012, 'light:#386b43')
  k.box(right - 0.17, floor + 1.04, z + 0.041, 0.066, 0.121, 0.057, trim)
}

export function coveredStair(k: Kit, { x, deep, w, top }: Opening, datum: number) {
  const left = x - w / 2
  const walk = terraceStart - left
  const seat = terraceStart + terraceWidth / 2
  k.box(x, top + 0.019, 0, w + 0.075, 0.267, 0.171, iron)
  // The slatted soffit has an irregular yellow pattern running through the lights.
  for (let i = 0; i < 36; i++) {
    const v = (-deep * (i + 0.5)) / 36
    k.box(x, top - 0.051, v, w, 0.113, 0.179, i % 3 ? trim : iron)
    if (i % 3 === 0 || i % 5 === 1)
      k.box(
        x + ((i % 7) - 3) * 0.435,
        top - 0.11,
        v,
        1.856,
        0.029,
        0.101,
        i % 3 === 0 ? 'light:#ead989' : '#b9932e'
      )
  }
  for (let i = 0; i < 5; i++)
    k.rod(
      x + (i % 2 ? -0.66 : 0.66),
      top - 0.111,
      -i * 2.74,
      x - (i % 2 ? -0.66 : 0.66),
      top - 0.111,
      -(i + 1) * 2.74,
      0.018,
      '#d9ae38',
      5
    )

  // Seven broad pale seats on the right going down. The uppermost
  // one has a back above the level of the landing.
  const length = (stairTop - stairBase) / 7
  for (let j = 0; j < 7; j++) {
    const v = stairBase + length * (j + 0.5)
    const y = lower - datum + (j + 1) * 0.284
    k.box(seat, y - 1.06, v, terraceWidth, 2.12, length + 0.002, stone)
    k.box(seat, y - 0.022, v - length / 2, terraceWidth, 0.043, 0.018, '#eee2ce')
    for (const sign of [-1, 1])
      k.box(
        seat + sign * 0.49 + 0.08 * (j % 2),
        y - 0.14,
        v - length / 2 - 0.004,
        0.009,
        0.281,
        0.012,
        '#a69a87'
      )
  }

  // The nosings are centred on the same two sloping floors used by
  // the walker. The handrail flattens out on the intermediate landing.
  for (const [start, base] of [
    [stairBase, lower],
    [second, halfway],
  ]) {
    for (let i = 0; i < 8; i++) {
      const v = start + ((i + 0.5) * flight) / 8
      const y = base - datum + ((i + 0.5) * (landing - lower)) / 16
      k.box(left + walk / 2, y - 0.11, v, walk, 0.22, flight / 8, stone)
      k.box(left + walk / 2, y + 0.004, v - 0.167, walk - 0.014, 0.009, 0.043, trim)
    }
  }
  const rail = [
    [stairBase, lower],
    [resting, halfway],
    [second, halfway],
    [stairTop, landing],
    [-0.15, landing],
  ]
  for (let j = 1; j < rail.length; j++) {
    const [a, y] = rail[j - 1],
      [b, Y] = rail[j]
    k.rod(left + 0.097, y - datum + 0.93, a, left + 0.097, Y - datum + 0.93, b, 0.031, iron, 8)
    k.rod(left + 0.097, y - datum + 0.93, a, left, y - datum + 0.836, a, 0.018, iron, 6)
  }
}
