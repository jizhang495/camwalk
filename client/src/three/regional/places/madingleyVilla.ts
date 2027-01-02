import type { Vec2 } from '../../../geo'
import { absolute, rigid, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { coat } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import type { Place } from '../placePainters'
import { garageDoor, glazed, gravelUV, houseDoor, pave, pitched, sheet, stack } from '../placeParts'
import { thicket } from '../ruralParts'
import { at, garage, origin, planted, workshop, yaw } from './plans/madingleyVilla'

// 25 Madingley Road. Bidwells Residential, CAM250673, plates 46 (north),
// 45 (south) and 38 (site), undated. Align the stair and garden bays with
// the footprint. Use the EA December 2019 TL4055 survey for the roofs.
// https://www.bidwells-residential.co.uk/properties/madingley-road-cambridge2/rps_bid-CAM250673/
// Retain the photographed drive, render and leaded windows. The changes
// in 26/03365/HFUL may postdate these views. Side windows estimated.
const dash = coat('dash:#b7a88f')
const upper = coat('dash:#c6b59c')
const roof = coat('agedClay:#645143').tint
const pale = '#f2ece0'
const sill = 'stone:#494641'
const eaves = 6.75
const width = 17.24
const depth = 10.82

type Window = [x: number, low: number, wide: number, height: number, lights: number]
function wall(k: Kit, w: number, row: Window[]) {
  const holes = row.map(
    ([x, low, wide, h, lights]): Hole => ({
      x,
      low,
      w: wide,
      top: low + h,
      lights,
      kind: 'window',
      deep: 0.105,
    })
  )
  paintWall(k, {
    w,
    base: -0.73,
    tops: [
      [0, eaves],
      [w, eaves],
    ],
    holes,
    paint: (y) => (y < 3.31 ? dash : upper),
    sills: 'street',
  })
  for (const [x, y, b, h, n] of row) {
    casement(k, x, y, b, h, -0.105, n, h > 1.6 ? 'top' : 'plain', pale, 25, undefined, 'leaded:#697375')
    k.box(x, y - 0.04, 0.006, b + 0.09, 0.08, 0.228, sill)
  }
  k.box(w / 2, 3.31, 0.013, w, 0.055, 0.055, 'render:#9b8f7b')
}

function front(k: Kit) {
  wall(k, width, [
    [1.17, 1.31, 1.33, 1.83, 2],
    [3.33, 1.32, 0.79, 1.8, 1],
    [5.41, 1.34, 1.38, 1.81, 2],
    [3.79, 4.78, 1.46, 1.24, 2],
    [5.98, 4.85, 0.56, 1.14, 1],
    [15.94, 1.22, 1.31, 1.92, 2],
    [15.94, 4.47, 1.33, 1.52, 2],
  ])
  // The hipped stair bay with the little square light below the staircase.
  k.at(6.5, 0, 1.74, 0, () => {
    wall(k, 4.7, [
      [2.05, 1.38, 0.78, 0.73, 1],
      [2.24, 3.78, 2.67, 2.51, 3],
    ])
    bar(k, 2.24, 4.87, -0.052, 2.62, 0.097, 0.078, pale)
  })
  k.at(6.5, 0, 0, -Math.PI / 2, () => wall(k, 1.74, []))
  k.at(11.2, 0, 1.74, Math.PI / 2, () => wall(k, 1.74, []))
  k.at(8.85, 0, 0.16, 0, () =>
    pitched(k, {
      w: 2.35,
      d: 1.58,
      eaves,
      ridge: 7.43,
      finish: roof,
      wall: upper.tint,
      hips: [1.58, 1.58],
      over: 0.49,
      trim: pale,
    })
  )

  houseDoor(k, 13.18, 0.16, 'wood:#38352f', '#c3b6a3', false)
  for (const x of [12.43, 13.93]) k.box(x, 1.33, 0.144, 0.275, 2.76, 0.31, 'stone:#aea08c')
  k.box(13.18, 2.72, 0.18, 1.84, 0.29, 0.39, 'stone:#bbaa9c')
  k.box(13.18, 2.94, 0.224, 2.02, 0.15, 0.54, sill)
  for (const x of [2.34, 2.77, 6.31, 16.92]) {
    k.cyl(x, 3.18, 0.115, 0.057, 0.057, 6.58, pale, 9)
    for (const y of [1.54, 3.29, 5.92]) k.cyl(x, y, 0.115, 0.072, 0.072, 0.056, pale, 8)
    k.rod(x, 6.04, 0.115, x, 6.37, 0.421, 0.057, pale)
  }
  k.rod(4.97, 3.89, 0.085, 6.32, 3.51, 0.085, 0.055, pale)
}

// The bay in the garden projects through the eaves. Its lower pair of
// glazed doors sits between two angled casements.
function south(k: Kit) {
  k.at(width, 0, -depth, Math.PI, () =>
    wall(k, width, [
      [9.2, 1.12, 2.59, 1.77, 4],
      [9.2, 4.39, 2.59, 1.73, 4],
      [13.85, 1.14, 1.28, 1.77, 2],
      [13.85, 4.39, 1.28, 1.73, 2],
    ])
  )
  const bay: Vec2[] = [
    [15.44, -depth],
    [14.64, -12.24],
    [12.04, -12.16],
    [10.79, -depth],
  ]
  for (let i = 1; i < bay.length; i++) {
    const [x, z] = bay[i - 1],
      [u, v] = bay[i],
      w = Math.hypot(u - x, v - z)
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      if (i === 2)
        wall(k, w, [
          [0.32, 1.11, 0.48, 1.8, 1],
          [1.3, 0.26, 1.14, 2.65, 2],
          [2.28, 1.11, 0.48, 1.8, 1],
          [w / 2, 4.38, w - 0.2, 1.7, 3],
        ])
      else
        wall(k, w, [
          [w / 2, 1.11, w - 0.25, 1.8, 2],
          [w / 2, 4.38, w - 0.25, 1.7, 2],
        ])
      k.box(w / 2, 6.39, 0.04, w + 0.15, 0.18, 0.19, pale)
      k.box(w / 2, 6.56, 0.08, w + 0.28, 0.17, 0.34, 'metal:#6d6656')
    })
  }
  sheet(
    k,
    bay.map(([x, z]) => [x, 6.77, z]),
    'felt:#776f61'
  )
  k.box(13.33, 0.08, -12.52, 1.61, 0.25, 0.74, 'stone:#a39b83')
}

function dormer(k: Kit, x: number, south: boolean) {
  k.at(x, 0, south ? -9.75 : -1.07, south ? Math.PI : 0, () => {
    k.box(0, 8.2, -1.15, 1.86, 1.57, 2.29, 'render:#ebe7d9')
    glazed(k, 0, 7.76, 1.52, 1.04, { frame: pale, lights: 2, glass: 'leaded:#56666d', sill })
    k.at(0, 0, -1.08, 0, () =>
      pitched(k, {
        w: 1.04,
        d: 1.08,
        eaves: 9,
        ridge: 9.64,
        finish: roof,
        wall: pale,
        hips: [0.95, 0.95],
        over: 0.11,
        trim: pale,
      })
    )
  })
}

function house(k: Kit) {
  front(k)
  south(k)
  // Unseen end walls, simpler than the two principal elevations.
  for (const east of [true, false])
    k.at(east ? 0 : width, 0, east ? -depth : 0, east ? -Math.PI / 2 : Math.PI / 2, () => {
      wall(k, depth, [
        [2.34, 1.24, 1.3, 1.75, 2],
        [7.84, 1.24, 1.32, 1.75, 2],
        [2.34, 4.45, 1.3, 1.59, 2],
        [7.84, 4.45, 1.32, 1.59, 2],
      ])
      glazed(k, depth / 2, 7.49, 1.32, 1.32, { glass: 'leaded:#60655c', sill })
    })
  k.at(width / 2, 0, -depth / 2, 0, () =>
    pitched(k, {
      w: width / 2,
      d: depth / 2,
      eaves,
      ridge: 10.93,
      finish: roof,
      wall: 'render:#c4b299',
      over: 0.42,
      verge: 0.085,
      trim: pale,
    })
  )
  const pitch = Math.atan2(10.93 - eaves, depth / 2)
  k.box(5.86, 8.31, -1.92, 0.91, 0.055, 0.77, pale, pitch)
  k.box(5.86, 8.34, -1.92, 0.78, 0.049, 0.64, 'glass:#535856', pitch)
  dormer(k, 8.13, false)
  dormer(k, 8.02, true)
  dormer(k, 13.39, true)
  for (const x of [0.36, width - 0.36, 4.92]) {
    const middle = x === 4.92
    k.at(x, 0, middle ? -7.93 : -depth / 2, Math.PI / 2, () => {
      stack(k, 0, 0, middle ? 8.11 : 9.34, middle ? 12.47 : 11.82, 'render:#b8a991', middle ? 2 : 4)
    })
  }
}

function outbuildings(k: Kit) {
  rigid(k, k.ground(...garage), () =>
    k.at(garage[0], 0, garage[1], yaw, () => {
      k.box(0, 1, 0, 3.18, 2.91, 5.36, 'plank:#747352')
      k.at(0, 0, 2.68, 0, () => garageDoor(k, 0, 0.04, 2.55, 'wood:#525f47'))
      k.at(0, 0, 0, Math.PI / 2, () =>
        pitched(k, {
          w: 2.68,
          d: 1.59,
          eaves: 2.45,
          ridge: 3.75,
          finish: roof,
          wall: 'plank:#747352',
          over: 0.14,
        })
      )
    })
  )
  rigid(k, k.ground(...workshop), () =>
    k.at(workshop[0], 0, workshop[1], yaw, () => {
      k.box(0, 1, 0, 7.02, 2.95, 5.14, 'plank:#878767')
      pitched(k, {
        w: 3.51,
        d: 2.57,
        eaves: 2.47,
        ridge: 4.14,
        finish: roof,
        wall: 'plank:#878767',
        over: 0.18,
      })
      k.at(0, 0, -2.57, Math.PI, () => {
        for (const x of [-1.63, 0.76]) glazed(k, x, 0.86, 1.82, 1.21, { frame: '#d7cec0', lights: 3 })
        houseDoor(k, 2.66, 0.13, 'wood:#576553')
      })
      // Photographed dark panels over the garden windows.
      for (let i = -2; i <= 2; i++)
        k.box(i * 1.11, 3.37, -1.34, 1.08, 0.058, 2.53, 'glass:#39414d', -Math.atan2(1.67, 2.57))
    })
  )
}

export default {
  *paint(k) {
    // Tie into the existing opening at the footway in mathsCentreGardens.
    const drive: Vec2[] = [
      [0, 0.04],
      [6.46, 0.04],
      [6.46, 1.79],
      [11.23, 1.79],
      [11.23, 0.04],
      [17.21, 0.04],
      [17.21, -6.9],
      [22.58, -6.9],
      [22.58, 0.82],
      [24.6, 0.82],
      [24.1, 4.1],
      [17.35, 6.22],
      [12.58, 6.3],
      [11.32, 8.67],
      [12.0, 14.54],
      [7.53, 15.17],
      [6.86, 9.31],
      [5.22, 8.99],
      [2.22, 9.66],
      [0.1, 9.8],
      [-1.2, 9.69],
      [-1.13, 4.22],
      [0.12, 2.25],
    ]
    pave(
      k,
      drive.map(([x, z]) => at(x, z)),
      -0.028,
      'looseGravel:#c9b090',
      gravelUV
    )
    yield
    outbuildings(k)
    yield
    for (const line of planted) {
      thicket(k, line, 1.18, 2.08, { rough: 0.18, sprays: 4 })
      yield
    }
    absolute(k, () => {
      const bush = (u: number, v: number, size: number, tint: string) => {
        const [x, z] = at(u, v)
        leafyShrub(k, [x, k.ground(x, z) - 0.07, z], size * 1.12, size, foliage(tint), {
          cards: 53,
          seed: x,
          size: 0.19 + 0.17 * size,
        })
      }
      for (const [u, v, h] of [
        [0.6, 0.91, 1.52],
        [1.52, 0.73, 1.39],
        [2.27, 0.63, 1.31],
        [15.4, 0.61, 2.41],
        [16.68, 1.2, 2.22],
        [5.75, 10.05, 1.39],
        [4.53, 10.16, 1.76],
        [2.93, 10.71, 1.65],
        [12.78, 8.39, 2.21],
        [14.42, 6.93, 2.07],
        [16, 7.37, 3.7],
        [17.45, 7.56, 3.18],
      ])
        bush(u, v, h, '#4b642f')
      for (let i = 0; i < 24; i++) {
        const x = i * 0.91 - 0.66
        if (x > 12.29 && x < 14.56) continue
        bush(x, -13.15 + 0.45 * Math.cos(2 * x), 0.75 + 0.28 * Math.sin(x), '#608047')
      }
    })
  },
  homes: {
    w169842504(k) {
      k.at(origin[0], 0, origin[1], yaw, () => house(k))
    },
  },
} satisfies Place
