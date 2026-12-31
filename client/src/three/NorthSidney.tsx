import { useLayoutEffect, useMemo } from 'react'
import { useProjectionCleanup } from './usePhoto'
import * as T from 'three'
import type { Vec2 } from '../geo'
import type { ShopOpening } from './blocks/shopBacking'
import type { Kit } from './kit'
import { Model } from './Model'
import { usePrepareShader } from './Optics'
import { terrainHeight } from '@camwalk/shared'
import { frontageLevels, Panels } from './MarketPhoto'
import { nightGlow } from './materials'
import { sidneyPhotos } from './sidneyPhotos'
import { length, yawOf } from './streetPlan'
import { bicycle } from './furniture'
import {
  waterstonesFront,
  waterstonesThreshold,
  waterstonesOpenings,
  waterstonesWall as books,
} from './WaterstonesFront'
import { finisterreDoor, finisterreWindows } from './blocks/finisterre'
import { rymanFront } from './rymanFront'
import { lakelandStore, teaStore } from './sidneyKitchen'
import { sidneyBank } from './blocks/sidneyBank'
import { woollenMill } from './woollenMill'
import { greenStreetReturn } from './greenStreetReturn'
import { marketCafe, sidneyCafe, sidneyCafeBlade, sidneyCafeMenu } from './sidneyCafe'
import { cavani, foppRecords, no33, socktopus, socktopusPaint, trespass } from './blueBoarShops'
import { greenStreetStart, grocerCorner, grocerEnd, grocerRow } from './sidneyGrocerPlan'

// OSM outlines in street-facing order. Split walls at the actual changes
// of plane, including the two chamfers at the ends of Market Passage.
type Wall = [Vec2, Vec2]
function span([a, b]: Wall, start: number, end: number): Wall {
  const at = (f: number): Vec2 => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]
  return [at(start), at(end)]
}
const house: Wall = [[208.73, -276.42], books[0]]
const entrance: Wall = [[209.92, -278.92], house[0]]
const sussex: Wall = [[219.04, -283.79], entrance[0]]
const passage: Wall = [
  [178.13, -272.75],
  [196.13, -280.21],
]
const coffee: Wall = [passage[1], [197.59, -281.39]]
const turn: Wall = [coffee[1], [197.99, -282.47]]
const block: Wall = [turn[1], [193.71, -295.89]]
const cafe = span(block, 0, 0.39),
  ryman = span(block, 0.39, 1)
// Split the chamfered doorway, pilaster and two windowed shopfronts.
// Angles of the street-facing and end walls differ by almost a right angle.
const sideWindow = span(passage, 0.72, 1)
const displayWindows = [span(passage, 0, 0.245), span(passage, 0.245, 0.48), span(passage, 0.48, 0.72)]
const upperBays: [Wall, number][] = [
  [coffee, 1],
  [cafe, 2],
  [ryman, 3],
]
const floors = [3.78, 7.11, 10.3]
// The source around each sash is either 120 or 184px wide. Keep the
// openings in the projection and timber meshes registered to the same crop.
const sashHalf = (wall: Wall) => 42 / (wall === coffee ? 120 : 184)
// Work in real distances from the left jamb, positive out towards the pavement.
function level([a, b]: Wall, along: number, out: number): Vec2 {
  const angle = yawOf(a, b)
  return [
    a[0] + along * Math.cos(angle) + out * Math.sin(angle),
    a[1] - along * Math.sin(angle) + out * Math.cos(angle),
  ]
}
const blade = { x: 1.83, base: 2.63, top: 3.56, near: 0.28, far: 1.07 }
const menu = { x: 0.48, z: 0.39, width: 0.564 }
const lakeland: Wall = [block[1], [185.69, -304.73]]
const tea: Wall = [lakeland[1], [180.83, -313.46]]
const bank: Wall = [tea[1], [176.77, -320.73]]
const mill: Wall = [bank[1], [172.57, -328.27]]
const green: Wall = [
  [171.65, -328.45],
  [159.34, -320.77],
]
const corner: Wall = [grocerCorner, grocerRow[0]]
const greenReturn: Wall = [greenStreetStart, corner[0]]
const travel = span(grocerRow, 0.81, 1)
const shoe: Wall = [grocerEnd, travel[0]]
const northern: Wall = [grocerRow[1], [137.67, -388.07]]
const fopp = span(northern, 0, 0.34),
  hobbs = span(northern, 0.34, 0.67),
  barclays = span(northern, 0.67, 1)

const millDivision: Vec2 = [174.6, -324.63],
  millRear: Vec2 = [161.82, -316.84]
export const northSidneyOpenings: Record<string, ShopOpening[]> = {
  w135595983: waterstonesOpenings,
  w13864475: [
    // The grocer already cuts the first 69.6% of this wall in Architecture.
    { from: grocerEnd, to: grocerRow[1], span: [0.012, 0.985], head: 3.12, districtOnly: true },
    { from: grocerRow[1], to: [137.67, -388.07], span: [0.019, 0.97], head: 3.12, districtOnly: true },
  ],
  w135595261: [
    { from: house[0], to: house[1], head: 3.48, districtOnly: true },
    { from: entrance[0], to: entrance[1], head: 2.46, span: [0.227, 0.773], districtOnly: true },
    { from: sussex[0], to: sussex[1], head: 3.48, districtOnly: true },
    // The leather shop beside the stair occupies two almost collinear edges.
    { from: [224.5, -290.41], to: [223.95, -289.73], head: 2.74, span: [0.19, 1], districtOnly: true },
    { from: [223.95, -289.73], to: sussex[0], head: 2.74, span: [0, 0.98], districtOnly: true },
  ],
  w1288648590: [
    // Four windows on Market Passage, the diagonal door and the street window.
    { from: passage[0], to: passage[1], span: [0.016, 0.228], head: 2.34, districtOnly: true },
    { from: passage[0], to: passage[1], span: [0.26, 0.464], head: 2.34, districtOnly: true },
    { from: passage[0], to: passage[1], span: [0.496, 0.703], head: 2.34, districtOnly: true },
    { from: passage[0], to: passage[1], span: [0.738, 0.943], head: 2.34, districtOnly: true },
    { from: coffee[0], to: coffee[1], span: [0.11, 0.89], head: 2.34, districtOnly: true },
    { from: block[0], to: block[1], span: [0.025, 0.31], head: 2.34, districtOnly: true },
    { from: block[0], to: block[1], span: [0.394, 0.996], head: 2.62, districtOnly: true },
  ],
  w1288648567: [{ from: lakeland[0], to: lakeland[1], span: [0.046, 0.669], head: 2.86, districtOnly: true }],
  w1288648584: [{ from: tea[0], to: tea[1], span: [0.525, 0.975], head: 3.03, districtOnly: true }],
  w1288648566: [{ from: bank[0], to: bank[1], span: [0.262, 0.959], head: 2.95, districtOnly: true }],
  // The wool shop spans Nos. 47–48, including both skins of their party wall.
  w1288648579: [
    { from: mill[0], to: millDivision, span: [0.355, 1], head: 3.04, districtOnly: true },
    { from: millDivision, to: millRear, head: 3.04, districtOnly: true },
  ],
  w1288648576: [
    { from: millRear, to: millDivision, head: 3.04, districtOnly: true },
    { from: millDivision, to: mill[1], head: 3.04, districtOnly: true },
    { from: mill[1], to: green[0], head: 3.04, districtOnly: true },
    { from: green[0], to: green[1], span: [0, 0.995], head: 3.04, districtOnly: true },
  ],
  // Montagu House. Keep the pier between Bubble Pop and ECCO,
  // then follow ECCO around the chamfer into Sussex Street.
  w147456518: [
    { from: [191.03, -316.6], to: [207.34, -282.95], span: [0.021, 0.194], head: 3, districtOnly: true },
    { from: [191.03, -316.6], to: [207.34, -282.95], span: [0.218, 0.355], head: 3.36, districtOnly: true },
    { from: [191.03, -316.6], to: [207.34, -282.95], span: [0.377, 0.496], head: 3.42, districtOnly: true },
    { from: [191.03, -316.6], to: [207.34, -282.95], span: [0.568, 0.794], head: 3.14, districtOnly: true },
    { from: [191.03, -316.6], to: [207.34, -282.95], span: [0.811, 0.991], head: 3.06, districtOnly: true },
    { from: [207.34, -282.95], to: [212.37, -285.62], span: [0.23, 0.77], head: 2.5, districtOnly: true },
    { from: [212.37, -285.62], to: [218.39, -293.81], span: [0.035, 0.965], head: 3.06, districtOnly: true },
  ],
}

const base = frontageLevels({
  w135595983: [books],
  w135595261: [house, entrance, sussex],
  w1288648590: [passage, coffee, turn, cafe, ryman, sideWindow, ...displayWindows],
  w1288648567: [lakeland],
  w1288648584: [tea],
  w1288648566: [bank],
  w1288648579: [mill],
  w1288648576: [green],
  w166139209: [corner, greenReturn],
  w13864475: [shoe, travel, fopp, hobbs, barclays],
})
const menuLevel = () => terrainHeight(...level(cafe, menu.x, menu.z))

export const northSidneyHeight: Record<string, number> = {
  w135595983: 14.7,
  w135595261: 15.65,
  w1288648590: 10.3,
  w1288648567: 13.9,
  w1288648584: 13.6,
  w1288648566: 10.83,
  w1288648579: 10.35,
  w1288648576: 10.35,
  w166139209: 11.65,
  w13864475: 12.3,
}
export function northSidneyFront(id: string, x: number, z: number, yaw: number) {
  const east = Math.sin(yaw),
    south = Math.cos(yaw)
  switch (id) {
    case 'w135595983':
      return east < -0.85 && x < 218
    case 'w135595261':
      return x < 215 && (east < -0.75 || south < -0.8)
    case 'w1288648590':
      return east > 0.56 || south > 0.8
    case 'w1288648576':
      return east > 0.77 || south < -0.8
    case 'w1288648579':
    case 'w1288648566':
    case 'w1288648584':
    case 'w1288648567':
      return east > 0.7 && x > 172
    case 'w166139209':
      return (east > 0.78 && x > 164) || (south > 0.75 && x > 157)
    case 'w13864475':
      return east > 0.81 && x > 141 && z < -339
    case 'r2214089':
      return east > 0.77 && x > 116 && z < -393
    default:
      return false
  }
}

type Plate = { file: string; wall: Wall; height: number; gain: number; paint: (p: Panels) => void }
// Photo coordinates are measured in a 960px wide reference frame.
// Rectify shop windows separately from the wall where they project or
// recede. Split around occluding passers-by and repeat clear glazing.
export const northSidneyPlates: Plate[] = [
  {
    file: 'sidney-house',
    wall: house,
    height: 1440,
    gain: 1.08,
    paint(p) {
      // Continue the sash rhythm of the open bay beyond the camera frame.
      p.patch(house, 0, 0.404, 4.56, 15.65, [631, 158, 811, 218, 861, 810, 664, 789])
      for (const u of [0.404, 0.702])
        p.patch(house, u, u + 0.298, 4.56, 15.65, [681, 182, 811, 218, 861, 810, 719, 795])
      p.patch(sussex, 0, 1, 4.56, 15.65, [209, 544, 403, 229, 387, 805, 168, 889])
      p.patch(entrance, 0, 1, 4.55, 15.65, [403, 229, 631, 158, 664, 789, 387, 805])
      // Retain the carved Sidney House inscription above the shop.
      p.patch(entrance, 0, 1, 3.61, 4.55, [387, 805, 664, 789, 669, 861, 381, 878])
    },
  },
  {
    file: 'market-brick',
    wall: passage,
    height: 720,
    gain: 0.89,
    paint(p) {
      // Keep the blind openings in the lane. The street-facing sashes are
      // rectified individually to avoid projecting an old letting board across
      // the stationer's entire first floor.
      for (let i = 0; i < 2; i++) {
        const base = floors[i],
          top = floors[i + 1]
        p.patch(passage, 0.525, 1, base, top, [142, 234, 469, 62, 463, 282, 139, 348])
        p.patch(passage, 0, 0.525, base, top, [140, 117, 301, 3, 304, 147, 136, 230])
        p.patch(turn, 0, 1, base, top, [611, 53, 660, 60, 661, 263, 612, 259])
        for (const [wall, count] of upperBays) {
          for (let col = 0; col < count; col++) {
            const bay = span(wall, col / count, (col + 1) / count)
            p.patch(
              bay,
              0,
              1,
              base,
              top,
              wall === coffee ? [504, 49, 624, 49, 624, 283, 504, 283] : [472, 49, 656, 49, 656, 283, 472, 283]
            )
          }
        }
      }
    },
  },
  {
    file: 'market-passage',
    wall: passage,
    height: 640,
    gain: 2.15,
    paint(p) {
      // The café below now uses modelled glass, lettering and displays.
      // Fit separately photographed glass within the frames. Vary roller
      // blind heights and leave a single reflection of the ceiling lights.
      for (const [wall, count] of upperBays) {
        const half = sashHalf(wall)
        for (let i = 0; i < 2; i++) {
          const y = floors[i],
            h = floors[i + 1] - y
          for (let col = 0; col < count; col++) {
            const bay = span(wall, col / count, (col + 1) / count)
            const drop = [0, 21, 8, 39, 12, 31][(i * 3 + col + count) % 6]
            const seat = y + h * 0.11,
              rail = y + h * 0.459
            p.patch(
              bay,
              0.5 - half,
              0.5 + half,
              rail,
              y + h * 0.778,
              [368, drop, 445, drop + 6, 445, 81, 367, 70],
              0.061
            )
            p.patch(
              bay,
              0.5 - half,
              0.5 + half,
              seat,
              rail,
              wall === coffee && i === 0
                ? [368, 73, 445, 85, 441, 163, 365, 152]
                : [367, 76, 445, 86, 443, 132, 366, 123],
              0.061
            )
          }
        }
      }
      // Pub and theatre direction board around the corner above the fascia.
      p.patch(sideWindow, 0.616, 0.753, 4.01, 6.78, [214, 0, 256, 0, 256, 164, 211, 166], 0.121)
    },
  },
  {
    file: 'lakeland',
    wall: lakeland,
    height: 1280,
    gain: 0.8,
    paint(p) {
      p.patch(lakeland, 0, 1, 4.18, 13.9, [155, 222, 580, -46, 610, 640, 96, 708])
      // The old hanging sign is now rendered as a separate solid.
      p.patch(lakeland, 0, 0.14, 4.31, 6.59, [260, 539, 293, 528, 283, 676, 251, 682], 0.059)
      p.patch(lakeland, 0, 1, 2.86, 4.18, [96, 708, 610, 640, 606, 806, 75, 833])
    },
  },
  {
    file: 'lakeland-glass',
    wall: lakeland,
    height: 639,
    gain: 1.6,
    paint(p) {
      p.patch(lakeland, 0.7, 1, 0, 2.86, [831, 269, 903, 262, 890, 460, 827, 460], 0.071)
      // Suspended two-sided sign, projected perpendicular to the glazing.
      const [a, b] = lakeland,
        angle = yawOf(a, b),
        along = length(a, b) * 0.116
      const point = (z: number): Vec2 => [
        a[0] + Math.cos(angle) * along + Math.sin(angle) * z,
        a[1] - Math.sin(angle) * along + Math.cos(angle) * z,
      ]
      const front: Wall = [point(0.225), point(1.135)]
      for (const wall of [front, [front[1], front[0]] as Wall])
        p.patch(wall, 0, 1, 4.612, 5.91, [666, 87, 718, 85, 718, 153, 667, 154])
    },
  },
  {
    file: 'posters',
    wall: tea,
    height: 720,
    gain: 1.13,
    paint(p) {
      p.patch(tea, 0, 0.5, 0, 3.14, [277, 308, 531, 295, 526, 445, 271, 426], 0.06)
      p.patch(tea, 0.003, 0.143, 0.07, 2.846, [286, 325, 322, 320, 323, 399, 283, 401], 0.066)
      p.patch(tea, 0.151, 0.311, 0.07, 2.846, [323, 320, 375, 315, 370, 359, 325, 365], 0.066)
      p.patch(tea, 0.32, 0.49, 0.07, 2.846, [424, 305, 541, 298, 532, 453, 422, 443], 0.066)
    },
  },
  {
    file: 'admiral',
    wall: tea,
    height: 1280,
    gain: 1,
    paint(p) {
      p.patch(tea, 0, 0.5, 0, 4.32, [27, 645, 300, 609, 289, 954, 6, 918])
      p.patch(tea, 0, 1, 4.32, 10.93, [65, 283, 660, -9, 660, 561, 34, 642])
      for (let i = 0; i < 2; i++)
        p.patch(tea, i * 0.5, 0.5 + i * 0.5, 10.93, 13.6, [75, 149, 296, 16, 294, 178, 61, 281])
    },
  },
  {
    file: 'tea',
    wall: tea,
    height: 720,
    gain: 1,
    paint(p) {
      p.patch(tea, 0.5, 1, 3, 4.32, [1, 138, 397, 169, 397, 256, 1, 242])
    },
  },
  {
    file: 'bank',
    wall: bank,
    height: 1280,
    gain: 1.08,
    paint(p) {
      p.patch(bank, 0, 1, 4, 10.83, [126, 161, 806, 183, 893, 760, 44, 759])
      p.patch(bank, 0, 1, 2.95, 4, [44, 759, 893, 760, 889, 880, 16, 883])
      p.patch(bank, 0, 0.262, 0, 2.95, [32, 884, 262, 884, 229, 1221, 0, 1229])
    },
  },
  {
    file: 'grocer-corner',
    wall: corner,
    height: 720,
    gain: 1.03,
    paint(p) {
      p.patch(corner, 0, 1, 4, 11.65, [202, 1, 426, 1, 425, 255, 202, 217])
      p.level = base(shoe)
      p.patch(shoe, 0, 1, 4, 12.3, [434, 4, 529, 54, 533, 276, 436, 263])
    },
  },
  {
    file: 'blue-boar',
    wall: travel,
    height: 720,
    gain: 1.05,
    paint(p) {
      p.patch(travel, 0, 1, 4, 11.45, [4, -119, 487, 61, 495, 412, 1, 336])
      p.patch(travel, 0, 1, 11.45, 12.3, [4, 303, 488, 385, 491, 422, 3, 367])
      p.patch(fopp, 0, 1, 4, 12.3, [495, 70, 737, 205, 744, 452, 509, 431])
      p.patch(hobbs, 0, 1, 4, 12.3, [740, 209, 867, 285, 882, 469, 751, 456])
      p.patch(barclays, 0, 1, 4, 12.3, [740, 209, 867, 285, 882, 469, 751, 456])
    },
  },
  {
    file: 'fopp',
    wall: fopp,
    height: 720,
    gain: 1.04,
    paint(p) {
      // Retain the red badge, lettering and granite above the window.
      p.patch(fopp, 0, 1, 3.01, 4, [32, 181, 474, 269, 472, 325, 29, 281], 0.133)
    },
  },
  {
    file: 'hobbs',
    wall: hobbs,
    height: 720,
    gain: 1.16,
    paint(p) {
      // Keep the brown stone header over the separate timber door.
      p.patch(barclays, 0.008, 0.119, 3.502, 3.896, [611, 312, 632, 316, 632, 329, 611, 326], 0.189)
    },
  },
  {
    file: 'trespass',
    wall: hobbs,
    height: 640,
    gain: 1.11,
    paint(p) {
      p.patch(hobbs, 0, 1, 3.01, 4, [474, 228, 647, 268, 647, 292, 474, 283], 0.133)
    },
  },
]
export function northSidneyGeometry(plate: Plate) {
  const p = new Panels(960, plate.height, true)
  p.level = base(plate.wall)
  plate.paint(p)
  return p.geometry()
}
function Elevation({ plate }: { plate: Plate }) {
  const ref = usePrepareShader()
  const geometry = useMemo(() => northSidneyGeometry(plate), [plate])
  const material = useMemo(() => {
    const texture = sidneyPhotos.get('/sidney-north/' + plate.file + '.jpg')
    const mat = new T.MeshStandardMaterial({
      map: texture,
      roughness: 0.81,
      color: new T.Color().setScalar(plate.gain),
    })
    // Preserve diffuse stone but let shop glazing pick up the environment.
    mat.onBeforeCompile = (s) => {
      s.uniforms.nightGlow = nightGlow
      s.vertexShader =
        'attribute float localY; varying float elevation;\n' +
        s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nelevation=localY;')
      s.fragmentShader =
        'varying float elevation; uniform float nightGlow;\n' +
        s.fragmentShader
          .replace(
            '#include <roughnessmap_fragment>',
            `#include <roughnessmap_fragment>
 float glass=(1.-smoothstep(.05,.24,sampledDiffuseColor.g))*smoothstep(.15,.68,elevation)*(1.-smoothstep(3.05,3.9,elevation));
 roughnessFactor=mix(roughnessFactor,.24,glass);`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
 totalEmissiveRadiance+=glass*(.23*diffuseColor.rgb+nightGlow*(diffuseColor.rgb+.038)*vec3(1.,.61,.32));`
          )
    }
    return mat
  }, [plate])
  useProjectionCleanup(geometry, material)
  return <mesh ref={ref} geometry={geometry} material={material} receiveShadow />
}
export function NorthSidney() {
  useLayoutEffect(sidneyPhotos.mount, [])
  return (
    <>
      <Model paint={details} />
      <group>
        {northSidneyPlates.map((plate) => (
          <Elevation plate={plate} key={plate.file} />
        ))}
      </group>
    </>
  )
}

const iron = 'metal:#312f2c',
  limestone = 'stone:#d8c7a9',
  ivory = 'stone:#eee4d2',
  walnut = '#412e29'
function details(k: Kit) {
  function at(edge: Wall, paint: (w: number) => void, y = base(edge)) {
    const [a, b] = edge
    k.at(a[0], y, a[1], yawOf(a, b), () => paint(length(a, b)))
  }
  function cap(w: number, y: number, color: string, depth = 0.22) {
    k.box(0.5 * w, y, 0.08, w + 0.025, 0.105, depth, color)
  }
  function sign(x: number, y: number, name: string, bg: string, fg: string, width = 0.83) {
    k.box(x, y, 0.67, 0.094, 0.55, width, bg)
    k.rod(x, y + 0.41, 0.07, x, y + 0.41, 1.19, 0.027, iron)
    for (const z of [0.4, 0.94]) k.rod(x, y + 0.41, z, x, y + 0.23, z, 0.014, iron)
    for (const side of [-1, 1])
      k.sign(x + 0.049 * side, y, 0.67, width, 0.548, name, bg, fg, (side * Math.PI) / 2)
  }
  function sill(x: number, y: number, w: number, col = ivory) {
    k.box(x, y, 0.122, w, 0.082, 0.205, col)
  }
  function balcony(x: number, y: number, w: number) {
    k.box(x, y, 0.238, w, 0.084, 0.45, iron)
    for (let i = 0; i <= 12; i++) {
      const u = x + w * (i / 12 - 0.5)
      k.rod(u, y, 0.45, u, y + 0.76, 0.45, 0.014, iron, 6)
    }
    for (const s of [-1, 1]) {
      const u = x + s * w * 0.5
      k.rod(u, y + 0.76, 0.45, u, y + 0.76, 0.09, 0.024, iron)
    }
    for (const h of [0.18, 0.76]) k.rod(x - w * 0.51, y + h, 0.45, x + w * 0.51, y + h, 0.45, 0.023, iron)
  }
  function pipes(w: number, h: number, low = 0) {
    k.cyl(0.066, (h + low) / 2, 0.16, 0.047, 0.047, h - low, iron, 9)
    for (let i = low + 0.43; i < h; i += 2.7) k.cyl(0.066, i, 0.16, 0.066, 0.066, 0.09, iron, 10)
    cap(w, h, iron, 0.29)
  }
  function posts(w: number, positions: number[], height: number, color: string, size = 0.123) {
    for (const u of positions) {
      k.box(w * u, height * 0.5, 0.108, size, height, 0.163, color)
      k.box(w * u, height * 0.068, 0.12, size * 1.35, height * 0.136, 0.211, color)
      k.box(w * u, height - 0.137, 0.12, size * 1.29, 0.19, 0.202, color)
    }
  }
  function bikes(wall: Wall, w: number, count: number) {
    const paint = ['#593933', '#283134', '#586752', '#a78f7a', '#224c6f']
    for (let i = 0; i < count; i++) {
      const x = (w * (i + 0.5)) / count
      const y = terrainHeight(...level(wall, x, 2.27)) - base(wall)
      for (const z of [1.78, 2.83]) k.rod(x, y + 0.05, z, x, y + 0.849, z, 0.032, iron)
      k.rod(x, y + 0.849, 1.78, x, y + 0.849, 2.83, 0.032, iron)
      if (i % 4 !== 1)
        k.at(x + 0.193, y + 0.09, 2.27, (i % 2) * Math.PI + 0.14, () => bicycle(k, paint[i % 5], i % 3 === 0))
    }
  }
  at(books, (w) => {
    pipes(w, 14.7)
    posts(w, [0.02, 0.222], 4, limestone, 0.32)
    waterstonesFront(k, w)
    // The pair of long fittings either side of the blade in Geograph
    // 5737489 are joined across the top of its single central bracket.
    const x = w * 0.834
    sign(x, 4.87, 'W', '#28272a', '#f9eee3')
    k.box(x, 5.269, 0.07, 0.104, 0.281, 0.08, iron)
    for (const z of [0.364, 1]) k.rod(x - 0.361, 5.28, z, x + 0.361, 5.28, z, 0.019, iron)
    for (const side of [-1, 1]) {
      const u = x + side * 0.355
      k.box(u, 5.257, 0.683, 0.076, 0.081, 0.822, iron)
      k.box(u, 5.215, 0.683, 0.054, 0.012, 0.761, '#c6bca1')
    }
  })
  at(books, (w) => waterstonesThreshold(k, w), 0)
  at(entrance, (w) => {
    finisterreDoor(k, w)
    cap(w, 4.6, limestone, 0.39)
    posts(w, [0.1, 0.89], 4.53, limestone, 0.23)
    balcony(w * 0.5, 4.68, 1.72)
    balcony(w * 0.5, 8.47, 1.37)
  })
  for (const wall of [house, entrance, sussex])
    at(wall, (w) => {
      cap(w, 15.54, iron, 0.6)
      cap(w, 15.31, iron, 0.32)
      for (let x = 0.2; x < w; x += 0.32) k.box(x, 15.24, 0.223, 0.138, 0.226, 0.242, iron)
      cap(w, 11.99, 'stone:#946452')
      if (wall === entrance) return
      finisterreWindows(k, w, wall === house)
      cap(w, 4.58, walnut, 0.33)
      posts(w, [0.005, 0.333, 0.667, 0.995], 3.59, walnut)
      for (let j = 0; j < 3; j++) {
        const x = (w * (j + 0.5)) / 3
        for (const y of [4.66, 8.3, 12.06]) sill(x, y, 1.63, limestone)
      }
    })
  at(house, (w) => sign(w * 0.22, 4, 'FINISTERRE', '#26393f', '#fffaf1'))
  for (const wall of [cafe, passage, turn, coffee, ryman])
    at(wall, (w) => {
      cap(w, 3.786, iron, 0.304)
      cap(w, 10.28, limestone, 0.4)
      cap(w, 7.136, limestone, 0.22)
      if (wall === ryman) rymanFront(k, w)
    })
  // Frame the photographed sashes with projecting timber, sills and
  // brick returns. The blind bays along Market Passage stay uninterrupted.
  const greenPaint = '#313c32',
    timber = '#e3ded1',
    castIron = 'metal:#282928'
  for (const [wall, count] of upperBays)
    at(wall, (w) => {
      for (let i = 0; i < 2; i++) {
        const y = floors[i],
          h = floors[i + 1] - y
        for (let col = 0; col < count; col++) {
          const x = ((col + 0.5) * w) / count
          const half = (w / count) * sashHalf(wall)
          const bottom = y + 0.11 * h,
            top = y + 0.778 * h
          for (const side of [-1, 1]) {
            k.box(x + side * half, (bottom + top) / 2, 0.09, 0.058, top - bottom, 0.112, timber)
            k.box(
              x + side * (half + 0.058),
              (bottom + top) / 2,
              0.084,
              0.043,
              top - bottom,
              0.094,
              'stone:#c4ac87'
            )
          }
          for (const ym of [bottom, y + 0.459 * h, top]) k.box(x, ym, 0.091, 2 * half, 0.056, 0.079, timber)
          k.box(x, (top + bottom) / 2, 0.086, 0.026, top - bottom, 0.033, timber)
          k.box(x, bottom - 0.044, 0.127, half * 2 + 0.224, 0.082, 0.244, castIron)
        }
      }
    })
  for (const wall of [cafe, passage, turn, coffee])
    at(wall, (w) => {
      // Ground floor is set in dark green joinery, topped with a continuous fascia.
      k.box(w * 0.5, 3.424, 0.106, w + 0.08, 0.709, 0.252, greenPaint)
      for (const y of [3.767, 3.088]) k.box(w / 2, y, 0.19, w + 0.084, 0.052, 0.137, castIron)
      k.box(w * 0.5, 2.718, 0.111, w + 0.035, 0.735, 0.208, greenPaint)
      if (wall === turn) k.box(w * 0.5, 1.219, 0.084, w, 2.361, 0.171, greenPaint)
      for (const x of [0, w]) {
        k.box(x, 7.05, 0.055, 0.047, 6.43, 0.062, 'stone:#c6ad8b')
        k.box(x, 1.211, 0.139, 0.137, 2.411, 0.244, greenPaint)
        k.box(x, 1.183, 0.266, 0.055, 2.346, 0.019, '#495245')
        k.box(x, 0.176, 0.164, 0.168, 0.283, 0.261, greenPaint)
      }
    })
  at(passage, (w) => marketCafe(k, w))
  at(coffee, (w) => sidneyCafe(k, w, 'entry'))
  at(turn, (w) => sidneyCafe(k, w, 'turn'))
  at(cafe, (w) => sidneyCafe(k, w, 'street'))
  at(sideWindow, (w) => sidneyCafe(k, w, 'lane'))
  displayWindows.forEach((wall, i) => at(wall, (w) => sidneyCafe(k, w, i)))
  at(cafe, () => {
    const { x, base, top, near, far } = blade
    k.box(x, (base + top) / 2, (near + far) / 2, 0.098, top - base, far - near, greenPaint)
    sidneyCafeBlade(k, x, (base + top) / 2, (near + far) / 2)
    k.box(x, top + 0.075, 0.691, 0.062, 0.042, 1.025, castIron)
    for (const z of [near + 0.18, far - 0.18]) k.rod(x, top - 0.02, z, x, top + 0.087, z, 0.012, castIron)
  })
  at(
    cafe,
    () => {
      k.box(menu.x, 0.548, menu.z, menu.width, 0.76, 0.062, castIron)
      sidneyCafeMenu(k, menu.x, menu.z)
      k.cyl(menu.x, 0.918, menu.z, menu.width * 0.5, menu.width * 0.5, 0.062, castIron, 24, Math.PI / 2)
      for (const side of [-1, 1]) {
        const u = menu.x + side * (menu.width / 2 + 0.008)
        for (const z of [-0.15, 0.15]) k.rod(u, 0.082, menu.z + z, u, 0.95, menu.z, 0.015, castIron)
      }
      k.box(0.015, 0.314, 0.343, 0.307, 0.435, 0.362, '#b28f68')
      for (const x of [-0.104, 0.132]) k.box(x, 0.08, 0.341, 0.044, 0.079, 0.312, castIron)
      k.box(0.015, 0.529, 0.343, 0.339, 0.036, 0.392, '#ceb189')
      k.box(0.015, 0.55, 0.343, 0.286, 0.014, 0.327, '#392d23')
      for (let j = 0; j < 16; j++) {
        const x = 0.015 + Math.cos(j * 3.75) * 0.116,
          z = 0.343 + Math.sin(j * 2.97) * 0.137
        k.ball(x, 0.562, z, 0.049, 0.033, 0.041, '#526633')
        k.ball(x, 0.597 + Math.cos(j) * 0.028, z, 0.025, 0.019, 0.025, ['#de4f55', '#f5ddd5', '#e0b14e'][j % 3])
      }
    },
    menuLevel()
  )
  at(lakeland, (w) => {
    pipes(w, 13.9)
    cap(w, 4.18, iron, 0.31)
    cap(w, 4, limestone, 0.26)
    const frame = 'metal:#554d45'
    lakelandStore(k, w)
    k.box(0.861 * w, 1.411, 0.086, 0.183 * w, 2.71, 0.026, 'shopWindow:#cfc9ba')
    posts(w, [0.046, 0.669, 0.97], 2.86, frame, 0.22)
    k.box(w * 0.5, 2.859, 0.11, w, 0.119, 0.23, frame)
    for (const u of [0.085, 0.27, 0.61]) {
      k.box(w * u, 1.42, 0.121, 0.063, 2.69, 0.076, 'metal:#ba882e')
      k.box(w * u, 2.69, 0.149, 0.103, 0.094, 0.063, '!#ffda92')
    }
    for (const u of [0.825, 0.892]) k.rod(w * u, 0.875, 0.213, w * u, 1.541, 0.213, 0.018, frame)
    for (const u of [0.198, 0.498, 0.819]) for (const y of [4.39, 7.97, 11.26]) sill(w * u, y, 1.52)
    k.box(w * 0.116, 5.262, 0.68, 0.101, 1.298, 0.909, '#47443e')
    k.rod(w * 0.116, 5.993, 0.028, w * 0.116, 5.993, 1.264, 0.032, iron)
    for (const z of [0.33, 1.03]) k.rod(w * 0.116, 5.993, z, w * 0.116, 5.87, z, 0.022, iron)
  })
  at(tea, (w) => {
    pipes(w, 13.6)
    cap(w, 4.31, iron)
    cap(w, 10.91, limestone)
    for (const u of [0.146, 0.36, 0.62, 0.848]) {
      sill(w * u, 4.43, 1.53)
      balcony(w * u, 7.94, 1.28)
    }
    posts(w, [0.012, 0.513, 0.992], 4.32, iron)
    teaStore(k, w)
    sign(w - 0.25, 3.68, 'T4', '#0a9396', '#fff8ec', 0.62)
  })
  at(bank, (w) => {
    pipes(w, 10.83)
    for (const y of [2.96, 4.01]) cap(w, y, walnut, 0.454)
    posts(w, [0.035, 0.961], 3, walnut, 0.25)
    sidneyBank(k, w)
    for (const u of [0.236, 0.5, 0.767]) for (const y of [4.07, 7.56]) sill(w * u, y, 1.31)
    sign(w - 0.24, 3.48, 'Santander', '#b81824', '#fffefa')
  })
  woollenMill(k, mill, green, (base(mill) + base(green)) / 2)
  at(mill, (w) => sign(w * 0.216, 4.88, 'WOOLLEN MILL', '#692523', '#fff6df', 1.05))
  at(greenReturn, (w) => greenStreetReturn(k, w, northSidneyHeight.w166139209))
  at(corner, (w) => {
    pipes(w, 11.65, 4)
    bikes(corner, w, 5)
  })
  for (const wall of [shoe, travel, fopp, hobbs, barclays])
    at(wall, (w) => {
      const fascia = wall === shoe ? socktopusPaint : [travel, barclays].includes(wall) ? ivory : iron
      pipes(w, 12.3)
      cap(w, 4, fascia, 0.344)
      if (wall === shoe) socktopus(k, w)
      if (wall === travel) cavani(k, w)
      if (wall === fopp) foppRecords(k, w)
      if (wall === hobbs) trespass(k, w)
      if (wall === barclays) no33(k, w)
      posts(w, [0.016, 0.986], 3.2, fascia)
      if (wall === travel) bikes(wall, w, 6)
      if (wall === hobbs || wall === barclays || wall === fopp)
        for (let i = 0; i < 3; i++) for (const y of [4.105, 8.43]) sill((w * (i + 0.5)) / 3, y, 1.36)
    })
}
