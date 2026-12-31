import type { Feature } from '../../../geo'
import type { Elevation } from '../../blocks/types'
import { rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { broadTree } from '../castleEndTrees'
import { concrete, dark, felt, lid, lights, on, shaded, within, type Grid } from '../churchillCollegeParts'
import { quad } from '../churchillGlass'
import { lining, pierced, type Hole } from '../libraryParts'
import type { Place } from '../placePainters'
import { threshold, walls } from '../placeParts'

// Purcell, Sheppard Flats Heritage Impact Assessment, August 2025.
// Cover and pp. 7–13 show the gardens, stair passages and two floor plans.
// https://docs.planning.org.uk/20250829/179/T1CL5TDXJ9A00/axh5gqzqc83n5acc.pdf
// Four groups of five homes, each turned through 90 degrees. The mapped
// outline includes private gardens, so retain every edge at ground level.
// EA TL4055 1 m surface above terrain gives terraces at 2.9 m and roofs at 5.6 m.
const brick = 'stock:#686565:#544c49:0.75',
  timber = 'matte:#453027',
  coping = 'castConcrete:#c3bcb1',
  copper = 'matte:#547571',
  floor = 2.72,
  terrace = 3.6,
  wallTop = 2.14
const east: Grid = { at: [-1335.95, -1186], yaw: Math.PI / 2 - 0.39374 }

// C gates sit at the heads of the four short private paths. An OSM
// vertex can divide the pair. The other gates lead to the side gardens.
function gate(k: Kit, l: number, r: number, sill: number) {
  const w = r - l,
    head = wallTop - 0.045
  const hole: Hole = [l, r, sill, wallTop]
  lining(k, hole, 0, -0.19, brick)
  quad(k, l, r, sill, head, -0.17, 'matte:#332420')
  const count = Math.ceil(w / 0.065)
  for (let i = 0; i < count; i++) {
    const x = l + (w * i) / count
    quad(k, x, x + w / count - 0.014, sill, head, -0.112, i % 4 ? timber : 'matte:#4c3225')
  }
  for (const x of [l + 0.032, r - 0.032]) k.box(x, (head + sill) / 2, -0.091, 0.062, head - sill, 0.083, timber)
  k.box(r - 0.165, 1.05, -0.043, 0.048, 0.18, 0.052, 'metal:#a5987f')
}

// Tall corner casements and the slender privacy lights above the brickwork.
function window(k: Kit, hole: Hole, frame = timber) {
  const [l, r, y, Y] = hole
  lining(k, hole, 0, -0.145, brick)
  lights(k, l, r, y, Y, { z: -0.138, frame, pitch: Y - y > 0.6 ? 1.17 : 2.6, deep: 0.079 })
  k.box((l + r) / 2, y - 0.038, -0.041, r - l + 0.063, 0.076, 0.209, concrete)
}

function garden(k: Kit, site: Feature, face: Elevation, base: number, i: number) {
  const w = face.w,
    half = w / 2
  const cuts: [number, number][] = []
  if (i === 22 || i === 36) cuts.push([half - 1.38, half])
  if (i === 23 || i === 37) cuts.push([-half, half - 0.235])
  if (i === 5 || i === 54) cuts.push([half - 2.77, half])
  if (i === 36) cuts.unshift([-half + 0.24, -half + 2.49])
  if ([2, 17, 35, 47].includes(i)) cuts.push([half - 2.85, half - 0.21])
  if ([13, 31, 43, 62].includes(i)) cuts.push([half - 2.64, half - 0.24])
  if ([9, 27, 41, 58].includes(i)) cuts.push([-half + 0.19, -half + 1.64])
  const end = [1, 16, 34, 46].includes(i),
    side = [8, 26, 57].includes(i)
  const section = (l: number, r: number) => {
    if (r - l < 0.005) return
    if (end || side) {
      const slot: Hole = [l + 0.28, l + (end ? 6.55 : w - 0.32), 2.045, 2.432]
      pierced(k, [l, r], [base, floor], [slot], brick)
      window(k, slot)
      k.box((l + r) / 2, floor - 0.065, -0.086, r - l, 0.13, 0.22, coping)
      return
    }
    k.box((l + r) / 2, (wallTop + base) / 2, -0.104, r - l, wallTop - base - 0.014, 0.208, brick)
    k.box((l + r) / 2, wallTop - 0.039, -0.104, r - l, 0.078, 0.24, coping)
  }
  let from = -half
  for (const [l, r] of cuts) {
    section(from, l)
    gate(k, l, r, threshold(k, site, face, (l + r) / 2) - 0.023)
    from = r
  }
  section(from, half)
}

// A low parapet with a narrow concrete cap and shadow line.
function parapet(k: Kit, l: number, r: number, top = terrace, back = false) {
  const low = floor - 0.13
  k.box((l + r) / 2, (top + low) / 2, -0.108, r - l, top - low, 0.216, back ? 'paintedStock:#c7c0b4' : brick)
  k.box((l + r) / 2, top, -0.105, r - l, 0.068, 0.24, coping)
  quad(k, l, r, top - 0.068, top - 0.03, 0.006, 'metal:#554d44')
}

// The two D flats in each arm face opposite ways. Their living rooms
// project onto the roof terrace. The study returns at its glazed corner.
function upper(k: Kit, apron: number, outer: boolean) {
  const length = 13.48,
    depth = 6.76,
    width = length + 1.3
  const roof = 5.62,
    head = 5.2
  lid(k, [-apron, -depth, length, 0], floor, 'flags:#988e7e')
  lid(k, [-apron, -depth, length, 0], floor - 0.043, shaded, true)
  parapet(k, -apron, 0.05)
  k.at(0, 0, -depth, Math.PI, () => parapet(k, 0, apron, terrace + 0.1, !outer))
  k.at(-apron, 0, -depth, -Math.PI / 2, () => parapet(k, 0, depth, outer ? 4.24 : terrace))

  // Portland sill and window openings below the high-level band.
  const front: Hole[] = [
    [3.91, 4.83, 3.62, 4.72],
    [6.95, 8.12, floor, 4.77],
    [8.21, 9.16, 3.62, 4.72],
  ]
  pierced(k, [0, length], [floor - 0.13, 4.86], front, brick)
  for (const cut of front) window(k, cut)
  lights(k, 0, length, 4.86, head, { pitch: 2.95, frame: dark, z: -0.08, deep: 0.05 })
  k.box(length / 2, 4.84, -0.063, length, 0.061, 0.164, coping)
  k.at(length, 0, 0, Math.PI / 2, () => {
    const holes: Hole[] = [
      [0.25, 1.46, 3.57, 4.76],
      [4.04, 5.1, 3.7, 4.74],
    ]
    pierced(k, [0, depth], [floor, head], holes, brick)
    for (const cut of holes) window(k, cut)
  })
  k.at(length, 0, -depth, Math.PI, () => {
    const holes: Hole[] = [
      [5.5, 6.48, floor, 4.82],
      [7.62, 8.42, 3.61, 4.74],
      [13.44, width, 3.6, 4.76],
    ]
    pierced(k, [0, width], [floor - 0.13, 4.91], holes, brick)
    for (const cut of holes) window(k, cut)
    lights(k, 0, width, 4.91, head, { pitch: 3, frame: dark, z: -0.093 })
  })

  // Protected corner under the overhang. Only this end of the living
  // room is visible above the terrace, through the fixed side lights.
  k.at(-1.3, 0, -depth, -Math.PI / 2, () => {
    quad(k, 0, 4.04, floor, 3.08, 0, brick)
    lights(k, 0, 4.04, 3.08, head, { frame: timber, z: -0.068, pitch: 1.28, glass: 'plateGlass:#92a6a9' })
    k.box(2.02, 3.08, -0.19, 4.05, 0.083, 0.42, concrete)
  })
  k.at(0, 0, -2.72, -Math.PI / 2, () => lights(k, 0, 2.72, floor, head, { z: -0.079, frame: timber }))
  lights(k, -1.3, 0, floor, 4.84, { z: -2.796, frame: timber, pitch: 0.75, glass: 'plateGlass:#a2b6bf' })
  quad(k, -1.3, 0, 4.84, head, -2.8, shaded)
  quad(k, -1.29, 5.26, floor, 4.84, -depth + 0.17, 'plaster:#c6c0b5')
  k.box(5.22, 3.96, -4.72, 0.091, 2.51, 4.13, 'plaster:#c0b9a9')
  k.box(0.9, 3.2, -6.19, 1.9, 0.95, 0.51, 'weatheredOak:#996e49')

  // Flat felt surrounded by folded, weathered copper with narrow vertical seams.
  k.box((length - 1.3) / 2, (head + roof) / 2, -depth / 2, width + 0.4, roof - head, depth + 0.47, copper)
  lid(k, [-1.49, -depth - 0.22, length + 0.19, 0.22], head - 0.008, shaded, true)
  lid(k, [-1.415, -depth - 0.18, length + 0.12, 0.15], roof + 0.01, felt)
  for (const side of [1, -1])
    k.at(-1.5, 0, side > 0 ? 0.235 : -depth - 0.235, 0, () => {
      quad(k, 0, width + 0.4, roof - 0.06, roof + 0.018, 0.011 * side, 'metal:#445955')
      for (let j = 1; j < 18; j++) {
        const x = j * 0.842
        quad(k, x, x + 0.02, head, roof, 0.009 * side, 'metal:#4f6966')
        quad(k, x + 0.025, x + 0.106, head, roof - 0.18 + 0.09 * Math.sin(j), 0.009 * side, 'matte:#72928d')
      }
    })
}

// A and C face their private walled gardens. B bridges the two,
// with a narrow stair at each end and a small terrace over its middle.
function arm(k: Kit, front: number, outer: number, end: number) {
  const back = outer - 6.76
  k.at(0.43, 0, front, 0, () => upper(k, 8.08, false))
  k.at(21.21, 0, back, Math.PI, () => upper(k, end - 21.21, true))
  const glazing = (l: number, r: number) => {
    quad(k, l, r, -0.36, 0.42, 0, brick)
    lights(k, l, r, 0.42, 2.4, { frame: timber, z: -0.081, drawn: 3 })
    quad(k, l, r, 2.4, floor, 0, brick)
    k.box((l + r) / 2, 2.487, -0.071, r - l, 0.125, 0.22, concrete)
  }
  k.at(0, 0, front - 0.16, 0, () => {
    glazing(-6.46, 1.94)
    quad(k, 1.94, 7.65, -0.35, floor, 0, brick)
    k.box(0.11, 2.54, 0.092, 15.55, 0.146, 0.25, coping)
  })
  k.at(0, 0, front - 6.68, Math.PI, () => glazing(-7.57, 6.46))
  k.at(-6.46, 0, front - 6.68, -Math.PI / 2, () => glazing(0, 6.52))
  k.at(0, 0, back + 0.17, Math.PI, () => glazing(-end, -14.03))
  k.at(0, 0, outer - 0.16, 0, () => {
    quad(k, 14.03, 22.2, -0.35, floor, 0, brick)
    glazing(22.2, end)
  })
  lid(k, [7.62, front, 14.07, back], floor, 'flags:#8b8273')
  k.at(14.07, 0, back, Math.PI / 2, () => parapet(k, 0, back - front))
  k.at(7.62, 0, front, -Math.PI / 2, () => parapet(k, 0, back - front))
  k.at(7.71, 0, front - 0.18, -Math.PI / 2, () => glazing(0, outer - front - 1.56))
  k.at(13.99, 0, outer - 1.74, Math.PI / 2, () => glazing(0, outer - front + 3.54))
  for (const [u, v, turn] of [
    [13.64, front - 6.68, Math.PI],
    [8.27, outer - 1.72, 0],
  ])
    k.at(u, 0, v, turn, () => {
      for (let i = 0; i < 16; i++) {
        const h = ((i + 1) * floor) / 16
        k.box(i * 0.269 + 0.134, h / 2, -0.522, 0.27, h, 1.042, shaded)
      }
    })
}

export default {
  homes: {
    w148247875(k, site) {
      walls(k, site, wallTop, (face, base, i) => garden(k, site, face, base, i))
      // Pick up the small differences between the four mapped ends.
      within(k, east, () => {
        arm(k, 14.06, 24.02, 30.76)
        k.at(0, 0, 0, -Math.PI / 2, () => arm(k, 14.03, 24.2, 30.45))
        k.at(0, 0, 0, Math.PI, () => arm(k, 14.78, 24.45, 30.72))
        k.at(0, 0, 0, Math.PI / 2, () => arm(k, 14.7, 24.74, 30.58))
      })
    },
  },
  *paint(k) {
    // The courtyard tree grows inside the mapped building outline.
    // Its trunk is already within the private collision perimeter.
    broadTree(k, {
      at: [-1330.23, -1185.39],
      h: 11.65,
      clear: 6.15,
      r: 2.5,
      girth: 0.14,
      lean: [0.45, -1.23],
      bark: '#a79d88',
      limbs: 16,
      sprays: 50,
      size: 0.83,
      weep: 0.83,
      tints: ['#a3b56c', '#8fa45c', '#b5c27c'],
    })
    yield
    // Purcell cover. Leave the diagonal and the path to the gate open.
    for (const [seed, [u, v, w, h]] of [
      [-6.3, 21.23, 1.25, 0.52],
      [-4.26, 22.15, 1.62, 0.42],
      [-2.77, 23.11, 1.75, 0.81],
      [-1.3, 23.58, 2.12, 1.14],
      [-1.04, 24.96, 1.69, 0.88],
      [-0.87, 25.99, 1.55, 0.57],
      [2.96, 22.74, 1.84, 0.63],
      [3.61, 24.37, 2.12, 0.87],
      [5.36, 24.81, 2.4, 0.54],
      [6.77, 25.29, 2.15, 0.89],
      [5.43, 26.75, 1.95, 0.63],
      [3.62, 27.25, 2.04, 0.51],
    ].entries()) {
      const [x, z] = on(east, u, v)
      const tint = ['#647738', '#5b7642', '#81934b', '#86964e'][seed % 4]
      rigid(k, k.ground(x, z), () => {
        leafyShrub(k, [x, 0, z], w, h, foliage(tint), { seed, cards: 105 })
        for (let i = 0; i < 10; i++) {
          const a = i * 2.399 + seed
          clump(
            k,
            [x + 0.43 * w * Math.cos(a), 0, z + 0.43 * w * Math.sin(a)],
            0.21 + i * 0.034,
            0.65,
            i % 3 ? tint : '#939450',
            { seed: a, spikes: i % 4 === 0 }
          )
        }
      })
      yield
    }
  },
} satisfies Place
