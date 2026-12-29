import type { Vec2 } from '../geo'
import { bicycle } from './furniture'
import type { Kit } from './kit'

// Include the short crosswalks to the Gate of Honour and the Old Schools.
export const passageWays = new Set<string>(['w3993019', 'w28344989', 'w135762324'])

// Sections through the surveyed passage, west to east. The edges follow the
// walls independently of the centreline, especially at the Senate House steps.
// https://www.greatercambridgeplanning.org/media/1543/historic-core-appraisal-2016-senate-house-passage.pdf
// https://www.geograph.org.uk/photo/3982434
// https://www.cai.cam.ac.uk/sites/default/files/hero-images/Senate%20House%20Passage.JPG
type Section = [x: number, centre: number, north: number, south: number]
const sections: Section[] = [
  [-81.32, -176.4, -179.6, -172.43],
  [-78.8, -176.5, -179.66, -172.62],
  [-51.72, -177.56, -180.5, -174.48],
  [-44.46, -177.85, -180.82, -174.99],
  [-39.02, -178.06, -181.11, -175.37],
  [-37.02, -178.14, -181.22, -174.56],
  [-36.06, -178.1814, -181.2822, -174.6291],
  [-35.63, -178.2, -181.31, -174.66],
  [-33.02, -178.2979, -181.4323, -174.8313],
  [-32.43, -178.32, -181.46, -174.87],
  [-30.51, -178.45, -181.57, -175.01],
  [-24.97, -178.81, -181.91, -175.42],
  [-23.33, -178.91, -182.01, -176.55],
  [-17.21, -179.26, -182.4, -176.97],
  [-9.37, -179.66, -182.97, -177.52],
  [-4.62, -179.91, -183.2, -177.84],
  [-2.88, -179.998, -183.273, -177.962],
  [5.82, -180.44, -183.64, -178.57],
  [9.71, -180.65, -183.65, -178.84],
  [16.39, -180.99, -183.67, -178.98],
]

type Point = [number, number, number]
// Riven brown-grey flags, with a darker strip close to the sheltered
// walls. Westbound 3 Oct 2022. https://www.geograph.org.uk/photo/7299922
const flags = 'wornFlags:#baaa8f'
const margin = 'wornFlags:#a39378'
const iron = 'metal:#26282b'

// Joints in the shared 1.74 m pavement scan, in metres. Pick a whole
// chipped stone at a time. Trim 2.5 mm of the mossy bedding on each edge
// where the worn flags are set closer together than in the scan.
const courses = [
  [0.12, 0.771, 1.22, 1.86],
  [0.151, 0.693, 1.264, 1.891],
  [0, 0.589, 1.09, 1.74],
]
function rivenFlag(k: Kit, a: Point, b: Point, c: Point, d: Point, seed: number, sheltered: boolean) {
  const row = seed % 3
  const column = Math.floor(seed / 3) % 3
  const inset = 0.0025
  const left = courses[row][column] + inset,
    right = courses[row][column + 1] - inset
  const top = -0.02 - 0.58 * row - inset,
    bottom = top - 0.58 + 2 * inset
  const p: Vec2 = [left, top],
    q: Vec2 = [left, bottom],
    r: Vec2 = [right, bottom],
    s: Vec2 = [right, top]
  // The pale top course and the darker stones below it in the scan
  // differ much more than the buff-grey flags in the two street views.
  const dark = (row === 1 && column > 0) || (row === 2 && column === 2)
  const buff = dark ? 'pavement:#bfb6aa' : row === 0 ? 'pavement:#a69b8c' : 'pavement:#b4ac9e'
  const tint = sheltered ? 'pavement:#a2998d' : buff
  // Turn alternate slabs end for end, keeping relief and colour together.
  k.tri(a, b, c, tint, seed % 2 ? [r, s, p] : [p, q, r])
  k.tri(a, c, d, tint, seed % 2 ? [r, p, q] : [p, r, s])
}

// Sandy Gerrard, 3 April 2023, https://www.geograph.org.uk/photo/7513077
// Five unequal runs span about twice the door width. The larger through
// flags change bond at the cobbles. Cuts are estimated from the north edge
// of each field, with a shorter patch against the eastern gate pier.
type Course = [east: number, ...cuts: number[]]
const approach: Course[] = [
  [-35.63, 0.37, 1.19],
  [-35.17, 0.44, 1.26],
  [-34.57, 0.65, 1.43],
  [-33.83, 0.68, 1.45],
  [-33.02, 0.95, 1.23],
]
const walk: Course[] = [
  [-36.06, 0.64, 1.56],
  [-35.63, 0.71, 1.24, 1.68],
  [-34.92, 0.62, 1.43],
  [-34.45, 0.69, 1.45],
  [-33.95, 0.53, 1.4],
  [-33.46, 1.03, 1.62],
  [-33.02, 0.66, 1.23, 1.71],
  [-32.43, 0.72, 1.61],
  [-31.74, 0.57, 1.35],
  [-31.13, 0.85, 1.52],
  [-30.51, 0.45, 1.26],
]

function gateFlags(k: Kit, a: Section, b: Section, field: 'approach' | 'walk') {
  const gate = field === 'approach'
  const layout = gate ? approach : walk
  const point = (x: number, cut?: number): Point => {
    const t = (x - a[0]) / (b[0] - a[0])
    const centre = a[1] + t * (b[1] - a[1])
    const north = gate ? a[2] + t * (b[2] - a[2]) : centre - 1.06
    return [x, 0.009, cut === undefined ? centre + (gate ? -1.06 : 1.06) : north + cut]
  }
  let west = a[0]
  for (const [i, [end, ...cuts]] of layout.entries()) {
    const east = Math.min(end, b[0])
    if (east <= west) continue
    let from = 0
    for (let j = 0; j <= cuts.length; j++) {
      const to = cuts[j]
      const seed = i * 7 + j * 5 + (gate ? 4 : 0)
      const sheltered = gate && j === 0
      rivenFlag(k, point(west, from), point(west, to), point(east, to), point(east, from), seed, sheltered)
      from = to
    }
    west = east
  }
}

function paving(k: Kit) {
  for (let i = 1; i < sections.length; i++) {
    const a = sections[i - 1],
      b = sections[i]
    const gate = a[0] >= -37.02 && b[0] <= -30.51
    const shoulders = a[0] >= -39.02 && b[0] <= -30.51
    // Keep the coursing continuous through changes of width. Lift the
    // outer cobbles slightly and dish the two rows of setts by each wall.
    function strip(
      left: (s: Section) => number,
      right: (s: Section) => number,
      finish: string,
      low = 0.009,
      high = low
    ) {
      // Run the dish out flush at each side of the gate apron.
      const height = (s: Section, y: number) =>
        (s[0] === -36.06 || s[0] === -33.02) && right(s) < s[1] ? 0.009 : y
      const p: Point[] = [
        [a[0], height(a, low), left(a)],
        [a[0], height(a, high), right(a)],
        [b[0], height(b, high), right(b)],
        [b[0], height(b, low), left(b)],
      ]
      const uv = p.map(([x, , z], j): Vec2 => {
        const s = j < 2 ? a : b
        const offset = z - s[1]
        if (finish === flags || finish === margin) return [offset * 0.82, x * 0.75]
        if (shoulders && offset < 0) {
          // Break the repeated rows of flints along the direction of travel.
          if (finish.startsWith('flint')) return [offset * 2.06 + x * 0.76, x * 2.15 - offset * 0.76]
          return [x, ((z - s[2] - 0.34) * 0.115) / 0.09]
        }
        if (finish.startsWith('flint')) return [offset * 1.35, x * 1.62]
        return [x * 1.28, (z - s[offset < 0 ? 2 : 3]) * 1.65]
      })
      k.tri(p[0], p[1], p[2], finish, [uv[0], uv[1], uv[2]])
      k.tri(p[0], p[2], p[3], finish, [uv[0], uv[2], uv[3]])
    }
    // Full-width flagging at the narrow east end.
    // The near corners of the cobbled margins are visible in both
    // eastward views. https://commons.wikimedia.org/?curid=71351213
    if (a[0] >= -2.88) {
      const north = (s: Section) => s[2] + 0.37
      const south = (s: Section) => s[3] - 0.46
      strip((s) => s[2], north, margin)
      strip(north, south, flags)
      strip(south, (s) => s[3], margin)
      continue
    }
    const edge = (side: number) => (s: Section) => s[1] + side * 1.06
    if (gate) gateFlags(k, a, b, 'walk')
    else strip(edge(-1), edge(1), flags)
    for (const side of [-1, 1]) {
      const wall = (d: number) => (s: Section) => s[side < 0 ? 2 : 3] - side * d
      // The Old Schools crossing opposite starts farther east and is wider.
      if (side > 0 && a[0] >= -35.63 && b[0] <= -30.51) {
        strip(edge(1), wall(0.46), flags)
        strip(wall(0.46), wall(0), margin)
        continue
      }
      if (side < 0 && a[0] >= -36.06 && b[0] <= -33.02) {
        gateFlags(k, a, b, 'approach')
        continue
      }
      // Extend the surface colour only. Past the old drainage run,
      // the apron stays flush and retains its original walking height.
      const [edgeY, drainY, wallY] = a[0] < -4.62 ? [0.001, -0.014, 0.026] : [0.009, 0.009, 0.009]
      const verge = shoulders && side < 0
      const drain = verge ? 'setts:#e2dace' : 'cobble:#d1bf9a'
      if (verge) {
        // Darker earth reaches a little way past the paired drain,
        // particularly below the eastern pier in Gerrard's photograph.
        const east = a[0] >= -33.02
        const damp = wall(east ? 0.73 : 0.61)
        strip(edge(side), damp, 'flint:#a48a6a', 0.009, 0.002)
        strip(damp, wall(0.52), east ? 'flint:#795f49' : 'flint:#907558', 0.002, edgeY)
      } else strip(edge(side), wall(0.52), 'flint:#97846a', 0.009, edgeY)
      strip(wall(0.52), wall(0.43), drain, edgeY, drainY)
      strip(wall(0.43), wall(0.34), drain, drainY, edgeY)
      strip(wall(0.34), wall(0), verge ? 'flint:#77695c' : 'flint:#816e56', edgeY, wallY)
    }
  }
}

// The two square lanterns on cast iron standards flanking the Old Schools.
// https://historicengland.org.uk/listing/the-list/list-entry/1331809
// https://s3.britishlistedbuildings.co.uk/lbimg/101/331/809/101331809-328955-800.jpg
function gasLamp(k: Kit) {
  k.cyl(0, 0.39, 0, 0.124, 0.149, 0.79, iron)
  k.cyl(0, 1.89, 0, 0.049, 0.078, 2.23, iron)
  for (const y of [0.065, 0.759, 0.823, 2.86, 2.91, 2.99]) {
    const r = y < 0.8 ? 0.149 : y < 1 ? 0.106 : 0.069
    k.cyl(0, y, 0, r, r, 0.043, iron)
  }
  k.cyl(0, 3.083, 0, 0.038, 0.067, 0.17, iron)
  k.cyl(0, 3.26, 0, 0.019, 0.031, 0.23, iron)
  for (let j = 0; j < 4; j++)
    k.at(0, 0, 0, (j * Math.PI) / 2, () => {
      k.rod(0, 3.15, 0, 0.157, 3.285, 0, 0.01, iron)
      k.rod(0.157, 3.285, 0, 0.111, 3.377, 0, 0.01, iron)
      k.rod(0.108, 3.359, 0.108, 0.225, 3.856, 0.225, 0.015, iron)
      k.ball(0.222, 3.878, 0.222, 0.019, 0.044, 0.019, iron)
    })
  k.box(0, 3.372, 0, 0.238, 0.044, 0.238, iron)
  k.cyl(0, 3.61, 0, 0.308, 0.141, 0.456, '!#efe5ce', 4, 0, Math.PI / 4)
  k.box(0, 3.845, 0, 0.465, 0.044, 0.465, iron)
  k.cyl(0, 3.916, 0, 0.099, 0.333, 0.108, iron, 4, 0, Math.PI / 4)
  k.cyl(0, 4.011, 0, 0.072, 0.108, 0.094, iron)
  k.cyl(0, 4.095, 0, 0.016, 0.104, 0.106, iron)
  k.ball(0, 4.161, 0, 0.037, 0.053, 0.037, iron)
}

const lamps: Vec2[] = [
  [-39.63, -176.41],
  [-25.18, -177.42],
]
const bollards = [-1, 1, 2.33].map((side): Vec2 => [-79.67, -176.47 + side * 1.17])

// Cycles parked parallel to the two walls, clear of the stone walk.
// https://media.voicemap.me/uploads/sound_bite_image/image/56437/original/Senate_house_passage-2_finale_1748528858.jpeg
const cycles: [x: number, z: number, angle: number, frame: string, basket?: boolean][] = [
  [-78.13, -173.31, -1.486, '#a64c3f'],
  [-75.8, -173.56, 1.81, '#424f61'],
  [-72.21, -173.75, 1.68, '#302e2a'],
  [-66.3, -179.52, 1.63, '#435962'],
  [-63.98, -179.61, -1.49, '#33413a'],
  [-59.64, -179.73, 1.58, '#7d4834', true],
  [-57.26, -174.69, -1.44, '#5c5652'],
  [-48.88, -175.32, 1.57, '#474b61'],
  [-42.77, -175.8, -1.59, '#954c3c'],
  [-14.95, -177.76, 1.71, '#264c63'],
]

// OSM n1106313196, the Warwick Vase on Senate House lawn.
export const warwickUrn = { pos: [-5.54, -147.42] as Vec2, r: 0.83, h: 2.25 }
export const passageFurniture: { pos: Vec2; r: number; h: number }[] = [
  warwickUrn,
  ...lamps.map((pos) => ({ pos, r: 0.149, h: 4.2 })),
  ...bollards.map((pos) => ({ pos, r: 0.097, h: 0.91 })),
]
// The bicycle's wheels lie along local Z. Rotate points along that axis
// using the same yaw as the model, including bikes facing west.
for (const [x, z, angle] of cycles)
  for (const d of [-0.68, -0.34, 0, 0.34, 0.68])
    passageFurniture.push({
      pos: [x + d * Math.sin(angle), z + d * Math.cos(angle)],
      r: 0.22,
      h: 1.11,
    })

export function senatePassage(k: Kit) {
  paving(k)
  for (const [x, z] of lamps) k.at(x, 0, z, 0.069, () => gasLamp(k))

  // Twin red bands on the chamfered oak posts at the Trinity Lane mouth.
  // https://www.colourmydays.com/travel/trinity-lane-and-senate-house-passage-cambridge/
  for (const [x, z] of bollards)
    k.at(x, 0, z, 0.039, () => {
      const oak = '#77624a'
      k.box(0, 0.418, 0, 0.162, 0.843, 0.162, oak)
      k.cyl(0, 0.872, 0, 0.008, 0.114, 0.07, oak, 4, 0, Math.PI / 4)
      for (const y of [0.628, 0.699]) k.box(0, y, 0, 0.165, 0.031, 0.165, '#bb3c37')
    })

  for (const [x, z, angle, frame, basket = false] of cycles)
    k.at(x, 0.012, z, angle, () => bicycle(k, frame, basket))
}
