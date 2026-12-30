import { ShapeUtils, Vector2 } from 'three'
import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { clothingRail } from '../trinityCases'
import { at } from './botolphMasonry'

export const boardsY = 0.22
const oak = '#b0835e'
const iron = 'metal:#44372c'
const brass = 'metal:#bd9467'

// Follow the shop right round the corner onto Green Street. Each room
// keeps its surveyed party walls and a single level over the sloping lane.
export function salesFloor(k: Kit, site: Feature, height: number, boards: string) {
  const p = site.points
  const outline = p.map(([x, z]) => new Vector2(x, z))
  for (const [a, b, c] of ShapeUtils.triangulateShape(outline, [])) {
    k.tri(at(p[a], boardsY), at(p[c], boardsY), at(p[b], boardsY), boards)
    k.tri(at(p[a], height), at(p[b], height), at(p[c], height), '#eee1cb')
  }
}

// A double bay of coats with folded knitwear on the top shelf.
export function coatStand(k: Kit, x: number, z: number, yaw: number, colours: string[]) {
  k.at(x, boardsY - 0.1, z, yaw, () => {
    k.box(0, 0.267, 0, 1.69, 0.334, 0.5, '#8c5a40')
    k.box(0, 0.45, 0, 1.71, 0.042, 0.54, oak)
    k.box(0, 2.042, 0, 1.71, 0.062, 0.51, oak)
    for (const side of [-1, 1]) {
      clothingRail(k, side * 0.405, 0, side < 0 ? colours : [...colours].reverse())
      for (let i = 0; i < 3; i++)
        k.box(
          0.44 * side,
          2.107 + i * 0.068,
          0,
          0.448,
          0.067,
          0.316,
          colours[(i + 1 + side) % colours.length],
          0,
          0.05 * side * i
        )
    }
  })
}

export function knitTable(k: Kit, x: number, z: number, yaw: number, colours: string[]) {
  k.at(x, boardsY - 0.1, z, yaw, () => {
    k.box(0, 0.876, 0, 1.94, 0.084, 0.926, oak)
    for (const side of [-1, 1]) {
      for (const s of [-1, 1]) k.box(side * 0.83, 0.468, s * 0.339, 0.073, 0.736, 0.077, iron)
      k.box(side * 0.83, 0.224, 0, 0.067, 0.042, 0.67, iron)
    }
    k.box(0, 0.257, 0, 1.64, 0.031, 0.524, oak)
    for (let i = 0; i < 4; i++) {
      const u = (i - 1.5) * 0.451
      for (let j = 0; j < 3 + (i % 2); j++)
        k.box(
          u,
          0.954 + j * 0.072,
          -0.1,
          0.405,
          0.071,
          0.442,
          colours[(i + Math.floor(j / 2)) % colours.length],
          0,
          0.02 * (j - i)
        )
      k.box(u, 0.951, 0.273, 0.36, 0.065, 0.195, colours[(i + 3) % colours.length])
      k.box(u, 0.985, 0.273, 0.052, 0.005, 0.16, '#eee8dd')
    }
  })
}

export function pendant(k: Kit, x: number, z: number, top: number, colour: string) {
  k.box(x, (top + 2.72) / 2, z, 0.013, top - 2.72, 0.013, iron)
  k.cyl(x, 2.715, z, 0.049, 0.049, 0.116, brass, 8)
  k.cyl(x, 2.569, z, 0.116, 0.232, 0.23, colour, 12)
  k.cyl(x, 2.453, z, 0.208, 0.208, 0.014, 'light:#ffe3a6', 12)
}

export function checkout(k: Kit, x: number, z: number, yaw: number, finish: string) {
  k.at(x, boardsY - 0.1, z, yaw, () => {
    k.box(0, 0.546, 0, 2.177, 0.892, 0.684, finish)
    for (let i = -3; i <= 3; i++) k.box(0.316 * i, 0.536, 0.35, 0.023, 0.816, 0.037, oak)
    k.box(0, 1.02, 0, 2.263, 0.067, 0.765, oak)
    k.box(0.462, 1.128, 0, 0.091, 0.166, 0.082, iron)
    k.box(0.462, 1.285, 0, 0.469, 0.274, 0.067, '#373039', 0.21)
    k.box(-0.28, 1.098, 0.208, 0.126, 0.082, 0.195, iron, -0.2)
    for (const i of [0, 1]) {
      const u = -0.89 + i * 0.317
      k.box(u, 1.234, 0, 0.264, 0.36, 0.173, i ? '#cca383' : '#e1d3b7')
      for (const s of [-1, 1]) k.rod(u + s * 0.075, 1.4, 0, u, 1.508, 0, 0.007, iron, 5)
    }
  })
}
