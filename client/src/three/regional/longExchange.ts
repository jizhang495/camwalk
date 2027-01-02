import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length, yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { downpipe, light, pierced, type Opening } from './ironworksParts'
import { sheet } from './placeParts'

// Cambridge Trunks Telephone Exchange, w172275061. Compare the two approaches
// from Long Road on 10 April 2026 and the end-on photograph in February 2019.
// https://www.geograph.org.uk/photo/8292181
// https://www.geograph.org.uk/photo/8292179
// https://www.geograph.org.uk/photo/6531757
// EA composite returns separate a low west range, the 9.5 m front block,
// the four-metre loading wing and the high hall at the back of the site.
// The unseen returns and details of roof plant are estimates.
const brick = 'stock:#ddb078',
  frame = 'castConcrete:#f2ede0',
  sash = 'metal:#f0eadb'
const glass = 'glass:#586975',
  zinc = 'metal:#6e7170',
  iron = 'metal:#3d403f'
const frontHeight = 9.46,
  low = 4.12,
  west = 5.21,
  hall = 14.53

function glazing(x: number, y: number, w: number, h: number, cols = 2, shade = 0): Opening {
  return {
    x,
    y,
    w,
    h,
    plain: true,
    lining: frame,
    deep: 0.156,
    fill: light({ frame: sash, cols, tint: glass, rail: h * 0.41, shade }),
  }
}

function brickEnd(k: Kit, w: number) {
  const x = w * 0.409
  const stair = glazing(x, 5.53, 2.24, 3.32)
  pierced(
    k,
    [0, w],
    [-0.58, frontHeight],
    brick,
    [glazing(x, 1.17, 2.26, 2.04, 1), stair],
    [
      [0, 0.31, frame],
      [4.27, 4.72, frame],
      [9.06, frontHeight, frame],
    ]
  )
  for (const u of [0.16, x - 1.291, x + 1.291, w - 0.16]) k.box(u, 4.7, 0.024, 0.32, 9.58, 0.094, frame)
  k.box(x, 4.37, 0.03, 2.25, 2.25, 0.08, frame)
  for (const y of [6.11, 7.95]) k.box(x, y, -0.106, 2.18, 0.064, 0.079, sash)
  k.box(x, 0.58, 0.031, 2.24, 1.14, 0.085, frame)
  // The offset conduit turns around the eastern corner above the blue door.
  k.box(w / 2, 4.54, 0.139, w, 0.081, 0.079, zinc)
  for (const [u, h] of [
    [x + 1.94, 0.64],
    [w - 0.26, 1.58],
  ])
    k.box(u, 4.54 - h / 2, 0.137, 0.08, h, 0.082, zinc)
  k.box(w - 0.63, 3.72, 0.17, 0.273, 0.162, 0.26, iron)
  panel(k, w - 0.63, 3.71, 0.309, 0.222, 0.105, '#dbd4bf')
  k.box(w - 2.01, 2.64, 0.107, 0.23, 0.23, 0.137, zinc)
  k.box(w - 0.67, 1.62, 0.111, 0.68, 0.42, 0.056, '#dde2db')
}

function wing(k: Kit, w: number) {
  const n = 12,
    bay = w / n,
    holes: Opening[] = []
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * bay
    const wide = i === 0 || i === 4 || i === 7
    holes.push(glazing(x, 5.27, bay - (wide ? 0.51 : 1.07), 3.42, 2, i % 4 === 1 ? 0.22 : 0))
    if (i === 0) {
      holes.push({
        x,
        y: 0.346,
        w: 2.7,
        h: 2.54,
        plain: true,
        lining: frame,
        fill(k, width, h) {
          panel(k, 0, h / 2, 0, width, h, glass)
          for (const s of [-1, 1]) {
            k.box(s * 0.414, h / 2, 0.045, 0.807, h, 0.08, 'enamel:#284d80')
            for (let j = 1; j <= 3; j++) k.box(s * 1.096, j * 0.635, 0.042, 0.512, 0.064, 0.07, sash)
          }
          k.box(-0.36, 1.56, 0.101, 0.29, 0.31, 0.02, frame)
        },
      })
    } else holes.push(glazing(x, 1.08, bay - (wide ? 0.6 : 1.04), 2.08, 2, i % 3 === 1 ? 0.36 : 0))
    for (const y of [1.56, 6.89]) k.box(i * bay + 0.119, y, 0.037, 0.237, y < 3 ? 3.82 : 4.93, 0.115, frame)
    if (i % 4 === 0) downpipe(k, (i + 1) * bay - 0.048, 0.02, 5.25, zinc)
  }
  pierced(k, [0, w], [-0.65, frontHeight], brick, holes, [
    [0, 0.34, frame],
    [3.18, 4.66, frame],
    [8.73, frontHeight, frame],
  ])
  k.box(w / 2, 4.491, 0.085, w, 0.078, 0.122, zinc)
  k.box(bay / 2, 0.167, 0.254, 2.84, 0.386, 0.55, frame)
  k.box(bay / 2, 0.353, 0.54, 2.88, 0.058, 0.068, 'marking:#d6b754')
  for (const x of [0.067, bay - 0.09]) k.rod(x, 0.334, 0.582, x, 1.084, 0.582, 0.036, sash, 6)
  k.rod(0.067, 1.084, 0.582, bay - 0.09, 1.084, 0.582, 0.035, sash, 6)
}

function office(k: Kit, w: number) {
  const holes: Opening[] = []
  const bay = w / 5
  for (let i = 0; i < 5; i++) {
    const x = (i + 0.5) * bay
    holes.push(glazing(x, 6.64, bay - 0.31, 2.25, 2, i % 2 ? 0.56 : 0))
    holes.push(glazing(x, 4.59, bay - 0.3, 1.05, 2))
    if (i) holes.push(glazing(x, 0.81, bay - 0.31, 1.91, 2))
    else {
      holes.push(glazing(x, 0.037, bay - 0.39, 2.79, 4))
      k.box(x, 3.18, 0.986, bay + 0.21, 0.127, 2.16, frame)
      for (const u of [x - bay / 2 + 0.13, x + bay / 2 - 0.13]) k.box(u, 1.37, 1.9, 0.077, 3.69, 0.077, sash)
    }
    k.box(i * bay + 0.094, 4.48, 0.029, 0.188, 9.97, 0.121, frame)
  }
  pierced(k, [0, w], [-1.25, 9.61], brick, holes, [
    [0.48, 0.76, frame],
    [2.75, 3.06, frame],
    [4.27, 4.59, frame],
    [5.67, 6.56, frame],
    [8.92, 9.61, frame],
  ])
}

function plantHall(k: Kit, w: number, base: number) {
  const n = Math.round(w / 4.51),
    step = w / n,
    holes: Opening[] = []
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * step
    const open = glazing(x, 10.67, step - 0.32, 2.61, 2, 0.68)
    open.lining = zinc
    holes.push(open)
    for (const y of [0.17, 5.97]) holes.push(glazing(x, y, 1.69, 3.41, 1, i % 3 === 0 ? 0.61 : 0.28))
    for (const u of [i * step + 0.16, (i + 1) * step - 0.16])
      k.box(u, 4.61, 0.053, 0.31, 9.94, 0.24, 'castConcrete:#bbb5aa')
    if (i % 2) downpipe(k, i * step + 0.15, 4.73, hall + 0.18, iron)
  }
  pierced(k, [0, w], [base, hall], 'castConcrete:#c5c0b3', holes, [
    [3.92, 4.99, 'castConcrete:#968f82'],
    [9.64, 10.62, 'castConcrete:#a3a29c'],
    [10.63, 13.33, zinc],
  ])
}

// Two short aerial assemblies and housings stand above the front of the hall.
function skyline(k: Kit) {
  for (const [x, z] of [
    [184.23, 2523.6],
    [197.64, 2526.73],
  ]) {
    k.box(x, hall + 0.57, z, 3.29, 1.23, 2.95, 'castConcrete:#c6c5c0', 0, -0.17)
    for (const s of [-1, 1]) {
      k.cyl(x + s * 0.78, hall + 2.31, z, 0.042, 0.064, 3.66, zinc, 6)
      k.box(x + s * 0.93, hall + 3.53, z, 0.215, 1.26, 0.237, 'metal:#c8c9c6')
    }
    for (const y of [2.35, 2.84]) k.box(x, hall + y, z, 1.61, 0.053, 0.056, zinc)
  }
  k.box(179.7, hall + 1.53, 2481.2, 10.29, 3.16, 7.88, 'castConcrete:#bbbab6', 0, -0.17)
  k.box(172.48, hall + 1.46, 2515.5, 7.27, 3.13, 5.07, 'castConcrete:#c2c4c4', 0, -0.17)
  k.box(166.63, 11.19, 2557.11, 6.24, 3.32, 6.08, frame, 0, -0.17)
  k.box(166.63, 12.88, 2557.11, 6.53, 0.164, 6.36, zinc, 0, -0.17)
  k.box(166.39, 13.78, 2556.58, 1.05, 2.43, 1.06, brick, 0, -0.17)
  k.box(182, 15.627, 2552.96, 2.19, 12.4, 2.22, 'stock:#c99d66', 0, -0.17)
  k.box(182, 21.721, 2552.96, 2.23, 0.75, 2.25, 'stock:#9b7758', 0, -0.17)
}

const between = ([x, z]: Vec2, [u, v]: Vec2, t: number): Vec2 => [x + t * (u - x), z + t * (v - z)]

export function exchange(k: Kit, site: Feature) {
  const p = site.points
  // The public sill is substantially higher than the interpolated ground
  // below the rear plant hall. Keep the roof line level across each range.
  const entry = terrainHeight(...p[2])
  k.at(0, entry - foundationLevel(site), 0, 0, () => {
    const roof = (h: number, ...pts: Vec2[]) =>
      sheet(
        k,
        pts.map(([x, z]) => [x, h, z]),
        'matte:#858883'
      )
    function face(
      a: Vec2,
      b: Vec2,
      h: number,
      base: number,
      finish: string,
      paint?: (k: Kit, w: number, base: number) => void
    ) {
      const w = length(a, b)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        if (paint) paint(k, w, base)
        else panel(k, w / 2, (h + base) / 2, 0, w, h - base, finish)
        if (paint !== brickEnd) k.box(w / 2, h + 0.012, -0.063, w + 0.072, 0.097, 0.194, zinc)
      })
    }
    const wingBack: Vec2 = [151.42, 2561.56],
      step: Vec2 = [153.96, 2546.38]
    const loading = between(p[3], p[4], 0.665),
      rear = between(p[6], p[5], 0.691)
    const westStep = between(p[15], p[14], 0.478)
    // Front block with the shallow gable and the white stair light.
    face(p[1], p[2], frontHeight, -0.58, brick, brickEnd)
    face(p[2], p[3], frontHeight, -0.65, brick, wing)
    face(wingBack, p[0], frontHeight, west, brick)
    face(p[0], p[1], frontHeight, -0.64, brick)
    const ridge = between(p[1], p[2], 0.5),
      back = between(wingBack, p[3], 0.5)
    for (const [a, b] of [
      [p[1], wingBack],
      [p[2], p[3]],
    ]) {
      const rise = 0.38
      const left = a === p[1]
      const edge: [number, number, number][] = [
        [a[0], frontHeight, a[1]],
        [b[0], frontHeight, b[1]],
        [back[0], frontHeight + rise, back[1]],
        [ridge[0], frontHeight + rise, ridge[1]],
      ]
      sheet(k, left ? edge.reverse() : edge, 'matte:#766957')
    }
    k.tri(
      [p[1][0], frontHeight, p[1][1]],
      [p[2][0], frontHeight, p[2][1]],
      [ridge[0], frontHeight + 0.38, ridge[1]],
      frame
    )
    // Lower western wing, office and loading bay.
    const westJoin = between(p[15], p[14], 0.315)
    roof(west, p[15], p[0], wingBack, step, westJoin)
    roof(west, westJoin, step, p[6], p[7], westStep)
    face(westStep, p[15], west, -1.02, brick)
    face(p[15], p[0], west, -0.67, brick)
    face(p[6], p[7], west, -2.26, brick)
    roof(9.61, wingBack, p[3], loading, rear, step)
    face(p[3], loading, 9.61, -1.24, brick, office)
    face(loading, rear, 9.61, low, brick, (k, w) => {
      const holes = Array.from({ length: 3 }, (_, i) =>
        glazing(((i + 0.5) * w) / 3, 6.64, w / 3 - 1.14, 2.25, 2)
      )
      pierced(k, [0, w], [low, 9.61], brick, holes, [
        [low, 6.43, frame],
        [8.92, 9.61, frame],
      ])
      for (let i = 0; i < 4; i++) k.box(0.108 + (i * (w - 0.216)) / 3, 6.86, 0.024, 0.216, 5.51, 0.082, frame)
    })
    face(rear, p[6], 9.61, -2, brick)
    face(p[6], step, 9.61, west, brick)
    face(step, wingBack, 9.61, west, brick)
    roof(low, loading, p[4], p[5], rear)
    for (const [a, b] of [
      [loading, p[4]],
      [p[4], p[5]],
      [p[5], rear],
    ]) {
      face(a, b, low, -1.62, brick)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        const w = length(a, b)
        for (let i = 0; i < 4; i++) k.box((i / 3) * (w - 0.27) + 0.135, 1.57, 0.047, 0.27, 4.97, 0.164, frame)
        for (const y of [-0.13, 3.71]) k.box(w / 2, y, 0.031, w, 0.51, 0.134, frame)
      })
    }
    // The main concrete hall and its rear projection.
    roof(hall, westStep, p[7], p[8], p[9], p[10], p[13], p[14])
    roof(hall, p[10], p[11], p[12], p[13])
    face(westStep, p[7], hall, west, 'castConcrete:#c5c0b7')
    face(p[7], p[8], hall, -2.89, frame, plantHall)
    face(p[8], p[9], hall, -3.3, frame, plantHall)
    for (let i = 9; i < 14; i++) face(p[i], p[i + 1], hall, -3.65, 'castConcrete:#bdb8ad')
    face(p[14], westStep, hall, -2.58, 'castConcrete:#bdb8ad')
    skyline(k)
  })
}
