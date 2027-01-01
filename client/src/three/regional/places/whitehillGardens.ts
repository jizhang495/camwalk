import type { Vec2 } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { clump } from '../../plants'
import { broadTree } from '../castleEndTrees'
import { twenty } from '../laidPavement'
import type { Place } from '../placePainters'
import { along, pave } from '../placeParts'
import { masonry, paintYard, stripe } from '../yardParts'
import {
  cabinets,
  eight,
  five,
  four,
  flats,
  junction,
  pier,
  porch,
  row,
  screens,
  signs,
  south,
  steps,
  tree,
  wide,
  yard,
} from './plans/whitehillGardens'

// The photographs of 21a and 84 show two kinds of pierced front wall.
// The upper panels at 21a are pale cast blocks from pier to pier. At 84
// there are six small open squares in each of two long red brick panels.
function walls(k: Kit) {
  for (const { line, panels, concrete } of screens) {
    const brick = masonry(concrete ? 'brick:#90694c' : 'brick:#b56d4e:#964b32:0.35')
    const coping = 'stone:#beaf99'
    const y = concrete ? 0.58 : 0.36,
      high = concrete ? 0.47 : 0.286
    along(k, line, Math.hypot(line[1][0] - line[0][0], line[1][1] - line[0][1]) / panels, (d, _, last) => {
      k.box(0, y / 2 - 0.11, 0, d, y + 0.22, 0.213, brick)
      const opening = concrete ? d - 0.269 : 2.11
      if (!concrete) {
        const cheeks = (d - opening) / 2
        for (const side of [-1, 1])
          k.box((side * (opening + cheeks)) / 2, y + high / 2, 0, cheeks, high, 0.209, brick)
        k.box(0, 0.754, 0, d, 0.218, 0.218, brick)
      }
      const l = opening / (concrete ? 5 : 6)
      const cast = concrete ? 'stone:#fffaf0' : 'stone:#e5d9bd',
        bc = y + high * 0.5
      for (const h of [y + 0.022, y + high - 0.022]) k.box(0, h, 0, opening, 0.046, 0.156, cast)
      for (let i = 0; i <= Math.round(opening / l); i++) {
        const u = -opening / 2 + i * l
        k.box(u, bc, 0, 0.043, high, 0.168, cast)
        if (i === 0) continue
        for (const sign of [-1, 1]) {
          k.box(u - l / 2 + sign * l * 0.21, bc, 0, 0.034, high * 0.63, 0.106, cast, 0, 0, sign * 0.59)
          k.box(u - l / 2, bc + sign * high * 0.29, 0, l * 0.31, 0.042, 0.101, cast)
        }
      }
      const top = concrete ? y + high : 0.86
      k.box(0, top + 0.03, 0, d, 0.059, 0.269, concrete ? coping : '#736353')
      for (const x of last ? [-d / 2, d / 2] : [-d / 2]) {
        k.box(x, top * 0.5 - 0.036, 0, 0.311, top + 0.34, 0.301, brick)
        k.box(x, top + 0.161, 0, 0.396, 0.079, 0.369, coping)
      }
    })
  }
}

const font = { font: 'Arial,sans-serif', border: false, height: 0.86 }
function at(k: Kit, [x, z]: Vec2, yaw: number, draw: () => void) {
  rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, draw))
}
// The 2023 photograph looks south. The poles are planted in the verge.
// Keep their plates above pedestrians and leave a pavement behind them.
function mouth(k: Kit) {
  for (const [i, p] of signs.entries())
    at(k, p, junction.yaw, () => {
      const hand = i ? -1 : 1,
        y = i ? 2.87 : 3.33,
        grey = 'metal:#676d71',
        plate = '#f3f3e9'
      k.cyl(0, (y + 0.22) / 2, 0, 0.042, 0.044, y + 0.47, grey, 8)
      for (const v of [-0.3, 0.38]) k.box(0.38 * hand, y + v, 0, 0.86, 0.04, 0.041, grey)
      k.at(0.396 * hand, y, 0.044, 0, () => {
        k.box(0, 0, 0, 0.764, 1.109, 0.045, grey)
        k.box(0, 0, 0.024, 0.731, 1.057, 0.015, '#26292c')
        k.box(0, 0, 0.033, 0.696, 1.015, 0.013, plate)
        k.rod(0, 0.129, 0.039, 0, 0.129, 0.049, 0.31, '#b12026', 24)
        k.rod(0, 0.129, 0.049, 0, 0.129, 0.058, 0.254, plate, 24)
        k.sign(0, 0.129, 0.063, 0.407, 0.29, '20', plate, '#17181c', 0, font)
        k.sign(0, -0.332, 0.044, 0.596, 0.172, 'ZONE', plate, '#191b1c', 0, font)
      })
    })
  // A painted square of worn red tarmac and the two yellow lines.
  const centre = (x: number, z: number) => junction(16.16 + x, 3.21 - z)
  pave(
    k,
    [centre(-1.12, -1.79), centre(1.12, -1.79), centre(1.12, 1.79), centre(-1.12, 1.79)],
    -0.005,
    'asphalt:#ad6254'
  )
  twenty(k, centre)
  for (const side of [-1, 1])
    for (const gap of [0.19, 0.31]) {
      const line = [junction(17.31 + side * (2.95 - gap), 10.32), junction(17.17 + side * (2.95 - gap), -3.24)]
      stripe(k, line, [0, 13.56], 0, { wide: 0.061, y: -0.002, finish: 'marking:#d8b654' })
    }
  at(k, pier, junction.yaw, () => {
    const wall = masonry('brick:#995942:#77452f:0.48')
    k.box(0, 0.481, 0, 1.132, 1.55, 0.401, wall)
    k.box(0, 1.294, 0, 1.24, 0.095, 0.479, 'stone:#494039')
    k.box(0, 1.019, 0.204, 1.112, 0.331, 0.016, 'enamel:#3180a1')
    k.sign(0, 1.072, 0.219, 0.99, 0.142, 'Autumn House', '#3180a1', '#f7e6b2', 0, {
      ...font,
      font: 'Georgia,serif',
    })
    k.sign(0, 0.941, 0.219, 0.953, 0.099, '588 Newmarket Road', '#3180a1', '#f7e6b2', 0, font)
  })
}

// Utility boxes at the junction and beside the open side drive of 38.
function fittings(k: Kit) {
  for (const [p, yaw, w, h, d, col] of cabinets)
    at(k, p, yaw, () => {
      k.box(0, h * 0.5 - 0.052, 0, w, h + 0.105, d, 'enamel:' + col)
      k.box(0, h - 0.012, 0, w + 0.041, 0.046, d + 0.039, 'metal:' + col)
      for (const x of [-w * 0.24, w * 0.24]) {
        k.box(x, h * 0.51, d * 0.5, w * 0.464, h * 0.91, 0.036, 'enamel:' + col)
        k.box(x + w * 0.17, h * 0.57, d * 0.5 + 0.03, 0.023, 0.073, 0.018, 'metal:#6f6b5d')
      }
    })
  for (const [front, u] of [
    [four, 2.08],
    [five, 2.11],
    [eight, 2.11],
    [steps, 0.64],
    [flats, 4.3],
  ] as const)
    at(k, front(u, 0.111), front.yaw, () => {
      k.box(0, 0.691, 0, 0.437, 0.556, 0.18, 'enamel:#d9dbd4')
      k.box(0, 0.69, 0.1, 0.377, 0.019, 0.039, '#aaa69c')
      k.cyl(-0.11, 0.219, 0.023, 0.019, 0.019, 0.487, '#d6d3bd', 6)
    })
}
// Two listing views of the green show the same gate beneath a common
// canopy, and the narrow dark gate of the low store at the free end.
function canopies(k: Kit) {
  // Three projecting battens in each square bay gable. The pair on
  // the right is dark, and on the left it is painted out in cream.
  for (const [u, tint] of [
    [4.045, '#cec7af'],
    [7.333, '#642d32'],
  ] as const)
    at(k, eight(u, 0.774), eight.yaw, () => {
      k.box(0, 6.007, 0, 0.093, 1.02, 0.059, tint)
      for (const s of [-1, 1]) k.box(0.287 * s, 5.775, 0, 0.097, 0.782, 0.051, tint, 0, 0, -s * 0.813)
    })

  at(k, south(-6.65, 0.29), south.yaw, () => {
    k.box(0, 2.19, 0, 3.47, 0.13, 0.65, 'stone:#887662')
    k.box(0, 2.17, 0.33, 3.51, 0.12, 0.038, 'board:#77563c')
  })
  // The later glazed entrance at 45 has a tiled roof pitched forward
  // from the wall. It stands above the flat cap of the standard porch.
  at(k, porch(4.16, 0.71), porch.yaw, () => {
    k.box(0, 2.919, 0, 2.11, 0.079, 1.69, 'plain:#945646', 0.41)
    for (const x of [-1.01, 1.01]) {
      k.box(x, 2.903, 0, 0.053, 0.09, 1.66, '#f0ebe4', 0.41)
      for (let i = 0; i < 5; i++) {
        const depth = 1.34 - i * 0.26
        k.box(x, 2.68 + i * 0.112, -0.726 + depth / 2, 0.049, 0.115, depth, 'board:#eae9dd')
      }
    }
  })
  for (const [u, v, h] of [
    [-1.75, 5.88, 0.72],
    [1.53, 5.89, 0.77],
    [4.79, 5.92, 0.74],
    [7.76, 5.93, 0.98],
    [12.54, 5.87, 0.92],
  ]) {
    at(k, porch(u, v), porch.yaw, () => {
      k.box(0, h / 2 - 0.05, 0, 0.285, h + 0.1, 0.28, masonry('brick:#aa7656'))
      k.box(0, h + 0.031, 0, 0.33, 0.067, 0.329, 'stone:#a49380')
    })
  }
}

// Rough grass and rushes are cropped at the path edges. Each clump
// sits on its own ground level, including on the sloping plot of 33.
function planting(k: Kit) {
  for (let i = 0; i < 48; i++) {
    const [x, z] = row(2.48 + ((i * 1.516) % 3.96), 0.49 + ((i * 0.863) % 3.76))
    rigid(k, k.ground(x, z), () =>
      clump(k, [x, 0, z], 0.16 + (i % 7) * 0.021, 0.69, i % 3 ? '#a6b14c' : '#cbad58', { seed: i, cards: 7 })
    )
  }
  for (const p of [
    wide(8.28, 1.19),
    wide(8.64, 1.06),
    wide(8.93, 1.27),
    flats(4.71, 0.59),
    flats(6.91, 0.54),
  ]) {
    at(k, p, 0, () => clump(k, [0, 0, 0], 1.11, 0.86, '#8ba951'))
  }
}
export default {
  *paint(k) {
    mouth(k)
    yield
    fittings(k)
    canopies(k)
    yield
    planting(k)
    yield
    walls(k)
    yield
    broadTree(k, {
      at: tree,
      h: 4.76,
      clear: 2.31,
      r: 3.35,
      girth: 0.135,
      lean: [2.39, 5.95],
      tints: ['#8fab5e', '#709348', '#a2b657', '#7f983f'],
      bark: '#756c56',
      limbs: 14,
      sprays: 42,
      size: 0.37,
      tight: 1.04,
    })
    yield* paintYard(k, yard)
  },
} satisfies Place
