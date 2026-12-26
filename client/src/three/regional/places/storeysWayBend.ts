import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import type { Plan } from '../conduitShell'
import { framed, on, saddle, shell, step } from '../huntingdonShell'
import { casement } from '../margaretShell'
import type { Place } from '../placePainters'
import { along, houseDoor, pave, sheet, stack } from '../placeParts'
import { thicket } from '../ruralParts'
import { dormer, sixPane } from '../storeysWayParts'
import plan, { eastGarden, oldGarden } from './plans/storeysWayBend'

// Three private houses around the dogleg. Historic England entries for
// the materials, principal windows, chimneys, gables and three garden axes:
// https://historicengland.org.uk/listing/the-list/list-entry/1126090 (2014)
// https://historicengland.org.uk/listing/the-list/list-entry/1422759 (2014)
// https://historicengland.org.uk/listing/the-list/list-entry/1331882 (2014)
// https://historicengland.org.uk/listing/the-list/list-entry/1126091 (1967)
// Goodhart and Gray, Storey's Way Photographic Survey, April 2016, views
// 26, 29 and 45–49, places the white fence opposite the end of the straight.
// OSM b4224293 for the wall axes and EA 1 m lidar 11 Dec 2019 for ridges.
// Dimensions of individual lights, finishes, rear returns, roof transitions,
// garden edges and paving estimated. No access or occupancy is implied.
const white = '#efece1',
  dark = '#493b2f',
  brick = 'brick:#ad7963',
  tile = 'slate:#aa7057'

/** Ovolo frame and bars set just out from the face of the wall. */
function oval(k: Kit, x: number, y: number) {
  const point = (i: number, r: number): [number, number, number] => {
    const a = (i * Math.PI) / 10
    return [x + Math.cos(a) * 0.39 * r, y + Math.sin(a) * 0.55 * r, 0.04]
  }
  for (let i = 0; i < 20; i++) {
    const a = point(i, 1),
      b = point(i + 1, 1)
    k.tri([x, y, 0.04], a, b, 'glass:#444f56')
    sheet(k, [a, point(i, 1.24), point(i + 1, 1.24), b], white)
  }
  for (const i of [0, 5]) {
    const [a, b] = point(i, 1),
      [c, d] = point(i + 10, 1)
    k.rod(a, b, 0.05, c, d, 0.05, 0.02, white, 5)
  }
}

// No 29. The entrance is on the north-west end. The three-bay white
// garden front, on the right return, faces the long stretch of road.
function mansard(k: Kit, site: Feature) {
  framed(
    k,
    [
      [-1151.3, -1305.9],
      [-0.433, 0.901],
    ],
    () => {
      const body: Plan = [0, 11.55, -12.7, 0],
        stock = 'stock:#d3bc99',
        roof = 'slate:#79604c'
      shell(k, body, 3.08, stock, ['front', 'back'])
      shell(k, body, 3.08, '#efece3', ['left', 'right'])
      // The steep part of the roof is the upper storey.
      for (const which of ['right', 'left'] as const) {
        on(k, body, which, -6.35, () => {
          sheet(
            k,
            [
              [-6.42, 3.03, 0.12],
              [6.42, 3.03, 0.12],
              [6.42, 5.61, -1.2],
              [-6.42, 5.61, -1.2],
            ],
            roof
          )
          k.box(0, 2.99, 0, 12.87, 0.13, 0.34, white)
          k.box(0, 2.7, 0.02, 12.71, 0.18, 0.1, stock)
          for (const x of [-4.23, 0, 4.23]) {
            if (x === 0) casement(k, 0, 0.14, 1.95, 2.28, 2, 4, white)
            else sixPane(k, x, 1.62, 1.17, 1.72, white)
            const hipped = x !== 0
            k.at(x, 0, -0.03, 0, () =>
              dormer(
                k,
                {
                  w: hipped ? 3.6 : 2.46,
                  low: 3.26,
                  top: 4.99,
                  pitch: 1.95,
                  side: white,
                  roof,
                  hat: hipped ? [1, 1.12] : undefined,
                  trim: white,
                },
                () => casement(k, 0, 3.52, 1.47, 1.22, 2)
              )
            )
            if (which === 'right')
              for (const side of [-1, 1])
                k.box(x + side * (x === 0 ? 1.27 : 0.9), 1.56, 0.065, 0.49, 1.85, 0.09, '#496454')
          }
        })
      }
      saddle(k, [1.2, 10.35, -12.7, 0], {
        axis: 'z',
        eaves: 5.6,
        ridge: [5.78, 6.7],
        wall: stock,
        finish: roof,
        over: 0.08,
      })
      for (const end of ['front', 'back'] as const)
        on(k, body, end, 5.775, () => {
          sheet(
            k,
            [
              [-5.78, 3.06, 0],
              [5.78, 3.06, 0],
              [4.575, 5.61, 0],
              [-4.575, 5.61, 0],
            ],
            stock
          )
          for (const x of [-3.83, 3.83]) stack(k, x, -0.43, 2.9, 7.46, stock, 2)
          if (end === 'front') {
            k.box(0, 2.46, 0.01, 6.4, 6.24, 0.04, white)
            k.at(0, 0, 0.035, 0, () => {
              houseDoor(k, 0, step(k, site) + 0.09, '#465447', white, false)
              for (const x of [-2.15, 2.15]) oval(k, x, 1.5)
              for (const x of [-2.12, 0, 2.12]) sixPane(k, x, 4.39, 1.03, 1.33, white)
              for (const s of [-1, 1]) {
                k.box(0.73 * s, 1.22, 0.1, 0.2, 2.5, 0.2, white)
                k.box(0.73 * s, 2.41, 0.13, 0.34, 0.18, 0.29, white)
              }
              casement(k, 0, 2.19, 1.12, 0.29, 3, 1)
              k.box(0, 2.59, 0.29, 2.06, 0.15, 0.79, 'metal:#6a716f')
            })
          } else
            for (const x of [-1.88, 1.88]) {
              sixPane(k, x, 1.61, 1.13, 1.57, white)
              casement(k, x, 3.75, 1.16, 1.14)
            }
        })
    }
  )
}

// No 48. A long white range, a low eave over the cycle store, and two
// intersecting gables. The highest one has a third window in the roof.
function artsAndCrafts(k: Kit, site: Feature) {
  framed(k, [oldGarden(0, 0), [-0.9, -0.436]], () => {
    const body: Plan = [0, 20.2, -8.3, 0],
      wall = 'paintedStock:#f3eee2'
    shell(k, body, 2.95, wall, ['front', 'right', 'left'])
    shell(k, body, 6.3, wall, ['back'])
    saddle(k, body, {
      eaves: [6.3, 2.95],
      ridge: [-4.94, 11],
      wall,
      finish: tile,
      over: 0.22,
      gaps: [[10.3, 18.76]],
    })
    stack(k, 3.26, -4.94, 8.2, 12.14, brick, 3)
    stack(k, 16.62, -6.51, 7.45, 11.73, brick, 4)
    for (const [x, X, top, high, z] of [
      [10.5, 13.52, 7.74, 5.19, 1.12],
      [13.52, 18.47, 10.18, 6.26, 1.16],
    ]) {
      const wing: Plan = [x, X, -4.91, z]
      shell(k, wing, high, wall, ['front', 'left', 'right'])
      saddle(k, wing, {
        axis: 'z',
        eaves: high,
        ridge: [(x + X) / 2, top],
        ends: ['gable', 'joined'],
        wall,
        finish: tile,
      })
      on(k, wing, 'front', (x + X) / 2, () => {
        if (top < 8) {
          casement(k, 0, 0.53, 0.68, 0.78, 1, 2, dark)
          casement(k, 0, 3.56, 1.42, 1.24, 2, 3, dark)
        } else {
          for (const h of [0.98, 4.1]) {
            casement(k, -1.1, h, 1.24, 1.19, 2, 3, dark)
            casement(k, 0.78, h, 1.77, 1.19, 3, 3, dark)
          }
          casement(k, 0, 7.34, 1.18, 1.04, 2, 3, dark)
        }
      })
    }
    for (const x of [1.4, 9.75, 19.24]) {
      houseDoor(k, x, step(k, site) + 0.07, dark, dark, false)
      for (const y of [0.42, 1.72]) k.box(x - 0.1, y, 0.092, 0.66, 0.046, 0.02, 'metal:#262420')
    }
    casement(k, 2.84, 1.04, 0.58, 0.95, 1, 3, dark)
    casement(k, 4.63, 1.06, 1.64, 1.04, 3, 3, dark)
    casement(k, 7.34, 1.06, 2.66, 1.04, 5, 3, dark)
    k.at(5.63, 0, -0.6, 0, () =>
      dormer(k, { w: 3.1, low: 3.87, top: 5.36, pitch: 1.63, side: wall, roof: tile, hat: [1.3, 1.2] }, () =>
        casement(k, 0, 4.08, 2.59, 1.04, 5, 3, dark)
      )
    )
    for (const which of ['left', 'right'] as const)
      on(k, body, which, -4.8, () => {
        for (const x of [-1.77, 1.53]) casement(k, x, 1.04, 1.29, 1.1, 2, 3, dark)
        casement(k, 0, 4.14, 1.3, 1.1, 2, 3, dark)
        casement(k, 0.13, 7.54, 0.7, 1.04, 1, 3, dark)
      })
    on(k, body, 'back', 10.1, () => {
      houseDoor(k, 0, step(k, site) + 0.07, dark, dark, false)
      for (const x of [-8, -3.71, 3.71, 8]) {
        const wide = Math.abs(x) < 6
        casement(k, x, 1.04, wide ? 3.15 : 2.04, 1.31, wide ? 6 : 4, 3, dark)
        casement(k, x, 4.28, wide ? 3.15 : 2.04, 1.14, wide ? 6 : 4, 3, dark)
        if (wide)
          k.at(x, 0, -0.36, 0, () =>
            dormer(
              k,
              { w: 1.76, low: 6.75, top: 8.05, pitch: 1.4, side: wall, roof: tile, hat: [0.7, 0.68] },
              () => casement(k, 0, 6.95, 1.15, 0.95, 2, 3, dark)
            )
          )
      }
      casement(k, 0, 4.28, 1.2, 1.14, 2, 3, dark)
    })
  })
}

// No 54. A pantiled hip and a projecting entrance with five oval lights.
function lennel(k: Kit, site: Feature) {
  framed(k, [eastGarden(0, 0), [-0.9, -0.436]], () => {
    const body: Plan = [3.7, 19.8, -10.4, -0.68],
      entry: Plan = [8.65, 14.98, -4.4, 0.52],
      wing: Plan = [0, 3.7, -7.48, 0]
    shell(k, body, 6.6, brick)
    saddle(k, body, {
      eaves: 6.6,
      ridge: [-5.5, 8.7],
      ends: [
        [6.6, 4.5],
        [6.6, 4.5],
      ],
      finish: tile,
      wall: brick,
      gaps: [[8.51, 15.11]],
    })
    shell(k, entry, 6.47, brick, ['front', 'left', 'right'])
    saddle(k, entry, {
      axis: 'z',
      eaves: 6.47,
      ridge: [11.82, 7.84],
      ends: [[6.47, 2.47], 'joined'],
      finish: tile,
      wall: brick,
    })
    shell(k, wing, 4.94, brick, ['front', 'left', 'back'])
    saddle(k, wing, {
      eaves: 4.94,
      ridge: [-3.74, 6.47],
      ends: [[4.94, 2.6], 'joined'],
      finish: tile,
      wall: brick,
    })
    on(k, entry, 'front', 11.82, () => {
      houseDoor(k, 0, step(k, site) + 0.1, '#303c38', white, false)
      casement(k, 0, 2.24, 1.21, 0.38, 4, 1)
      for (const x of [-0.8, 0.8]) k.box(x, 1.36, 0.1, 0.19, 2.79, 0.19, white)
      k.box(0, 2.75, 0.19, 2.14, 0.17, 0.45, white)
      for (const x of [-2, 2]) oval(k, x, 1.74)
      for (const x of [-2, 0, 2]) oval(k, x, 4.92)
      for (let i = 0; i < 20; i++) k.box(-2.97 + i * 0.31, 6.18, 0.07, 0.12, 0.2, 0.19, white)
    })
    for (const x of [6.09, 17.43]) {
      stack(k, x, -5.5, 5.5, 9.91, brick, 3)
      on(k, body, 'front', x, () => {
        for (const u of [-0.94, 0.94]) for (const y of [1.65, 4.9]) sixPane(k, u, y, 1.12, 1.72, white)
      })
    }
    on(k, wing, 'front', 1.83, () => sixPane(k, 0, 1.53, 1.2, 1.61, white))
    on(k, wing, 'left', -3.55, () => casement(k, 0, 1.12, 2.21, 1.12, 4))
    on(k, wing, 'back', 1.83, () => houseDoor(k, 0, step(k, site), dark))
    for (const end of ['left', 'right'] as const)
      on(k, body, end, -5.54, () => {
        for (const x of [-1.95, 1.95])
          for (const y of [1.62, 4.96]) if (end === 'right' || y > 4) sixPane(k, x, y, 1.16, 1.65, white)
      })
    on(k, body, 'back', 11.82, () => {
      for (const x of [-6.2, -3.1, 0, 3.1, 6.2]) {
        sixPane(k, x, 4.92, 1.17, 1.75, white)
        if (x !== 0) sixPane(k, x, 1.64, 1.17, 1.78, white)
        else casement(k, 0, 0.16, 1.82, 2.24, 2, 4)
      }
    })
  })
}

export default {
  *paint(k) {
    const path = (at: typeof oldGarden, u: number, half: number, from: number, to: number, finish: string) =>
      pave(k, [at(u - half, from), at(u + half, from), at(u + half, to), at(u - half, to)], -0.015, finish)
    for (const x of [1.4, 9.75, 19.24]) path(oldGarden, x, 0.57, 0, 15.4, 'aggregate:#c2ac8e')
    path(eastGarden, 11.82, 0.74, 0.52, 10.13, 'pavers:#ad8171')
    path(eastGarden, 18.44, 1.42, -0.6, 10.21, 'aggregate:#bdad97')
    const approach = (x: number, z: number): Vec2 => [
      -1151.3 - 0.433 * x - 0.901 * z,
      -1305.9 + 0.901 * x - 0.433 * z,
    ]
    path(approach, 5.78, 0.7, 0, 5, 'flags:#9e978d')
    path((u, v) => approach(v, u), 4.3, 0.7, 6.48, 36.25, 'aggregate:#a69885')
    yield
    for (const [name, line, depth, height] of plan.walls) {
      if (name.startsWith('hedge')) thicket(k, line, depth, height, { sprays: 4 })
      else
        along(k, line, 3, (w) => {
          const count = Math.ceil(w / 0.18)
          for (const h of [0.31, 0.82]) k.box(0, h, 0, w, 0.086, 0.06, white)
          for (let i = 0; i < count; i++) {
            const x = w * ((i + 0.5) / count - 0.5)
            k.box(x, 0.47, 0.04, 0.095, 1.13, 0.045, white)
            k.tri([x - 0.0475, 1.03, 0.063], [x + 0.0475, 1.03, 0.063], [x, 1.12, 0.063], white)
          }
        })
      yield
    }
  },
  homes: { w148247836: artsAndCrafts, w148247852: lennel, w161923915: mansard },
} satisfies Place
