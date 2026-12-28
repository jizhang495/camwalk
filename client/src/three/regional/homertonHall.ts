import type { Vec2 } from '../../geo'
import { collegeGlazing } from '../blocks/collegeGlazing'
import type { Kit } from '../kit'
import { buttress, gable, light, masonry, opening, slope, strip } from './barnabasChurch'
import { light as trefoil, plate, reveal, ribbon } from './bodleyMasonry'
import { chapelDoor, doorReveal } from './stEdmundsChapelStone'

// Great Hall, Homerton College. Marathon, 18 September 2011,
// https://www.geograph.org.uk/photo/2608795. The rose, two shallow
// window heads and ironwork are scaled from the 14.61 m garden gable.
export const brick = 'brick:#764d3f'
export const eave = 8.8
const trim = 'portland:#b49e7a'
const pale = 'portland:#cbb793'
const worn = 'portland:#897b66'
const iron = 'metal:#32353b'
const tile = 'plainClay:#603f36'
const glass = 'leaded:#465866'

// A shallow arch over each bank of lancets. Matching corners on the
// three orders let the stone splay run uninterrupted around the head.
function bank(x: number, grow = 0): Vec2[] {
  const half = 2.05 + grow
  const head = Array.from({ length: 13 }, (_, i): Vec2 => {
    const t = 1 - i / 6
    return [x + half * t, 6.65 + grow - 0.67 * t * t]
  })
  return [[x - half, 1.72 - grow], [x + half, 1.72 - grow], ...head]
}

function greatWindow(k: Kit, x: number) {
  const frame = bank(x)
  reveal(k, bank(x, 0.18), frame, 0, 0.16, trim)
  ribbon(k, bank(x, 0.24).slice(1), 0.11, -0.01, 0.08, worn)
  k.box(x, 1.47, 0.005, 4.73, 0.17, 0.31, pale, 0.13)
  const holes: Vec2[][] = []
  for (let j = -2; j <= 2; j++) {
    const u = x + j * 0.8
    holes.push(trefoil(u, 0.735, 1.79, 4.68, 5.11, 0.11))
    const top = 6.52 - j * j * 0.11
    holes.push(trefoil(u, 0.723, 5.18, top - 0.32, top, 0.09))
    collegeGlazing(k, u, 3.23, -0.29, 0.74, 2.9, {
      style: 'leaded',
      seed: 340 + j + Math.round(x),
      cols: 3,
      rows: 12,
      skyRows: 0,
    })
  }
  plate(k, frame, holes, -0.16, worn)
  for (const hole of holes) reveal(k, hole, hole, -0.16, 0.15, trim)
  plate(k, frame, [], -0.32, glass)
  k.box(x, 3.51, -0.16, 4.19, 0.115, 0.23, pale)
  k.box(x, 3.42, -0.11, 4.12, 0.044, 0.16, worn)
}

const roseY = 10.12
const ring = (r: number): Vec2[] =>
  Array.from({ length: 48 }, (_, i) => {
    const a = (i * Math.PI) / 24
    return [Math.cos(a) * r, roseY + Math.sin(a) * r]
  })

function rose(k: Kit) {
  // The spokes widen into cusps at both ends. Cut the petal lights
  // out of a single slab, with a return into the dark glazed recess.
  const holes = [ring(0.49)]
  for (let i = 0; i < 16; i++) {
    const a = (i * Math.PI) / 8
    holes.push(
      [
        [0.56, 0],
        [0.63, -0.101],
        [1.26, -0.224],
        [1.44, -0.198],
        [1.56, 0],
        [1.44, 0.198],
        [1.26, 0.224],
        [0.63, 0.101],
      ].map(([u, v]): Vec2 => [u * Math.cos(a) - v * Math.sin(a), roseY + u * Math.sin(a) + v * Math.cos(a)])
    )
  }
  reveal(k, ring(1.84), ring(1.62), 0, 0.18, worn)
  plate(k, ring(1.62), holes, -0.18, pale)
  for (const hole of holes) reveal(k, hole, hole, -0.18, 0.12, worn)
  plate(k, ring(1.63), [], -0.31, 'glass:#354658')
  const mould = ring(1.88)
  strip(k, [...mould, mould[0]], 0.055, -0.02, 0.12, worn)
  strip(k, ring(2.04).slice(0, 25), 0.12, -0.02, 0.14, 'brick:#673e34')
}

function pinnacle(k: Kit, x: number) {
  buttress(k, x, 1.13, 0.57, 5.39, 8.25, brick)
  k.cyl(x, 8.78, 0, 0.67, 0.73, 2.64, brick, 8)
  for (const y of [7.48, 9.12, 10.09]) k.cyl(x, y, 0, 0.75, 0.78, 0.16, trim, 8)
  for (const s of [-1, 1]) {
    k.box(x + s * 0.464, 6.16, 0.283, 0.16, 0.86, 0.16, trim)
    k.box(x + s * 0.464, 6.72, 0.27, 0.18, 0.31, 0.14, worn, 0.41)
  }
  // Stepped pale stone cappings, with a boss at the apex.
  for (let i = 0; i < 5; i++) k.cyl(x, 10.37 + i * 0.406, 0, 0.54 - i * 0.112, 0.76 - i * 0.132, 0.41, worn, 8)
  k.cyl(x, 12.33, 0, 0.054, 0.122, 0.32, trim, 6)
}

function belfry(k: Kit) {
  // The lawn view shows sky through two stages below the copper spire.
  const z = -14.15
  const point = (j: number, r: number): Vec2 => [
    r * Math.sin((j * Math.PI) / 4),
    z + r * Math.cos((j * Math.PI) / 4),
  ]
  // The dark folds of the lead apron run in chevrons on the eight
  // faces below the openings. Each fold follows the tapered drum.
  k.cyl(0, 15.55, z, 0.94, 1.19, 2.59, 'metal:#7c8187', 8)
  for (let i = 0; i < 8; i++) {
    const [x, p] = point(i, 0.89)
    const [u, q] = point(i + 1, 0.89)
    for (const y of [15.14, 15.86]) {
      const radius = 0.97 + (16.84 - y) * 0.097
      const [a, b] = point(i + 0.5, (radius - 0.04) * Math.cos(Math.PI / 8))
      for (const j of [i, i + 1]) {
        const [c, d] = point(j, radius)
        k.rod(c, y, d, a, y + 0.37, b, 0.033, iron, 4)
      }
    }
    k.cyl(x, 18.17, p, 0.063, 0.083, 2.8, iron, 5)
    for (const y of [16.88, 18.13]) {
      // Forks rise from the uprights above the open slots.
      k.rod(x, y + 0.55, p, (u + x) / 2, y + 1.15, (p + q) / 2, 0.042, iron, 4)
      k.rod(u, y + 0.55, q, (u + x) / 2, y + 1.15, (p + q) / 2, 0.042, iron, 4)
    }
  }
  for (const y of [16.82, 18.1, 19.5]) k.cyl(0, y, z, 1.02, 1.06, 0.16, iron, 8)
  k.cyl(0, 22.46, z, 0.022, 0.86, 5.88, 'metal:#558178', 8)
  k.cyl(0, 25.49, z, 0.019, 0.035, 0.4, iron, 6)
}

// The photograph shows a low, braced shelter behind the battlements
// of the door, with a separate masonry pier rising through it.
function aisle(k: Kit) {
  const left = 3.01
  const right = 12.13
  const mid = (left + right) / 2
  const width = right - left
  const timber = 'matte:#483329'
  slope(
    k,
    [
      [left, 5.77, 2.27],
      [right, 5.77, 2.27],
      [right, 6.44, -0.025],
      [left, 6.44, -0.025],
    ],
    tile
  )
  k.box(mid, 5.71, 2.22, width, 0.17, 0.16, timber)
  k.box(mid, 6.42, 0.04, width, 0.12, 0.15, iron)
  for (let i = 0; i <= 5; i++) {
    const x = left + 0.06 + (i * (width - 0.12)) / 5
    k.box(x, 5.11, 2.09, 0.11, 1.3, 0.13, timber)
    for (const s of [-1, 1]) {
      if ((s < 0 && !i) || (s > 0 && i === 5)) continue
      k.box(x + 0.19 * s, 5.45, 2.09, 0.088, 0.6, 0.1, timber, 0, 0, (-s * Math.PI) / 4)
    }
  }
  k.box(6.27, 6.55, 0.31, 0.81, 4.1, 0.73, brick)
  k.box(6.27, 8.57, 0.31, 0.92, 0.17, 0.83, trim)
  k.cyl(6.27, 8.91, 0.31, 0.32, 0.63, 0.55, worn, 8)
}

export function gardenGable(k: Kit, w: number, base: number) {
  const half = w / 2
  const length = 25.47
  const end: Vec2[] = [
    [-half, eave],
    [0, 15.6],
    [half, eave],
  ]
  const outline: Vec2[] = [[-half, base], [half, base], ...end.slice().reverse()]
  const windows = [-3.48, 3.48]
  masonry(k, outline, [ring(1.84), ...windows.map((x) => bank(x, 0.18))], brick)
  for (const x of windows) greatWindow(k, x)
  rose(k)
  gable(k, end, { finish: trim, thick: 0.125 })
  // Projecting apron under the wheel window, with a thin cap and
  // weathered shadow course behind it. Leave the crest unlettered.
  k.box(0, 7.44, 0.147, w - 0.78, 0.79, 0.42, 'brick:#754138')
  for (const y of [7.01, 7.88]) k.box(0, y, 0.17, w - 0.72, 0.119, 0.58, trim)
  k.box(0, 7.45, 0.37, 0.95, 0.82, 0.15, worn)
  k.box(0, 7.45, 0.46, 0.65, 0.63, 0.06, 'brick:#694131')
  for (const s of [-1, 1]) k.box(s * 4.54, 8.87, 0.022, 4.94, 0.18, 0.105, worn)
  k.box(0, 13.62, 0.029, 4.18, 0.12, 0.11, worn)
  k.cyl(0, 15.72, -0.05, 0.15, 0.24, 0.27, worn, 8)
  k.cyl(0, 16.19, -0.05, 0.067, 0.115, 0.71, worn, 8)
  k.cyl(0, 16.63, -0.05, 0.034, 0.14, 0.24, worn, 8)
  buttress(k, 0, 0.51, 0.39, 2.83, 5.94, brick)
  k.at(0, 0, -length, Math.PI, () => {
    const o = { x: 0, sill: base + 1.1, spring: 9.05, w: w * 0.35, splay: 0.18, lights: 3 }
    masonry(k, outline, [opening(o)], brick)
    light(k, o)
    gable(k, end)
  })
  for (const s of [-1, 1]) {
    pinnacle(k, s * (half - 0.35))
    const x = s * half
    slope(
      k,
      [
        [x, eave, 0],
        [x, eave, -length],
        [0, 15.6, -length],
        [0, 15.6, 0],
      ],
      tile
    )
    k.at(x, 0, -length / 2, (s * Math.PI) / 2, () => {
      const lights = Array.from({ length: s < 0 ? 6 : 0 }, (_, i) => ({
        x: length * ((i + 0.5) / 6 - 0.5),
        sill: eave - 3.25,
        spring: eave - 2.13,
        w: 1.54,
        splay: 0.12,
        lights: 2,
        n: 3,
      }))
      // Deep shadow over the aisle on the lawn side. Keep the
      // earlier high lights on the obscured western return.
      const h = length / 2
      masonry(
        k,
        [
          [-h, base],
          [h, base],
          [h, eave],
          [-h, eave],
        ],
        lights.map(opening),
        brick
      )
      for (const o of lights) light(k, o)
      k.box(0, eave - 0.17, 0.023, length, 0.21, 0.22, trim)
      k.box(0, eave - 0.02, 0.16, length, 0.12, 0.13, iron)
      if (s > 0) k.at(-h, 0, 0, 0, () => aisle(k))
    })
  }
  k.box(0, 15.61, -length / 2, 0.21, 0.14, length, 'plainClay:#8b5542')
  belfry(k)
}

// The path w148114026 terminates at the chamfer, 1.65 m along edge 8.
// Keep the oak leaf closed, with the mouldings inside the jambs.
export function porch(k: Kit, w: number, base: number, top: number) {
  const door = { w: 1.96, sill: 0.03, spring: 2.11, rise: 1.07, slope: 0.78 }
  const h = w / 2
  masonry(
    k,
    [
      [-h, base],
      [h, base],
      [h, top],
      [-h, top],
    ],
    [doorReveal(door)],
    brick
  )
  chapelDoor(k, door)
  for (const s of [-1, 1]) {
    const x = s * (h - 0.18)
    buttress(k, x, 0.35, 0.37, 1.26, 2.7, brick)
    for (const y of [1.31, 2.45, 3.33]) k.box(x, y, 0.13, 0.4, 0.18, 0.41, pale)
  }
  k.box(0, 3.58, 0.069, 0.36, 0.51, 0.19, trim)
  k.box(0, top, 0.02, w + 0.14, 0.18, 0.36, pale)
  for (let j = -2; j <= 2; j++) {
    k.box(j * 0.77, top + 0.25, -0.05, 0.44, 0.39, 0.32, brick)
    k.box(j * 0.77, top + 0.47, -0.05, 0.51, 0.095, 0.38, trim)
  }
}
