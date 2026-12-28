import { terrain, type Kit } from '../../kit'
import { onGround } from '../brickWalls'
import type { Place } from '../placePainters'
import { along, hedge, pave } from '../placeParts'
import { spearRailing } from '../stPetersFront'
import { forecourt, gate, wings, yaw } from './plans/johnsWestGate'

const ashlar = 'portland:#f6e6ce',
  pale = 'portland:#fff5df',
  worn = 'stone:#b7a790',
  plinth = 'portland:#f5e5cc',
  iron = 'enamel:#191c1d',
  gilt = 'metal:#d4ac61'

// Perched eagles, partially in the trees. Shallow sweeps along the backs of the
// half-raised wings pick out the long primaries in the stone silhouette.
function eagle(k: Kit, side: number) {
  k.cyl(0, 0.08, 0, 0.23, 0.4, 0.16, worn, 8)
  k.ball(0, 0.18, 0, 0.25, 0.1, 0.2, ashlar)
  for (const s of [-1, 1]) {
    k.rod(s * 0.09, 0.24, 0.1, s * 0.08, 0.38, 0, 0.044, worn, 5)
    k.ball(s * 0.163, 0.566, -0.014, 0.112, 0.204, 0.121, worn)
    for (let j = 0; j < 4; j++) {
      const x = s * (0.15 + j * 0.036)
      k.rod(x * 0.76, 0.35 + j * 0.021, 0.079, x * 1.18, 0.711 + j * 0.038, 0.06, 0.046, ashlar, 5)
    }
  }
  k.ball(0, 0.48, 0.059, 0.16, 0.23, 0.16, ashlar)
  k.ball(-side * 0.034, 0.71, 0.062, 0.11, 0.117, 0.11, pale)
  k.rod(-side * 0.075, 0.72, 0.1, -side * 0.16, 0.68, 0.17, 0.043, worn, 5)
  k.cyl(-side * 0.16, 0.654, 0.17, 0.039, 0.007, 0.06, worn, 5)
}

// Portcullis relief on the tall pair, roses and a hanging stem on the outer pair.
function relief(k: Kit, inner: boolean) {
  if (inner) {
    k.box(0, 0, 0.005, 0.32, 0.402, 0.01, 'stone:#917b5c')
    for (let n = -2; n <= 2; n++) {
      k.box(n * 0.074, 0, 0.028, 0.031, 0.5, 0.066, pale)
      k.cyl(n * 0.074, -0.26, 0.031, 0.036, 0, 0.09, ashlar, 4)
      k.box(0, n * 0.089, 0.065, 0.37, 0.026, 0.027, pale)
    }
    for (const s of [-1, 1]) {
      k.rod(s * 0.18, 0.22, 0.046, 0, 0.32, 0.046, 0.028, pale, 5)
      k.rod(s * 0.19, 0.22, 0.04, s * 0.212, -0.245, 0.04, 0.021, worn, 5)
      for (let i = 0; i < 5; i++)
        k.box(s * (0.19 + 0.004 * i), 0.172 - i * 0.098, 0.059, 0.049, 0.055, 0.045, pale, 0, 0, s * 0.64)
    }
  } else {
    for (let n = 0; n < 6; n++) {
      const a = (Math.PI * n) / 3
      k.ball(Math.cos(a) * 0.08, Math.sin(a) * 0.08, 0.033, 0.057, 0.057, 0.049, pale)
    }
    k.ball(0, 0, 0.07, 0.057, 0.057, 0.04, ashlar)
    for (const s of [-1, 1]) {
      k.rod(s * 0.094, -0.16, 0.03, -s * 0.065, -0.33, 0.03, 0.024, ashlar, 5)
      k.box(s * 0.084, -0.29, 0.042, 0.064, 0.116, 0.05, pale, 0, 0, s * 0.86)
    }
  }
}

function pier(k: Kit, post: (typeof wings)[number]['eagle'], side: number, inner: boolean) {
  const { centre, width: w, height: h } = post
  onGround(k, centre, yaw, () => {
    k.box(0, 0.055, 0, w, 0.49, w, plinth)
    k.box(0, 0.35, 0, w - 0.02, 0.12, w - 0.02, ashlar)
    k.box(0, h / 2 + 0.076, 0, w - 0.107, h - 0.65, w - 0.107, ashlar)
    for (let face = 0; face < 4; face++)
      k.at(0, 0, 0, (face * Math.PI) / 2, () => {
        const z = w / 2 - 0.052
        for (const s of [-1, 1]) k.box(s * (z - 0.044), h / 2 + 0.08, z, 0.063, h - 0.65, 0.048, pale)
        for (const y of [0.54, h - 0.36]) k.box(0, y, z, w - 0.23, 0.052, 0.043, pale)
        if (!face) k.at(0, h - (inner ? 0.9 : 0.61), z, 0, () => relief(k, inner))
      })
    for (const [d, y, t, finish] of [
      [w - 0.025, -0.215, 0.075, pale],
      [w + 0.06, -0.149, 0.06, worn],
      [w + 0.21, -0.094, 0.055, pale],
      [w + 0.255, -0.048, 0.045, worn],
      [w + 0.19, -0.012, 0.028, ashlar],
    ] as const)
      k.box(0, h + y, 0, d, t, d, finish)
    if (inner) k.at(0, h, 0, 0, () => eagle(k, side))
    else {
      k.cyl(0, h + 0.085, 0, 0.2, 0.34, 0.17, worn, 8)
      k.cyl(0, h + 0.22, 0, 0.088, 0.25, 0.14, ashlar, 8)
      k.cyl(0, h + 0.33, 0, 0.117, 0.077, 0.12, worn, 8)
      k.ball(0, h + 0.547, 0, 0.196, 0.203, 0.196, ashlar)
    }
  })
}

// Wrought scrolls behind the painted, quartered oval remain above the opening.
function scroll(k: Kit, x: number, y: number, size: number, sign: number) {
  const point = (i: number) => {
    const t = i * 0.72
    const r = size * (1 - i * 0.071)
    return [x + sign * r * Math.sin(t), y - r * Math.cos(t)]
  }
  for (let i = 0; i < 10; i++) {
    const [u, v] = point(i),
      [a, b] = point(i + 1)
    k.rod(u, v, 0, a, b, 0, 0.014, iron, 4)
  }
}

function overthrow(k: Kit) {
  k.box(0, 2.82, 0, 2.49, 0.069, 0.092, iron)
  k.box(0, 2.9, 0, 2.42, 0.025, 0.032, iron)
  for (const s of [-1, 1]) {
    k.box(s * 1.143, 1.46, 0, 0.047, 2.78, 0.062, iron)
    for (const y of [0.43, 1.54, 2.57]) k.box(s * 1.16, y, -0.167, 0.076, 0.056, 0.49, iron)
    k.rod(s * 1.16, 2.86, 0, s * 0.167, 3.53, 0, 0.019, iron, 5)
    for (const [x, y, r, dir] of [
      [0.34, 3.105, 0.205, 1],
      [0.66, 3.055, 0.155, -1],
      [0.96, 3.01, 0.112, 1],
      [0.42, 3.47, 0.121, -1],
      [0.86, 3.213, 0.152, -1],
      [0.281, 3.337, 0.105, 1],
      [0.587, 3.313, 0.069, 1],
    ])
      scroll(k, s * x, y, r, s * dir)
    k.box(s * 0.173, 3.27, 0, 0.024, 0.74, 0.033, iron)
    k.box(s * 0.348, 2.99, 0, 0.686, 0.019, 0.032, iron)
    for (let j = 0; j < 7; j++) k.box(s * (0.05 + j * 0.097), 2.946, 0, 0.015, 0.093, 0.022, iron)
    k.cyl(s * 0.173, 3.664, 0, 0, 0.038, 0.113, iron, 4)
  }
  // Fix the oval to the uprights from behind. The inner face is unseen
  // in the road photograph, so leave the back of the shield plain.
  for (const y of [3.2, 3.44]) k.box(0, y, -0.023, 0.365, 0.026, 0.029, iron)
  k.ball(0, 3.32, 0.006, 0.174, 0.255, 0.058, gilt)
  k.ball(0, 3.32, 0.03, 0.153, 0.23, 0.051, 'enamel:#215471')
  for (const s of [-1, 1]) {
    k.box(s * 0.057, 3.32 + s * 0.077, 0.076, 0.103, 0.14, 0.014, 'enamel:#9e382b')
    for (const t of [-1, 1]) k.box(s * 0.057, 3.32 + s * 0.077 + t * 0.024, 0.088, 0.065, 0.014, 0.009, gilt)
  }
  k.box(0, 3.32, 0.088, 0.266, 0.012, 0.008, gilt)
  k.box(0, 3.32, 0.088, 0.012, 0.4, 0.008, gilt)
}

function leaf(k: Kit, w: number) {
  for (const y of [0.12, 0.64, 0.74, 1.65, 2.72]) k.box(0, y, 0, w, 0.044, 0.057, iron)
  for (let i = 0; i <= 12; i++) {
    const x = w * (i / 12 - 0.5)
    const thick = i % 12 ? 0.021 : 0.048
    k.box(x, 1.417, 0, thick, 2.67, thick, iron)
    if (i < 12) {
      const u = x + w / 24
      k.box(u, 0.424, 0, 0.014, 0.658, 0.015, iron)
      k.cyl(u, 0.792, 0, 0, 0.025, 0.092, iron, 4)
    }
    if (i % 3 === 0) {
      k.box(x, 1.634, 0, 0.049, 0.102, 0.055, iron)
      if (i < 12) scroll(k, x + w / 24, 2.59, 0.065, i % 6 ? 1 : -1)
    }
  }
}

// The faded pink strip on the forecourt at the east kerb. Estimate two
// rows of 400 mm slabs. The shared blister pattern takes one UV square per slab.
function crossingMat(k: Kit) {
  const y = -0.006
  const finish = 'tactile:#dc9b85'
  terrain(k, () =>
    k.at(gate[0], 0, gate[1], yaw, () => {
      for (let i = 0; i < 5; i++)
        for (const z of [3.82, 4.22]) {
          const x = 0.36 + i * 0.4,
            X = x + 0.396,
            Z = z + 0.396
          k.tri([x, y, z], [x, y, Z], [X, y, Z], finish, [
            [0, 1],
            [0, 0],
            [1, 0],
          ])
          k.tri([x, y, z], [X, y, Z], [X, y, z], finish, [
            [0, 1],
            [1, 0],
            [1, 1],
          ])
        }
    })
  )
}

export default {
  *paint(k) {
    // Above the grass and generic footway, below the road kerb.
    pave(k, forecourt, -0.01, 'asphalt:#d2bc9f')
    crossingMat(k)
    onGround(k, gate, yaw, () => overthrow(k))
    yield
    for (const wing of wings) {
      pier(k, wing.eagle, wing.side, true)
      pier(k, wing.ball, wing.side, false)
      yield
      along(k, wing.leaf, 2, (w) => leaf(k, w))
      hedge(k, wing.hedge, 1.56, 0.78, '#77975a')
      yield
      for (const line of [wing.curve, wing.wall]) {
        const curving = line === wing.curve
        const depth = curving ? 0.355 : 0.318
        along(k, line, 3, (w) => {
          const span = w + (curving ? 0.078 : 0)
          k.box(0, 0.052, 0, span, 0.447, depth + 0.012, plinth)
          k.box(0, 0.46, 0, span, 0.384, depth, curving ? ashlar : 'stock:#ffe0bc:#b69980:0.67')
          k.box(0, 0.651, 0, span, 0.046, depth + 0.036, worn)
          k.box(0, 0.716, 0, span, 0.091, depth + 0.077, ashlar)
        })
        yield* spearRailing(k, line, 0.75, 2.12, { gap: 0.134, bay: curving ? 0.74 : 2.6 })
      }
    }
  },
} satisfies Place
