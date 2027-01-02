import { terrainHeight } from '@camwalk/shared'
import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { deck, windowBay } from './accordiaParts'
import { downpipe, pierced, type Opening } from './ironworksParts'
import { sheet, stack } from './placeParts'

// Mr Ignavy, 10 April 2026, and Howard Slatter, 2018. Four front doors
// are visible today, plus a door on the stepped return at 127A.
// https://www.geograph.org.uk/photo/8292185
// https://trumpingtonlocalhistorygroup.org/streets/streets_longroad_west/
// The older council survey records the shutters, plinth and half hips.
// https://www.greatercambridgeplanning.org/media/hwbb4mep/suburbs-and-approaches-long-road.pdf#page=27
// EA returns put the break in the mansard at about 4.8 m and the ridge at
// 5.3 m. The back, exact window bars and internal party lines are estimates.
const render = 'paintedStock:#f9e8e4',
  white = '#f1efe3',
  pitchTile = 'concreteTile:#5b4636',
  tar = 'matte:#373634',
  gutter = 'metal:#413e3b'

function casement(x: number, y: number, w: number, h: number, shade = false, panes = true): Opening {
  return {
    x,
    y,
    w,
    h,
    plain: true,
    deep: 0.14,
    fill(k, w, h, deep) {
      windowGlass(k, 0, h / 2, 0, w, h, Math.round(x * 3))
      if (shade) panel(k, 0, h * 0.71, 0.017, w, h * 0.58, '#b4aa99')
      for (const u of [-w / 2 + 0.04, 0, w / 2 - 0.04]) {
        k.box(u, h / 2, 0.039, 0.072, h, 0.09, white)
      }
      if (panes) for (const u of [-w / 4, w / 4]) panel(k, u, h / 2, 0.042, 0.024, h, white)
      for (let i = 0; i < 4; i++)
        if (panes || i % 3 === 0)
          k.box(0, 0.034 + (i * (h - 0.068)) / 3, 0.033, w, i % 3 ? 0.032 : 0.068, 0.063, white)
      k.box(0, -0.024, deep / 2, w + 0.14, 0.072, deep + 0.21, white)
    },
  }
}

function greenDoor(x: number, y: number, paint: string): Opening {
  return {
    x,
    y,
    w: 1,
    h: 2.08,
    plain: true,
    deep: 0.19,
    fill(k, w, h, depth) {
      k.box(0, h / 2, 0, w, h, 0.058, white)
      k.box(0, 1, 0.039, 0.858, 2, 0.048, paint)
      for (const s of [-1, 1]) {
        for (const v of [0.51, 1.22]) k.box(s * 0.191, v, 0.069, 0.292, 0.58, 0.017, paint)
        panel(k, s * 0.18, 1.749, 0.066, 0.29, 0.32, 'glass:#667772')
      }
      k.box(0, 0.858, 0.074, 0.276, 0.059, 0.027, 'metal:#a29469')
      k.box(0.34, 1.06, 0.092, 0.044, 0.086, 0.072, 'metal:#b8aa8a')
      k.box(0, -0.035, depth / 2 + 0.082, 1.12, 0.103, depth + 0.19, 'stone:#bfb9ac')
      k.box(0, 2.147, depth + 0.178, 1.22, 0.075, 0.46, white, 0.103)
      for (const s of [-1, 1]) k.rod(s * 0.483, 1.927, depth, s * 0.483, 2.102, depth + 0.32, 0.032, white, 5)
    },
  }
}

// Looking out from the house, a roof coordinate is [depth behind the eaves, height].
const profile: Vec2[] = [
  [-0.12, 2.43],
  [0.98, 4.84],
  [2.39, 5.36],
  [6.48, 4.59],
  [7.72, 2.43],
]
const eaves = profile[0][1],
  depth = 7.6
function dormer(k: Kit, x: number) {
  const opening = casement(0, 3.24, 1.12, 1.21)
  k.at(x, 0, -0.073, 0, () => {
    pierced(k, [-0.675, 0.675], [3.19, 4.52], white, [opening])
    for (const s of [-1, 1]) {
      const u = s * 0.675
      k.tri([u, 3.19, 0], [u, 4.52, s === 1 ? -0.791 : 0], [u, 4.52, s === 1 ? 0 : -0.791], 'metal:#938a77')
    }
    k.box(0, 3.188, -0.083, 1.36, 0.065, 0.226, white)
    k.box(0, 4.535, -0.373, 1.38, 0.06, 0.876, 'metal:#afa797', -0.068)
  })
}

type Cottage = { left: number; right: number; lights: number[]; doors: number[]; paint: string; pot?: number }
const cottages: Record<string, Cottage> = {
  w171557631: { left: 0, right: 4.83, lights: [2.44], doors: [0.83], paint: 'enamel:#305d4b', pot: 2.65 },
  w769787376: { left: 4.83, right: 9.15, lights: [5.38], doors: [6.84, 8.38], paint: 'enamel:#285545' },
  w769787377: {
    left: 9.15,
    right: 13.59,
    lights: [10.17, 12.54],
    doors: [],
    paint: 'enamel:#346653',
    pot: 9.96,
  },
  w769787378: {
    left: 13.59,
    right: 17.82,
    lights: [16.21],
    doors: [14.36],
    paint: 'enamel:#204837',
    pot: 17.23,
  },
}

export function millCottage(k: Kit, site: Feature) {
  const { left, right, lights, doors, paint, pot } = cottages[site.id]
  // One level and orientation for all four stamps so the pitched roof meets.
  const level = terrainHeight(38.0, 2602.85)
  const grade = (x: number) => terrainHeight(29 + x * 0.993, 2601.69 + x * 0.118) - level
  k.at(29, level - foundationLevel(site), 2601.5, Math.atan2(-2.1, 17.7), () => {
    const windows = lights.map((x) => casement(x, 0.79, 1.06, 1.29, x < 8 || x > 15, x < 8))
    pierced(
      k,
      [left, right],
      [-0.48, eaves],
      render,
      [...windows, ...doors.map((x) => greenDoor(x, grade(x) + 0.112, paint))],
      [[-0.48, 0.21, tar]]
    )
    for (const x of lights)
      for (const s of [-1, 1]) {
        const u = x + s * 0.668
        k.box(u, 1.435, 0.025, 0.23, 1.29, 0.05, white)
        for (let i = 0; i < 11; i++) panel(k, u, 0.878 + i * 0.112, 0.056, 0.169, 0.032, '#aaa89f')
      }
    if (right === 13.59) downpipe(k, 11.19, grade(11.19), 2.38, gutter)
    k.at(right, 0, -depth, Math.PI, () => {
      const w = right - left
      pierced(k, [0, w], [-0.55, eaves], render, [casement(w * 0.61, 0.82, 1.28, 1.15)])
    })
    for (const end of [false, true]) {
      if ((end && right !== 17.82) || (!end && left !== 0)) continue
      k.at(end ? right : 0, 0, end ? 0 : -depth, end ? Math.PI / 2 : -Math.PI / 2, () => {
        const holes = end
          ? [greenDoor(2.724, grade(right) + 0.03, paint), casement(5.64, 0.81, 1.07, 1.26, false, false)]
          : []
        pierced(k, [0, depth], [-0.52, eaves], render, holes, [[-0.52, 0.21, tar]])
        const [a, b, c, d, e] = end ? profile : profile.map(([z, y]): Vec2 => [depth - z, y]).reverse()
        const h = Math.min(b[1], d[1])
        k.tri([a[0], eaves, 0], [b[0], eaves, 0], [b[0], b[1], 0], render)
        k.tri([d[0], eaves, 0], [e[0], eaves, 0], [d[0], d[1], 0], render)
        pierced(
          k,
          [b[0], d[0]],
          [eaves, h],
          render,
          end ? [casement(5.64, 3.01, 1.04, 1.27, false, false)] : []
        )
        sheet(
          k,
          [
            [b[0], h, 0],
            [d[0], h, 0],
            [d[0], d[1], 0],
            [b[0], b[1], 0],
          ],
          render
        )
        sheet(
          k,
          [
            [b[0], b[1], 0],
            [d[0], d[1], 0],
            [c[0], c[1], -1.38],
          ],
          pitchTile
        )
        // Narrow tiled hood above the door on the return.
        if (end) {
          const l = 1.84,
            r = 3.59
          sheet(
            k,
            [
              [l, eaves, 0.61],
              [r, eaves, 0.61],
              [r, 4.84, 0],
              [l, 4.84, 0],
            ],
            pitchTile
          )
          for (const x of [l, r]) k.tri([x, eaves, 0], [x, eaves, 0.61], [x, 4.84, 0], render)
          k.box(2.715, eaves, 0.302, 1.75, 0.072, 0.61, white)
          k.box(2.715, eaves, 0.604, 1.75, 0.083, 0.119, gutter)
          downpipe(k, 3.59, -0.15, 2.37, gutter)
        }
      })
    }
    const l = left === 0 ? 1.38 : left,
      r = right === 17.82 ? right - 1.38 : right
    for (let i = 1; i < profile.length; i++) {
      const [u, y] = profile[i - 1],
        [v, h] = profile[i]
      sheet(
        k,
        [
          [i === 3 ? l : left, y, -u],
          [i === 3 ? r : right, y, -u],
          [i === 2 ? r : right, h, -v],
          [i === 2 ? l : left, h, -v],
        ],
        pitchTile
      )
    }
    for (const z of [0.117, -depth - 0.117])
      k.box((left + right) / 2, eaves - 0.01, z, right - left, 0.111, 0.124, gutter)
    k.rod(l, 5.36, -2.39, r, 5.36, -2.39, 0.08, pitchTile, 6)
    for (const x of lights) dormer(k, x)
    if (pot !== undefined) stack(k, pot, -2.36, 4.69, 5.67, right === 17.82 ? 'brick:#b0765d' : 'stock:#b4a482')
  })
}

// The Orangery. Sebastian Ballard, 27 December 2007 and NP Architects.
// https://www.geograph.org.uk/photo/644073
// https://www.nparchitects.co.uk/portfolios/long-road/
// The survey gives three distinct levels. The guard footprint includes
// the projecting balconies. Recess the walls to leave the glazing behind.
const buff = 'stock:#fae2a8',
  frame = 'metal:#474d4c',
  fascia = 'metal:#d3d2c5',
  storey = 2.89
const four: Vec2[] = [
  [-3.86, 0],
  [5.57, 0],
  [5.57, -7.56],
  [8.42, -7.56],
  [8.42, -16.46],
  [8.42, -19.24],
  [4.21, -19.24],
  [-6.4, -19.24],
  [-6.4, -9.56],
  [-3.86, -9.56],
]
const eastWing: Vec2[] = [
  [8.42, -7.56],
  [19.5, -7.56],
  [19.5, -16.46],
  [12.98, -16.46],
  [8.42, -16.46],
]
const westWing: Vec2[] = [
  [-11.62, -8.2],
  [-6.4, -8.2],
  [-6.4, -9.56],
  [-6.4, -19.24],
  [-10.55, -19.24],
  [-10.55, -13.17],
  [-11.62, -13.17],
]
const two: Vec2[] = [
  [8.42, -16.46],
  [12.98, -16.46],
  [12.98, -26.05],
  [3, -26.05],
  [3, -22.24],
  [4.21, -22.24],
  [4.21, -19.24],
  [8.42, -19.24],
]

function wing(k: Kit, ring: Vec2[], floors: number, adjoining: number[]) {
  const top = floors * storey
  deck(k, ring, top)
  ring.forEach(([x, z], i) => {
    const first = adjoining[i] ?? 0
    if (first >= floors) return
    const [u, v] = ring[(i + 1) % ring.length]
    const w = Math.hypot(x - u, z - v)
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      const holes: Opening[] = []
      for (let n = first; n < floors; n++) {
        const y = storey * n
        const bay = (x: number, w: number, lights: number, tall = false) => {
          const shade = (n + i + Math.floor(x)) % 5 === 0
          holes.push(windowBay(x, y + (tall ? 0.18 : 1.19), w, tall ? 2.1 : 1.12, lights, shade ? 0.48 : 0))
        }
        if (ring === four && i === 0) {
          bay(1.64, 2.27, 2, true)
          bay(w - 1.37, 2.58, 3)
        } else if (ring === four && i === 1) {
          bay(1.14, 2.09, 3)
          bay(w - 1.16, 0.83, 1)
        } else if (ring === four && i === 2) {
          bay(1.32, 2.05, 2, true)
          k.box(w - 0.29, y + 1.43, 0.23, 0.08, 2.9, 0.079, frame)
          k.box(w / 2, y + 2.64, 0.25, w, 0.19, 0.54, frame)
        } else if (ring === eastWing && i === 0) {
          bay(1.17, 1.32, 2)
          bay(3.66, 0.69, 1)
          bay(6.09, 1.99, 3)
          bay(9.39, 2.74, 3, true)
        } else if (w > 2.79) {
          const count = Math.max(1, Math.floor(w / 2.95))
          for (let j = 0; j < count; j++)
            bay((w * (j + 0.5)) / count, 1.72, 2, (ring === two || ring === eastWing) && !j)
        }
      }
      pierced(k, [0, w], [first ? first * storey : -0.63, top], buff, holes)
      if (ring === eastWing && i === 0) k.box(w / 2, 2 * storey - 0.06, 0.03, w, 0.083, 0.067, 'stock:#e0c48c')
      k.box(w / 2, top - 0.064, 0.22, w + 0.52, 0.2, 0.57, fascia)
      k.box(w / 2, top - 0.197, 0.136, w + 0.12, 0.067, 0.33, frame)
      if (!first && w > 7)
        downpipe(k, i === 0 ? (ring === four ? 3.23 : 2.47) : w - 0.15, -0.31, top - 0.23, 'metal:#858073')
    })
  })
}

function balcony(k: Kit, x: number, z: number, w: number, d: number, side: number, levels: number) {
  k.at(x, 0, z, 0, () => {
    for (let n = 1; n < levels; n++) {
      const y = n * storey
      k.box(0, y, d / 2, w, 0.17, d, frame)
      k.box(0, y + 0.58, d, w, 1, 0.022, 'plateGlass:#a4acac')
      k.box(0, y + 1.08, d, w, 0.055, 0.062, fascia)
      for (const s of [-1, 1]) {
        const length = s === side ? d + 2.32 : d
        k.box((s * w) / 2, y + 0.58, d - length / 2, 0.021, 1, length, 'plateGlass:#a4acac')
        k.box((s * w) / 2, y + 1.08, d - length / 2, 0.065, 0.056, length, fascia)
      }
      k.box(side * (w / 2 - 0.64), y, -1.16, 1.28, 0.17, 2.32, frame)
    }
    const top = storey * (levels - 1) + 1.12
    for (const u of [-w / 2, 0, w / 2]) k.box(u, top / 2 - 0.18, d, 0.08, top + 0.36, 0.086, frame)
    for (const v of [-2.32, 0]) k.box((side * w) / 2, top / 2 - 0.18, v, 0.077, top + 0.36, 0.086, frame)
  })
}

export function orangery(k: Kit) {
  k.at(-10.6, 0, 2581.5, -0.186, () => {
    wing(k, four, 4, [0, 0, 0, 3, 2, 2, 0, 3])
    wing(k, eastWing, 3, [0, 0, 0, 2, 4])
    wing(k, westWing, 3, [0, 0, 4])
    wing(k, two, 2, [3, 0, 0, 0, 0, 0, 4, 4])
    balcony(k, -2.54, 0, 5.08, 1.08, -1, 4)
    balcony(k, 18.52, -7.56, 5.36, 1.78, 1, 3)
    for (const [x, z] of [
      [-0.79, 0],
      [19.04, -7.56],
    ]) {
      for (let i = 0; i < (x < 0 ? 4 : 3); i++) {
        k.cyl(x, i * storey + 2.04, z + 0.062, 0.14, 0.14, 0.1, frame, 10, Math.PI / 2)
        k.cyl(x, i * storey + 2.04, z + 0.119, 0.096, 0.096, 0.015, '#ede7d8', 10, Math.PI / 2)
      }
    }
  })
}
