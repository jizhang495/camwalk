// No. 1 Trinity Street. The same two sheets of printed jackets serve
// the doors and arched displays, the postcard rack and the reading room.
import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, iron, mix, panel, sheet, type Opening } from './botolphMasonry'
import { book, bookcase, mahogany, plate } from './pressDisplay'
import { bindings, type BookPrints } from './pressPrints'
import { chalk } from './pressWindows'

const oak = 'matte:#a6754c'
const paper = '#ebdbb9'
const ceiling = 3.02
const step = 0.186

// Unlike the closed cases next door, these are open to the shop. Close
// the backs of the leaning display copies so they read from the aisle too.
function copy(k: Kit, prints: BookPrints, x: number, y: number, z: number, i: number) {
  const w = 0.185 + 0.015 * (i % 3)
  const h = 0.246 + 0.022 * (i % 4)
  book(k, prints, x, y, z, w, h, i)
  const a = x - w / 2,
    b = x + w / 2
  const d = z - 0.027,
    t = d - 0.206 * h
  sheet(k, [a, y, d], [b, y, d], [b, y + h, t], [a, y + h, t], bindings[i % bindings.length])
}

export function openDisplay(k: Kit, prints: BookPrints, o: Opening, bay: number) {
  const { x, w, sill, head } = o
  panel(k, x, (sill + head) / 2, -0.068, w - 0.076, head - sill, plate)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.037), (head + sill) / 2, -0.105, 0.079, head - sill, 0.148, chalk)
    k.box(x + s * (w / 2 - 0.082), 1.302, -0.477, 0.035, 1.856, 0.035, oak)
  }
  k.box(x, 0.259, -0.293, w, 0.272, 0.428, oak)
  for (const row of [0, 1]) {
    const y = 0.418 + row * (0.622 + 0.051 * (bay % 3))
    k.box(x, y - 0.023, -0.329, w - 0.072, 0.046, 0.41, oak)
    for (let i = 0; i < 5; i++) {
      const u = x + (i - 2) * 0.222
      const id = bay * 7 + row * 11 + i * 5
      if ((id + bay) % 7 === 2) pile(k, u, y, -0.312, id)
      else copy(k, prints, u, y, -0.204, id)
    }
  }
  k.box(x, 2.208, -0.316, w - 0.073, 0.044, 0.391, oak)
  k.box(x, 2.177, -0.314, 0.76, 0.022, 0.038, '!#ffdfa2')
}

// Follow the mapped party walls. The return to the north sits a step
// higher to accommodate the rise in the underlying street survey.
export function pressFloor(k: Kit, p: Vec2[], level: number) {
  const [a, b, c, d, e, , g, h] = p
  // Opposite the return at d in the Trinity Street frame.
  const edge = mix(h, a, 0.561)
  function slab(u: Vec2, v: Vec2, y: number) {
    k.tri(at(d, y), at(u, y), at(v, y), 'matte:#88796a')
    k.tri(at(d, ceiling), at(u, ceiling), at(v, ceiling), '#e1dccc')
  }
  slab(e, g, level)
  slab(g, h, level)
  slab(h, edge, level)
  slab(edge, a, level + step)
  slab(a, b, level + step)
  slab(b, c, level + step)
  sheet(k, at(d, level), at(edge, level), at(edge, level + step), at(d, level + step), oak)
  for (const [u, v] of [
    [h, a],
    [a, b],
    [b, c],
    [c, d],
    [d, e],
  ]) {
    const dx = v[0] - u[0],
      dz = v[1] - u[1]
    const len = Math.hypot(dx, dz)
    const [x, z] = mix(u, v, 0.5)
    k.at(x, 0, z, Math.atan2(-dz, dx), () => {
      k.box(0, ceiling / 2, -0.058, len, ceiling, 0.101, '#dfd6bf')
      k.box(0, ceiling - 0.094, -0.129, len, 0.091, 0.068, oak)
    })
  }
}

function pile(k: Kit, x: number, y: number, z: number, id: number) {
  const tint = bindings[id % bindings.length]
  const h = 0.038 * (2 + (id % 4))
  k.box(x, y + h / 2, z, 0.181, h, 0.254, paper)
  for (let j = 0; j < 2 + (id % 4); j++) k.box(x, y + 0.035 + j * 0.038, z, 0.19, 0.007, 0.262, tint)
}

// Long oak bookcases with individual shelf lips and recessed backlists.
function shelves(k: Kit, w: number, seed: number) {
  bookcase(k, { x: 0, w, sill: 0.004, head: 2.54, depth: -0.251 }, seed, 6)
  k.box(0, 1.27, 0.121, w, 2.54, 0.241, '#755035')
  k.box(0, 0.181, 0.148, w, 0.362, 0.296, oak)
  for (let i = 0; i <= 6; i++) k.box(0, 0.362 + i * 0.362, 0.16, w + 0.02, 0.043, 0.322, oak)
  const n = Math.ceil(w / 1.1)
  for (let i = 0; i <= n; i++) k.box((w * i) / n - w / 2, 1.275, 0.16, 0.041, 2.55, 0.331, oak)
}

function column(k: Kit, h: number) {
  k.cyl(0, 0.095, 0, 0.125, 0.15, 0.19, iron, 10)
  k.cyl(0, h / 2, 0, 0.064, 0.082, h - 0.32, iron, 10)
  k.cyl(0, h - 0.178, 0, 0.145, 0.078, 0.235, iron, 10)
  for (let i = 0; i < 8; i++)
    k.at(0, h - 0.293, 0, (i * Math.PI) / 4, () => {
      k.tri([-0.031, 0, 0.085], [0.031, 0, 0.085], [0, 0.206, 0.165], '#ad8c53')
    })
  k.box(0, h - 0.039, 0, 0.324, 0.078, 0.324, iron)
}

// Visible beside the left sidelight in both local street photographs.
function cards(k: Kit, prints: BookPrints, floor: number) {
  const x = -0.882,
    z = -1.251
  k.cyl(x, floor + 0.034, z, 0.176, 0.196, 0.068, iron, 10)
  k.cyl(x, floor + 0.278, z, 0.021, 0.021, 0.5, iron, 8)
  k.box(x, floor + 1.019, z, 0.324, 1.234, 0.316, mahogany)
  for (let i = 0; i < 6; i++) {
    const y = floor + 0.423 + i * 0.196
    for (const side of [-1, 1]) {
      prints.panel(x + 0.076 * side, y, z + 0.17, 0.135, 0.166, i * 2 + side + 1)
      panel(k, x + side * 0.073, y + 0.08, z - 0.163, 0.128, 0.149, paper)
    }
    k.box(x, y, z, 0.346, 0.021, 0.354, iron)
  }
}

// In Trinity Street coordinates the arched windows run down the right
// side of the aisle. The room opens out to the left after the first 6 m.
export function pressRoom(k: Kit, prints: BookPrints, floor: number) {
  cards(k, prints, floor)
  k.at(0, floor, 0, 0, () => {
    k.box(0, 0.006, -1.072, 1.262, 0.012, 1.196, '#454241')
    k.at(-1.887, 0, -2.878, Math.PI / 2, () => shelves(k, 4.811, 2))
    k.at(-6.385, step, -9.936, Math.PI / 2, () => shelves(k, 5.915, 5))
    k.at(-4.33, step, -13.04, 0, () => shelves(k, 3.73, 1))
    k.at(-0.523, 0, -14.024, 0.21, () => shelves(k, 2.629, 4))
    for (const z of [-5.29, -10.47]) k.at(-1.26, 0, z, 0, () => column(k, ceiling - floor))
    // Display tables with stacked copies and forward-facing jackets.
    for (const [x, z, y] of [
      [-0.64, -3.47, 0],
      [0.237, -8.455, 0],
      [-4.231, -9.843, step],
    ]) {
      k.box(x, y + 0.39, z, 0.713, 0.78, 1.466, '#7f553c')
      k.box(x, y + 0.81, z, 0.83, 0.06, 1.68, oak)
      for (let i = 0; i < 3; i++) {
        const id = Math.round(-z * 3) + i
        for (let j = 0; j < 4; j++) pile(k, x + (i - 1) * 0.239, y + 0.84, z + 0.17 - j * 0.281, id + j * 5)
        copy(k, prints, x + (i - 1) * 0.239, y + 0.84, z + 0.603, id)
      }
    }
    // The arched-window reading nook, with leather chair and round table.
    k.at(0.616, 0, -12.812, -0.44, () => {
      const leather = '#754538'
      k.box(0, 0.199, 0, 0.867, 0.398, 0.788, leather)
      k.box(0, 0.453, 0.055, 0.681, 0.131, 0.651, '#935e46')
      k.box(0, 0.672, -0.332, 0.876, 0.688, 0.17, leather, -0.109)
      for (const s of [-1, 1]) {
        k.box(0.385 * s, 0.533, 0, 0.128, 0.306, 0.785, leather)
        for (let j = 0; j < 2; j++)
          k.ball(s * 0.168, 0.704 + j * 0.136, -0.245 - j * 0.014, 0.019, 0.019, 0.019, mahogany)
      }
    })
    k.cyl(-0.358, 0.043, -12.913, 0.137, 0.203, 0.086, mahogany, 10)
    k.cyl(-0.358, 0.318, -12.913, 0.058, 0.078, 0.48, oak, 10)
    k.cyl(-0.358, 0.571, -12.913, 0.348, 0.348, 0.056, oak, 16)
    pile(k, -0.358, 0.6, -12.913, 7)
  })
  for (const x of [-0.5, 0.92, -4.09]) {
    const short = x < -2
    k.box(x, ceiling - 0.035, short ? -9.9 : -6.978, 0.064, 0.07, short ? 5.6 : 13.31, iron)
    for (let i = short ? 3 : 0; i < 6; i++)
      k.box(x, ceiling - 0.086, -1.36 - i * 2.18, 0.162, 0.039, 1.058, '!#f9e7bc')
  }
}
