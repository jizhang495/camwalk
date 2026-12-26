import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  along,
  atHeight,
  hawthornWall,
  outerDoor,
  pitch,
  type RoofPoint,
  type Threshold,
} from './hawthornCourt'
import type { BuildingDetail } from './types'

// View across the island on 5 March 2015, especially the asymmetrical
// staircase lights, the two red aprons and the low red door at the turn.
// https://www.geograph.org.uk/photo/4373044
const brick = 'stock:#fff7dc',
  base = 'brick:#d39e87',
  tiles = 'slate:#d9a581'
const dark = 'enamel:#453a32',
  red = 'enamel:#963d39',
  eaves = 5.34,
  low = 2.78

function covering(k: Kit, p: Vec2[], east: Vec2, west: Vec2) {
  // Each re-entrant corner on the court has a valley, with hips
  // opposite. Extend the north pitch over the single-storey strip.
  const stations: RoofPoint[] = [
    [1109.26, 7.23, -1380.87],
    [1118.44, 6.88, -1387.03],
    [1100.29, 7.34, -1401.41],
    [1114.88, 7.35, -1406.4],
    [1129.13, 7.33, -1406.34],
    [1127.14, 7.33, -1372.13],
    [1120.48, 7.31, -1366.49],
  ]
  const outline = [...p.slice(0, 11), east, west, p[13]]
  const crests = [0, 1, 1, 0, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2]
  outline.forEach((a, i) => {
    const j = (i + 1) % outline.length,
      l = stations[crests[i]],
      r = stations[crests[j]]
    pitch(k, a, outline[j], eaves, tiles, l, l === r ? undefined : r)
    if (i <= 1 || i >= 8) k.rod(...atHeight(a, eaves), ...l, 0.079, '#79523e', 5)
  })
  for (const [a, b] of [
    [1, 0],
    [0, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
  ])
    k.rod(...stations[a], ...stations[b], 0.095, '#714938', 5)
  pitch(k, p[11], p[12], low, tiles, atHeight(east, eaves), atHeight(west, eaves))
  pitch(k, east, p[11], low, brick, atHeight(east, eaves))
  pitch(k, p[12], west, low, brick, atHeight(west, eaves))
}

// The east wall has narrow slit windows among much broader clerestories.
// Elsewhere pair taller living-room lights with single casements.
type WindowType = 'pair' | 'single' | 'high' | 'slot' | 'apron' | 'panel'
function opening(k: Kit, x: number, floor: number, type: WindowType) {
  const high = type === 'high',
    apron = type === 'apron' || type === 'panel'
  const w = type === 'slot' ? 0.39 : type === 'single' ? 0.87 : high ? 1.64 : 1.81
  const h = high ? 0.57 : type === 'slot' ? 1.12 : apron ? 1.54 : 1.6
  const sill = floor * 2.64 + (high ? 1.62 : type === 'slot' ? 1.04 : 0.65)
  const y = sill + h / 2
  k.box(x, y, 0.024, w, h, 0.104, dark)
  k.box(
    x,
    y,
    0.078,
    w - 0.121,
    h - 0.124,
    0.036,
    high ? 'glass:#53606a' : floor ? 'glass:#47535d' : 'glass:#374550'
  )
  if (w > 1) k.box(x, y, 0.112, 0.055, h - 0.05, 0.064, dark)
  if (!high && w > 0.6) k.box(x, sill + 0.61, 0.118, w - 0.04, 0.054, 0.061, dark)
  if (apron) k.box(x, sill - 0.368, 0.066, w, 0.74, 0.116, type === 'apron' ? red : dark)
  k.box(x, sill - 0.023, 0.083, w + 0.077, 0.066, 0.187, 'metal:#534740')
}
function roundabout(k: Kit, left: number) {
  for (const u of [5.45, 8.39, 18.67, 29.98]) opening(k, left + u, 0, 'high')
  for (const u of [12.13, 13.49, 16.12, 23.39, 25.54]) opening(k, left + u, 0, 'slot')
  for (const u of [3.42, 7.36, 15.94, 20.33, 24.21, 28.86, 33.72]) opening(k, left + u, 1, 'single')
  for (const u of [1.36, 5.18, 10.16, 18.01, 26.46]) opening(k, left + u, 1, 'pair')
  for (const u of [12.61, 30.97]) opening(k, left + u, 1, 'apron')
  opening(k, left + 33.72, 0, 'single')
  opening(k, left + 37.09, 0, 'pair')
  opening(k, left + 37.09, 1, 'panel')
  for (const u of [6.51, 16.99, 25.1, 32.42]) k.box(left + u, 2.64, 0.11, 0.093, 5.54, 0.132, dark)
}
function entrance(k: Kit, x: number, grade: Threshold) {
  outerDoor(k, x, grade(x), red, true)
  for (const s of [-1, 1]) {
    k.box(x + s * 1.24, 1.18, 0.078, 0.32, 2.43, 0.253, brick)
    k.box(x + s * 1.24, 2.3, 0.126, 0.4, 0.146, 0.292, base)
  }
  k.box(x, 2.466, 0.39, 3.02, 0.184, 1.18, dark)
  k.box(x, 2.59, 0.397, 3.16, 0.105, 1.223, tiles)
}
function service(k: Kit, w: number, grade: Threshold) {
  const x = w / 2 - 1.8
  k.at(x, grade(x), 0, 0, () => {
    k.box(0, 1.13, 0.037, 1.23, 2.26, 0.124, dark)
    k.box(0, 1.105, 0.119, 1.096, 2.135, 0.069, red)
    for (const y of [0.33, 0.88, 1.45, 1.93]) k.box(0, y, 0.155, 0.97, 0.042, 0.032, '#753133')
    k.box(-0.43, 1.04, 0.184, 0.14, 0.042, 0.086, 'metal:#dfb780')
    k.box(0, 0.014, 0.081, 1.35, 0.121, 0.214, 'stone:#b1a494')
  })
}

// Remaining frontages are estimates. Offset the pairs to leave the two
// ends overlooking the narrow gap into the court comparatively plain.
const groups: number[][] = [
  [2, 5.03, 8.63, 11.1, 15, 18.24],
  [3.15],
  [1.87, 4.77, 7.64],
  [2.37, 5.31, 9.62, 12.55],
  [2.35, 5.47, 8.64],
  [2.05, 4.81, 7.35],
  [2.63, 5.93, 9.33, 12.57, 16.2, 19.6, 23.25, 27.56],
  [2.36, 5.47, 8.91],
  [4.12],
  [1.91, 5.37, 8.01, 11.94, 14.25],
  [],
  [],
  [1.93, 4.57, 8.46, 12.08, 15.51],
  [2.32, 5.1, 8.16, 11.69, 14.43, 17.92, 21.55, 24.01, 27.91, 30.26],
]
function wall(k: Kit, site: Feature, a: Vec2, b: Vec2, i: number, h: number) {
  hawthornWall(k, site, a, b, h, brick, (w, grade) => {
    k.box(0, 0.119, 0.008, w - 0.016, 0.502, 0.048, base)
    if (i !== 14 && i !== 15) k.box(0, h - 0.087, 0.071, w, 0.161, 0.309, dark)
    if (i === 10) return roundabout(k, -w / 2)
    if (i === 14) return service(k, w, grade)
    if (i === 15) return
    if (i === 11) {
      for (const u of [5.87, 8.43, 13.03, 16.95]) opening(k, u - w / 2, 0, 'high')
      return
    }
    if (w > 9) k.box(w / 2 - 0.37, h / 2 - 0.076, 0.096, 0.098, h + 0.14, 0.144, dark)
    groups[i].forEach((u, j) => {
      const x = u - w / 2
      const type = (j + i) % 3 === 1 ? 'single' : 'pair'
      opening(k, x, 1, i === 9 && j === 3 ? 'panel' : type)
      if (i === 13 && j === 2) entrance(k, x, grade)
      else if ((i === 4 && j === 1) || (i === 6 && j === 6) || (i === 0 && j === 4))
        outerDoor(k, x, grade(x), red)
      else opening(k, x, 0, (i === 9 && j < 3) || i === 1 || i === 8 ? 'high' : type)
    })
  })
}

export default {
  id: 'w26986881',
  name: 'Coach House Court',
  view: [1082.45, -1400.23, 1097.31, -1396.15, 2.91],
  wall: brick,
  roof: tiles,
  eaves,
  roofRise: 2.01,
  mass(k, site) {
    const p = site.points
    const east = along(p[10], p[11], 0.887),
      west = along(p[12], p[13], 0.208)
    covering(k, p, east, west)
    const ring = [...p.slice(0, 11), east, p[11], p[12], west, p[13]]
    const edges = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 11, 15, 12, 13]
    ring.forEach((a, i) =>
      wall(k, site, a, ring[(i + 1) % ring.length], edges[i], i >= 11 && i <= 13 ? low : eaves)
    )
    return true
  },
} satisfies BuildingDetail
