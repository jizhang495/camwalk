import type { Kit } from '../kit'
import { foundationLevel } from '../foundations'
import { bulstrodeDeck, bulstrodeLight, bulstrodeWall, type Opening } from './bulstrodeGardens'
import type { BuildingDetail } from './types'

const render = 'plaster:#f8f4ee',
  buff = 'stock:#edce90',
  coping = 'metal:#525359'
const frame = 'enamel:#414144',
  boards = '#9a8370'
const roof = 8.8,
  low = 5.84

// Cambridge City Council, Madingley Road appraisal (March 2009), p. 12.
// The street balconies sit in pairs, edged in white and open on the sides.
function balcony(k: Kit, x: number, floor: number, w: number) {
  const depth = 1.16
  k.box(x, floor - 0.074, 0.53, w, 0.207, 1.31, render)
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.068), floor + 0.56, 0.57, 0.036, 1.03, depth, 'plateGlass:#a6bdc3')
    k.box(x + s * (w / 2 - 0.068), floor + 1.08, 0.57, 0.057, 0.055, depth, frame)
  }
  k.box(x, floor + 0.554, depth, w - 0.13, 0.986, 0.034, 'plateGlass:#91aab2')
  for (const dx of [-1, 0, 1]) k.box(x + dx * (w / 2 - 0.06), floor + 0.55, depth, 0.06, 1.057, 0.058, frame)
  for (const y of [0.115, 1.07]) k.box(x, floor + y, depth, w - 0.035, 0.059, 0.074, frame)
}

function lobby(k: Kit, cut: Opening, sill: number) {
  bulstrodeLight(k, cut, 0, sill, 2.92, 2.53, frame, 3, 2.12)
  k.box(0.33, sill + 1.05, -0.008, 0.044, 0.71, 0.157, 'metal:#c6bdad')
  k.box(0, sill - 0.079, 0.035, 3, 0.16, 0.39, 'stone:#beb7aa')
  k.box(0, sill + 2.575, 0.45, 3.42, 0.121, 1.03, coping)
  k.box(1.62, sill + 1.32, 0.037, 0.185, 0.412, 0.093, 'metal:#a5acaa')
  k.box(1.62, sill + 1.401, 0.092, 0.121, 0.104, 0.032, frame)
}

// The timber screens below the balconies and beside the upper lights
// change sides between floors on the west block.
function screenPanel(k: Kit, x: number, sill: number, width: number, finish: string) {
  k.box(x, sill + 1.065, 0.013, width, 2.134, 0.053, finish)
  for (let j = 1; j < 6; j++) k.box(x, sill + j * 0.355, 0.043, width - 0.02, 0.021, 0.017, '#796051')
}

// Centres and widths in each original edge frame. Short returns in the
// stepped footprint separate groups, they are not extra frontages.
const openings: Record<number, [number, number][]> = {
  1: [
    [-3.6, 1.33],
    [0, 3.54],
    [3.45, 1.63],
  ],
  3: [
    [-2.03, 3.36],
    [1.57, 1.09],
    [3.05, 1.09],
  ],
  4: [
    [-2.61, 1.65],
    [1.83, 2.32],
  ],
  6: [
    [-5.86, 1.08],
    [-4.31, 1.08],
    [-1.08, 2.89],
    [2, 1.01],
    [5.08, 2.45],
  ],
  8: [
    [-1.43, 1.15],
    [1.28, 1.71],
  ],
  9: [
    [-0.7, 1.01],
    [0.75, 1.01],
  ],
  11: [
    [-1.55, 0.95],
    [0.92, 1.65],
  ],
  12: [
    [-2.54, 0.92],
    [0.47, 1.71],
    [2.49, 0.95],
  ],
  15: [
    [-2.05, 0.93],
    [-0.66, 0.93],
    [1.49, 1.88],
  ],
  17: [[0, 3.37]],
  18: [
    [-2.05, 0.89],
    [0.29, 1.83],
  ],
  19: [[0, 2.92]],
  21: [
    [-1.54, 1.85],
    [1.11, 1.85],
  ],
  23: [[-0.54, 3.57]],
  24: [
    [-6.75, 1.43],
    [-2.3, 1.04],
    [1.14, 1.93],
    [6.01, 2.61],
  ],
  25: [
    [-4.65, 2.01],
    [-1.41, 1.37],
    [0.41, 1.24],
    [3.76, 3.24],
  ],
}

function penthouse(k: Kit) {
  // The rear set-back and width are estimated. Keep its roof and eaves
  // inside the west range, behind the projecting balcony stacks.
  const plan: [number, number][] = [
    [0, 0],
    [0, 11.65],
    [13.22, 11.65],
    [13.22, 0],
  ]
  for (let i = 0; i < 4; i++) {
    bulstrodeWall(
      k,
      plan,
      i,
      11.67,
      render,
      (cut, w) => {
        for (const x of [-0.316 * w, 0, 0.316 * w]) {
          const wide = i === 1 || i === 3
          bulstrodeLight(k, cut, x, 9.03, wide ? 2.81 : 1.54, 2.23, frame, wide ? 3 : 2)
        }
      },
      roof - 0.03
    )
  }
  k.box(6.61, 11.715, 5.825, 14.22, 0.17, 12.54, coping)
  k.box(6.61, 11.594, 5.825, 14.16, 0.069, 12.45, '#cdc9c3')
  k.box(6.85, 11.99, 4.99, 2.25, 0.408, 1.94, 'metal:#aaa69c')
  for (const x of [4.74, 5.22, 8.48]) k.cyl(x, 12.11, 4.94, 0.074, 0.081, 0.66, coping, 7)
}

export default {
  id: 'w169843785',
  name: 'Madingley Road at Bulstrode Gardens',
  view: [-1284, -880.2, -1282.4, -858.15, 5.1],
  eaves: roof,
  roofRise: 3,
  wall: buff,
  roof: coping,
  mass(k, b) {
    const p = b.points,
      level = foundationLevel(b)
    // The north-east corner is only two storeys. The wall across the
    // lower deck closes the third floor without running through the site.
    bulstrodeDeck(k, p.slice(7, 14), low)
    bulstrodeDeck(k, [...p.slice(0, 8), ...p.slice(13)], roof)
    bulstrodeWall(
      k,
      [p[7], p[13]],
      0,
      roof,
      render,
      (cut, w) => {
        bulstrodeLight(k, cut, 0, 6.14, 4.72, 2.13, frame, 4)
        k.box(0, roof - 0.024, 0, w + 0.06, 0.164, 0.24, coping)
      },
      low - 0.08
    )
    for (let i = 0; i < p.length; i++) {
      const short = i >= 7 && i <= 12
      const h = short ? low : roof
      const wall = [0, 1, 3, 4, 7, 8, 9, 10, 11, 12, 14, 15, 16, 17].includes(i)
        ? render
        : [18, 19].includes(i)
          ? boards
          : buff
      bulstrodeWall(k, p, i, h, wall, (cut, w) => {
        k.box(0, h - 0.016, -0.031, w + 0.088, 0.171, 0.209, coping)
        if (i === 23 || i === 17) {
          const pier = i === 23 ? 1.39 : 1.925
          k.box(pier, 2.86, 0.097, 0.323, 6.257, 0.246, render)
          k.box(w / 2 - 0.2, 4.02, 0.09, 0.104, 8.76, 0.111, coping)
        }
        for (let floor = 0; floor < (short ? 2 : 3); floor++) {
          const base = 0.201 + floor * 2.87
          if (i === 23 && !floor) {
            for (const dx of [-1, 1]) screenPanel(k, -0.54 + dx * 0.989, 0.299, 1.1, '#977058')
            continue
          }
          for (const [x, width] of openings[i] ?? []) {
            if (i === 19 && floor === 0) {
              lobby(k, cut, k.ground(x, 0.15) - level + 0.043)
              continue
            }
            const deck = width > 3 && floor > 0
            const sill = deck ? base + 0.054 : base + (width < 1.45 ? 0.325 : 0.184)
            const screen = i === 24 && x > 5 && floor > 0
            if (i === 21) {
              if (floor === 0) screenPanel(k, x, 0.278, width, boards)
              else if ((floor === 1) === x < 0) {
                const side = Math.sign(x)
                screenPanel(k, x - side * 0.475, sill, 0.902, boards)
                bulstrodeLight(k, cut, x + side * 0.467, sill, 0.912, 2.13, frame, 1, 1.016)
              } else
                for (const dx of [-0.558, 0.558])
                  bulstrodeLight(k, cut, x + dx, sill, 0.665, 2.13, frame, 1, 1.016)
            } else {
              const lights = width >= 2.8 ? 3 : width >= 1.5 ? 2 : 1
              bulstrodeLight(
                k,
                cut,
                x,
                sill,
                width,
                2.353 + base - sill,
                frame,
                lights,
                screen ? 1.43 : deck ? 0 : 1.01
              )
            }
            if (screen) k.box(x, sill + 0.716, -0.047, width - 0.124, 1.35, 0.03, 'glass:#95a4a4')
            if (deck) balcony(k, x, base, width + 0.46)
          }
        }
      })
    }
    k.at(p[24][0], 0, p[24][1], -Math.atan2(0.28, 0.96), () => {
      k.at(1.09, 0, 4.99, 0, () => penthouse(k))
    })
    return true
  },
} satisfies BuildingDetail
