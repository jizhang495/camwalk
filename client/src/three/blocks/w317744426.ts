import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { arcade, recessed } from '../regional/stationCourts'
import { courtDoors, face, jamb, ribs, soffit } from '../regional/stationSquareFacades'

import { near } from './regionalDetails'
import type { BuildingDetail } from './types'

// CB1 B1. Sections 8.16–22 put the hotel at the west corner, the pedestrian
// stair at the east and the cycle entrance on the return towards Carter Bridge.
// The 16 Dec 2026 OSM entrance nodes on w397941172 and w397822355
// project to 27.57 m along the square and 30.01 m along the west wall.
// https://democracy.cambridge.gov.uk/documents/s20058/121622FUL%20-%20Committee%20Report.pdf
// https://www.geograph.org.uk/photo/5701181 (8 March 2018)
// https://www.cambridge2000.com/cambridge2000/html/2017/P33019465.html (30 March 2017)
// EA regional roof range 18.3–19.4 m. The operator and the 2021 NEC
// typology study show six levels, including the two cycle decks behind the
// lower rooms. The OSM outline counts five. EA P_10771 (11 Dec 2019)
// resolves a low deck between the two upper hotel wings and raised plant
// over the square end. Panel pitches and equipment details are estimates.
// https://environment.data.gov.uk/tiles/collections/survey/lidar_composite_last_return_dsm/2022/1/TL4555
const buff = 'stock:#fff9f1',
  stone = 'portland:#e1d3b9',
  frame = 'metal:#393f40',
  flashing = 'metal:#838888',
  blue = 'glass:#728d9c',
  arcadeDepth = 1.18,
  base = 4.13,
  roof = 18.3,
  storey = (roof - base) / 5,
  deck = base + 2 * storey,
  wellDepth = 43.5

// At the north end three of the eleven bays stop at the cycle deck.
const wellHalf = (w: number) => ((w - 0.76) * 1.5) / 11

// Narrow glazed terracotta strips alternate with metal spandrels.
// Set the glass behind each continuous pier, then return the soffit over it.
function bays(k: Kit, w: number, n: number, front: boolean, west: boolean, rail: boolean) {
  const pitch = (w - 0.76) / n
  const rear = !front && !west && !rail
  const greens = ['metal:#91aa77', 'metal:#799361', 'metal:#a4b889']
  for (let i = 0; i < n; i++) {
    const x = (i + 0.5 - n / 2) * pitch
    const room = front || (west && i >= n - 4) || (rail && i < 4)
    const first = room ? 0 : 2
    const outer = front && (i === 0 || i === n - 1)
    const line = outer ? -0.38 : 0
    const h = room ? base : deck
    const opening = pitch - 0.82
    const inset = line - 0.21
    if (!room) {
      // Two ventilated parking decks, with a folded screen at each bay.
      ribs(k, x, (deck + base) / 2, -0.16, pitch, 2 * storey, 'grate:#989c9a', 43, true)
      for (const y of [base, base + storey, deck]) face(k, x, y, -0.1, pitch, 0.2, flashing)
      k.box(x - pitch / 2, (deck + base) / 2, -0.1, 0.15, 2 * storey, 0.18, frame)
      if (rear && Math.abs(x) < wellHalf(w)) continue
    }
    for (const s of [-1, 1]) {
      // One reveal at either side, merging the outer nibs at corners.
      const end = s === -1 ? i === 0 : i === n - 1
      const nib = end ? 0.79 : 0.41
      k.box(x + (s * (opening + nib)) / 2, (roof + h) / 2, line - 0.41, nib, roof - h, 0.82, buff)
    }
    // The two recessed end bays meet the side walls behind wider returns.
    if (outer) jamb(k, (Math.sign(x) * w) / 2, (roof + base) / 2, -0.19, 0.38, roof - base, buff)
    const panel = front ? greens[i % greens.length] : 'metal:#717e7d'
    for (let j = first; j < 5; j++) {
      const y = base + j * storey
      const high = 1.93
      const glass = opening * 0.73
      const shift = (opening - glass) / 2
      face(k, x, y + storey / 2, inset, opening, storey, frame)
      face(k, x, y + 0.334, inset + 0.02, opening, 0.668, flashing)
      face(
        k,
        x + shift,
        y + 1.715,
        inset + 0.013,
        glass - 0.11,
        high,
        (i + 3 * j) % 7 === 0 ? 'glass:#a6b5b5' : blue
      )
      face(k, x - glass / 2, y + 1.72, inset + 0.063, 2 * shift - 0.05, high + 0.12, panel)
      face(k, x + shift + glass * 0.22, y + 1.715, inset + 0.032, 0.048, high, frame)
      k.box(x, y + 0.703, line - 0.083, opening, 0.074, 0.27, flashing)
    }
    soffit(k, x, roof - 0.06, line - 0.11, opening, 0.23, buff)
  }
}

// Bridge the upper wall to its inset roof, stopping the coping at the well.
function cap(k: Kit, l: number, r: number, innerL: number, innerR: number) {
  const x = (l + r) / 2
  const back: [number, number, number] = [innerR, roof, -arcadeDepth]
  k.tri([l, roof, 0], [r, roof, 0], back, 'metal:#818683')
  k.tri([l, roof, 0], back, [innerL, roof, -arcadeDepth], 'metal:#818683')
  k.box(x, roof - 0.06, -0.29, r - l + 0.018, 0.138, 0.64, stone)
  face(k, x, roof - 0.37, -0.5, r - l, 0.63, buff)
}

// Falco's 2016 opening photographs show the paired west entrances.
// Both lead to a level dismount area. The separate square stair has
// handrails and a canopy. The steps and ramps start beyond this recess.
// https://www.falco.co.uk/case-studies/the-uks-largest-cycle-hub-opens-at-cambridge-station-incorporating-3000-spaces.html
function cycleEntrance(k: Kit, x: number, w: number, stair: boolean) {
  const lip = stair ? 0.82 : 0.08
  const depth = 1.08 + lip
  const steel = 'metal:#bfc3c2'
  const edge = 'metal:#48525a'
  const width = w - 0.36
  face(k, x, 1.6, -1.04, width, 3.2, 'matte:#263039')
  soffit(k, x, 0.027, -0.54, width, 1.08, stair ? 'flags:#b8b9b3' : 'pavement:#afb1af')
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.09), 1.6, -0.54, 0.18, 3.2, 1.08, edge)
    if (stair) {
      const post = x + s * (width / 2 - 0.18)
      k.box(post, 0.54, -0.23, 0.055, 1.03, 0.055, steel)
      k.box(post, 1.06, -0.59, 0.065, 0.065, 0.93, steel)
    }
  }
  k.box(x, 3.25, lip - depth / 2, w, 0.16, depth, frame)
  k.box(x, 3.138, -0.63, width * 0.62, 0.05, 0.095, '!#e6eee7')
  k.box(x, 3.62, lip - 0.09, w, 0.64, 0.18, 'metal:#efece5')
  face(k, x, 3.34, lip + 0.006, w, 0.057, 'metal:#a51e45')
  k.sign(x, 3.65, lip + 0.014, 2.22, 0.46, 'cycle point', 'transparent', '#ac2047', 0, { height: 0.87 })
}

// Use the mapped outer edge for the threshold and keep fittings inside it.
// Two depths of glazing behind the stone piers, with shallow café tables,
// stools and pendant shades at the west end of Station Square.
function ground(k: Kit, w: number, count: number, front: boolean, west: boolean) {
  const bay = w / count
  function edge(i: number) {
    if (front && (i === 5 || i === 6)) return 27.57 + (i - 5.5) * bay
    if (west && i > 4 && i < 8) {
      // Keep the mapped cycle route in the right-hand opening. Share
      // the remaining frontage between the two adjoining retail bays.
      const paired = (30.01 - 4 * bay) / 1.5
      return i === 7 ? 6 * bay + paired : 4 * bay + (i - 4) * paired
    }
    return i * bay
  }
  for (let i = 0; i < count; i++) {
    const step = edge(i + 1) - edge(i)
    const x = edge(i) + step / 2 - w / 2
    const portal = (front && i === 5) || (west && (i === 4 || i === 5))
    const lobby = front && i === 1
    const tavern = front && (i === 3 || i === 4)
    const shop = front || west
    const shade = step - 0.58
    const finish = shop ? stone : buff
    k.box(x - step / 2 + 0.145, base / 2 - 0.025, -0.44, 0.29, base + 0.05, 0.88, finish)
    k.box(x + step / 2 - 0.145, base / 2 - 0.025, -0.44, 0.29, base + 0.05, 0.88, finish)
    if (!shop) {
      face(k, x, base / 2, -0.014, shade, base, buff)
      if (i === 1 || i === count - 2) ribs(k, x, 1.54, 0.012, shade * 0.77, 3.08, 'grate:#6d726f', 21)
      continue
    }
    const z = -0.82
    face(k, x, 1.98, -1.08, shade, 3.96, 'glass:#384647')
    if (portal) {
      cycleEntrance(k, x, shade, front)
      continue
    }
    // Unit 1 faces the square immediately west of the pedestrian stair.
    // Keep the brick returns behind the glass and the pavement clear.
    // https://brickslips.co.uk/case-studies/station-tavern-cambridge-uk/
    if (tavern) {
      for (const s of [-1, 1]) {
        k.box(x + s * (shade / 2 - 0.2), 1.65, -0.97, 0.4, 3.3, 0.19, 'brick:#a75f46')
      }
    }
    if ((front && i < 3) || (west && i >= count - 2)) {
      for (const s of [-1, 1]) {
        const cx = x + s * shade * 0.26
        face(k, cx, 0.43, -1.02, 0.079, 0.86, frame)
        k.box(cx, 0.87, -0.974, 1.24, 0.074, 0.176, 'matte:#af7744')
        for (const t of [-1, 1]) {
          face(k, cx + t * 0.44, 0.28, -0.925, 0.063, 0.56, flashing)
          face(k, cx + t * 0.44, 0.57, -0.921, 0.38, 0.117, 'metal:#da6a39')
        }
        face(k, cx, 3, -0.964, 0.026, 1.12, frame)
        face(k, cx, 2.42, -0.959, 0.35, 0.2, '!#ffda93')
      }
    }
    k.box(x, 1.69, z, shade, 3.38, 0.022, 'plateGlass:#94aaaf')
    for (const q of [-1, 0, 1]) k.box(x + (q * shade) / 4, 1.69, z + 0.036, 0.072, 3.38, 0.075, frame)
    for (const y of [0.085, 2.73, 3.32]) k.box(x, y, z + 0.038, shade, 0.11, 0.081, frame)
    face(k, x, 3.755, z + 0.08, shade, 0.757, frame)
    if (lobby || (front && i === 3) || (west && i === 3)) courtDoors(k, x, z + 0.103, frame)
    if (lobby) k.sign(x, 3.699, z + 0.1, 1.32, 0.594, 'ibis', 'transparent', '#fff8ee', 0, { height: 0.95 })
    if (tavern) {
      const name = i === 3 ? 'STATION TAVERN' : 'No. 2 THE SQUARE'
      k.sign(x, 3.699, z + 0.1, i === 3 ? 3.6 : 2.72, 0.45, name, 'transparent', '#f8eedb', 0)
    }
  }
  k.box(0, base - 0.05, -0.39, w, 0.19, 0.95, stone)
}

const model: BuildingDetail = {
  id: 'w317744426',
  name: 'ibis Cambridge Central Station',
  aliases: ['CyclePoint', '2 Station Square'],
  // Look across the paved square, clear of the two lines of plane trees.
  view: [1349, 1023.2, 1365.1, 1007.4, 7.45],
  wall: buff,
  eaves: roof,
  roofRise: 0,
  roof: 'metal:#818683',
  shell(f) {
    // Cut only the upper shell. All entrances still meet the original
    // pavement boundary, with no inferred passage between the levels.
    const points = recessed(f, arcadeDepth)
    const [, a, b] = f.points
    const w = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u = (b[0] - a[0]) / w
    const v = (b[1] - a[1]) / w
    const at = (x: number, d: number): Vec2 => [
      (a[0] + b[0]) / 2 + u * x + v * d,
      (a[1] + b[1]) / 2 + v * x - u * d,
    ]
    const h = wellHalf(w)
    points.splice(2, 0, at(-h, arcadeDepth), at(-h, wellDepth), at(h, wellDepth), at(h, arcadeDepth))
    return { ...f, points }
  },
  facade() {
    return true
  },
  extra(k, f) {
    arcade(k, f, arcadeDepth, base, deck, (a, w, innerL, innerR) => {
      const front = near(a, 1355.1, 1002.9)
      const west = near(a, 1378.7, 950.9)
      const rail = near(a, 1387.7, 1017.7)
      const long = west || rail
      ground(k, w, long ? 10 : front ? 7 : 6, front, west)
      bays(k, w, long ? 18 : 11, front, west, rail)
      if (front || long) cap(k, -w / 2, w / 2, innerL, innerR)
      else {
        const h = wellHalf(w)
        cap(k, -w / 2, -h, innerL, -h)
        cap(k, h, w / 2, h, innerR)
        soffit(k, 0, deck, -(arcadeDepth + wellDepth) / 2, 2 * h, wellDepth - arcadeDepth, 'metal:#84898a')
      }
      if (front || rail) {
        const x = front ? w / 2 - 2.1 : 4 - w / 2
        k.box(x, 16.26, 0.105, 2.02, 2.07, 0.254, 'metal:#b73232')
        k.sign(x, 16.26, 0.24, 1.64, 1.12, 'ibis', 'transparent', '#fff9f4', 0, { height: 0.9 })
      }
      if (front) {
        // Local roof returns reach 20.7 and 20.2 m on the two small
        // housings. Keep the higher one within the 2013 plant envelope.
        for (const [x, z, wide, deep, top] of [
          [-6.8, -10.1, 3.2, 5.2, 20.5],
          [0.4, -10.6, 3.9, 3, 20.2],
        ]) {
          const y = (roof + top) / 2
          k.box(x, y, z, wide, top - roof, deep, 'metal:#787e7a')
          ribs(k, x, y, z + deep / 2 + 0.015, wide, top - roof, 'grate:#6a706f', 18)
        }
      }
    })
  },
}
export default model
