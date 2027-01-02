import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { broadTree } from '../castleEndTrees'
import { deck, gutter, onSite, pipe, rect, wall, type Opening } from '../hillsVillas'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { pave, sheet, shrub, type P3 } from '../placeParts'
import { fork, plate, road, turn } from './plans/hillsAllianceCourt'

// Cambridge City Council, Hills Road appraisal p.20, lower image.
// https://greatercambridgeplanning.org/media/3q2l5vvm/suburbs-and-approaches-hills-road.pdf#page=24
// The west end has one tall strip of windows at the outer corner.
// White panels under the return windows stand out from the warm brick.
const brick = coat('brick:#a06b48:#9f9478').tint
const trim = '#e6e4d8'
const eaves = 8.59
const ridge = 10.76
type Light = [x: number, kind?: 'wide' | 'small' | 'entry' | 'panel' | 'stair']

function face(k: Kit, width: number, lights: Light[]) {
  const glass: Opening[] = []
  for (const [x, kind] of lights) {
    const stair = kind === 'stair',
      panel = kind === 'panel',
      entry = kind === 'entry',
      wide = kind === 'wide'
    const w = stair ? 1.48 : panel ? 1.86 : wide ? 2.68 : kind === 'small' ? 0.95 : 1.54
    for (const [i, b] of [0, 2.82, 5.64].entries()) {
      const door = entry && i === 0
      const y = b + (door || stair ? 0.15 : kind === 'small' ? 1.15 : 0.9)
      const h = b + 2.48 - y
      glass.push({
        ring: rect(x, y, w, h),
        frame: door ? 'wood:#493d35' : trim,
        cols: stair ? [] : wide ? [0.32, 0.71] : [0.64],
        rows: stair ? [0.26, 0.8] : [0.73],
        bar: 0.045,
        deep: door ? 0.3 : 0.11,
        glass: door ? 'glass:#303638' : 'glass:#43525a',
        sill: door ? undefined : trim,
        blind: !stair && !door && (i + Math.floor(x)) % 7 === 2 ? 0.33 : 0,
      })
      if (panel) {
        k.box(x, b + 0.44, 0.007, w, 0.89, 0.052, 'enamel:#ddd8c6')
        for (let j = 1; j < 5; j++) k.box(x, b + 0.178 * j, 0.035, w, 0.018, 0.014, 'enamel:#9b9b94')
      }
      if (door) {
        k.box(x, 2.61, 0.27, 2.08, 0.14, 0.86, 'stone:#aca493')
        k.box(x + 0.9, 1.36, 0.028, 0.15, 0.31, 0.07, 'metal:#56514d')
        k.box(x + 0.12, 1.24, -0.233, 0.036, 0.46, 0.12, 'metal:#a4a6a4')
      }
    }
  }
  wall(k, [0, width, -0.72, eaves], brick, glass)
  k.box(width / 2, eaves - 0.04, 0.04, width, 0.096, 0.105, gutter)
  if (width > 5.2) pipe(k, 0.19, 0, eaves)
}

// Use each arm's own gable width. The short links between the
// main roof ridges close at the eaves.
function pitched(k: Kit, a: Vec2, b: Vec2, c: Vec2, d: Vec2) {
  const up = ([x, z]: Vec2): P3 => [x, eaves, z]
  const high = (p: Vec2, q: Vec2): P3 => [(p[0] + q[0]) / 2, ridge, (p[1] + q[1]) / 2]
  const r = high(a, b),
    s = high(c, d)
  k.tri(up(a), up(b), r, brick)
  k.tri(up(c), up(d), s, brick)
  sheet(k, [up(b), up(c), s, r], 'plainClay:#6f5240')
  sheet(k, [up(d), up(a), r, s], 'plainClay:#6f5240')
}

function court(k: Kit, p: Vec2[], layout: Light[][]) {
  for (const [i, a] of p.entries()) {
    const b = p[(i + 1) % p.length]
    onSite(k, a, b, () => face(k, Math.hypot(a[0] - b[0], a[1] - b[1]), layout[i]))
  }
  deck(k, p, eaves - 0.06, 'metal:#716e66')
}

function avenue(k: Kit, { points: p }: Feature) {
  // Bedroom windows overlook Hills Avenue. The larger living and dining
  // room windows face the residents' garden. Cheffins, 7 Alliance Court.
  court(k, p, [
    [[1.96, 'wide'], [5.51], [8.76], [11.89, 'wide'], [15.73, 'entry'], [19.52, 'wide'], [22.98], [26.38]],
    [[1.43, 'entry']],
    [[2.35, 'small']],
    [[1.85, 'wide'], [5.46], [8.72, 'panel']],
    [[1.36, 'stair'], [7.48]],
    [[1.73], [4.28], [7.39, 'small'], [9.84]],
    [],
    [],
    [[2.02, 'wide'], [5.22], [7.6]],
    [[1.62], [7.91, 'stair']],
    [
      [1.54, 'panel'],
      [4.63],
      [7.56, 'small'],
      [10.43],
      [13.68],
      [16.9, 'panel'],
      [20.44, 'panel'],
      [23.46],
      [26.31, 'small'],
      [29.71, 'entry'],
      [33.49],
      [36.56, 'small'],
      [39.44, 'panel'],
    ],
    [[7.87, 'stair']],
  ])
  pitched(k, p[11], p[0], p[9], p[10])
  pitched(k, p[4], p[5], p[6], p[3])
}
function garden(k: Kit, { points: p }: Feature) {
  court(k, p, [
    [],
    [[1.93, 'wide'], [5.05], [8.18], [11.25, 'panel']],
    [[1.69, 'stair'], [7.61]],
    [[2.24, 'wide'], [5.02], [7.34, 'small']],
    [],
    [[1.64, 'small']],
    [[1.68], [4.47, 'panel'], [8.29, 'wide']],
    [[1.72], [4.59, 'small'], [7.17], [9.53]],
    [
      [1.99, 'wide'],
      [4.46, 'entry'],
      [8.18, 'panel'],
    ],
    [],
    [[1.99, 'entry']],
    [[1.68], [4.73, 'wide'], [8.04]],
    [[1.77], [6.73, 'wide'], [8.99, 'small']],
    [[1.15, 'stair'], [4.92, 'panel'], [8.15]],
  ])
  pitched(k, p[12], p[13], p[0], p[11])
  pitched(k, p[11], p[1], p[2], p[3])
  pitched(k, p[7], p[8], p[9], p[6])
}

function* grounds(k: Kit) {
  // The trunk forks above head height. Its broad crown hides most
  // of the gable, leaving the strip of glazing visible on the right.
  broadTree(k, {
    ...fork,
    h: 19.68,
    clear: 3.3,
    r: 7.72,
    stems: 3,
    limbs: 19,
    sprays: 77,
    size: 1.34,
    tints: ['#8ea04e', '#6c8738', '#829644', '#91a457'],
    bark: '#625046',
  })
  yield
  // The pre-cycleway council photograph puts the nameplate on the
  // grass at the corner. Carry the newer cycle strip past the lawns.
  terrain(k, () =>
    k.at(plate[0], 0, plate[1], turn, () => {
      for (const s of [-1, 1]) k.box(s * 0.5, 0.42, 0, 0.063, 1.02, 0.071, 'metal:#723c35')
      k.box(0, 0.85, 0.02, 1.23, 0.22, 0.052, 'metal:#58403a')
      k.sign(0, 0.85, 0.05, 1.19, 0.185, 'HILLS AVENUE', '#e4e3d9', '#33332e', 0, {
        weight: 600,
        height: 0.63,
        border: false,
      })
    })
  )
  const path = (line: Vec2[], y = -0.027) =>
    pave(
      k,
      line.map(([s, e]) => road(s, e)),
      y,
      'asphalt:#aaa295'
    )
  path([
    [6.94, 6.44],
    [164.33, 6.44],
    [164.34, 8.21],
    [7.32, 8.21],
  ])
  path([
    [-0.91, -6.44],
    [104.74, -6.44],
    [124.14, -7.33],
    [142.28, -8.34],
    [142.28, -9.79],
    [124.14, -8.96],
    [104.74, -8.17],
    [-0.91, -8.17],
  ])
  yield
  // The doorway on Hills Avenue and a pair of walks into the central
  // lawn. Rear paths are estimates and leave the garage courts clear.
  path([
    [13.43, 30.78],
    [22.82, 31.09],
    [23.17, 32.91],
    [13.98, 32.63],
  ])
  path(
    [
      [37.18, 8.15],
      [38.76, 8.15],
      [38.76, 26.49],
      [34.05, 35.83],
      [32.71, 35.9],
      [32.48, 34.55],
      [37.18, 26.13],
    ],
    -0.023
  )
  path(
    [
      [38.73, 25.59],
      [45.04, 31.98],
      [53.16, 30.55],
      [57.18, 29.64],
      [57.38, 31.03],
      [53.47, 32.04],
      [44.48, 33.6],
      [38.46, 27.21],
    ],
    -0.025
  )
  path([
    [35.54, 48.12],
    [34.87, 37.5],
    [35.36, 35.32],
    [49.28, 36.67],
    [50.15, 43.05],
    [51.47, 50.81],
    [51.97, 60.84],
    [50.51, 60.98],
    [50.19, 50.89],
    [48.95, 43.07],
    [48.02, 38.07],
    [36.37, 37.15],
    [36.91, 47.92],
  ])
  path(
    [
      [49.27, 37.33],
      [54.97, 37.31],
      [55.24, 38.94],
      [49.5, 38.91],
    ],
    -0.02
  )
  yield
  for (const [s, e, d] of [
    [19.58, 28.47, 1.35],
    [19.91, 29.62, 1.08],
    [21.44, 35.36, 1.49],
    [21.72, 36.59, 1.19],
    [24.78, 51.24, 1.42],
    [32.07, 24.63, 1.27],
    [46.03, 27.27, 1.61],
    [67.22, 17.27, 1.33],
  ])
    shrub(k, ...road(s, e), d, '#53683a')
}

export default { homes: { w172818213: avenue, w173458693: garden }, paint: grounds } satisfies Place
