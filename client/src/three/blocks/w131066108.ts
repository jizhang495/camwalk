import type { Vec2 } from '../../geo'
import { foundationLevel, roofProfiles } from '../foundations'
import { later, type Kit } from '../kit'
import {
  archLine,
  archRing,
  plate,
  reveal,
  ribbon,
  tileSlope,
  type Arch,
  type Pt,
} from '../regional/bodleyMasonry'
import { coat } from '../regional/homeFinish'
import { frameAt } from '../regional/solidSpans'
import { stGeorgeNave } from '../regional/stGeorgeNave'
import { stGeorgeDoor, stGeorgeTower } from '../regional/stGeorgeTower'
import type { BuildingDetail } from './types'

// St George's, Chesterton, D10 B225. The long axis points almost north.
// In the conventional directions of NHLE 1245573 the entrance is west.
// https://www.geograph.org.uk/photo/4946813 (John Sutton, 12 May 2016)
// https://www.jbs.cam.ac.uk/wp-content/uploads/2020/08/2020-ccsi-reachely-casestudy-st-george-chesterton.pdf
// The 1 m EA TL4560 composite gives the stepped east end, aisles and
// ridge. It misses the narrow cupola. Its height follows the two views
// along Chesterfield Road. Doors stay shut outside services and events.
const centre: Vec2 = [1703.1, -2234.35]
const yaw = -Math.atan2(2.7, 17.4)
const half = 4.785,
  side = 8.797,
  long = 40.68
const ridge = 16.893,
  eaves = 11.276
const stone = 'portland:#d4c7ab'
const rim = 'portland:#d5bf9e'
const inside = 'render:#e4d5bf'
const dark = 'metal:#3c3f3a'
const brick = coat('brick:#836456:#a9907a:0.61')
const deeper = coat('brick:#694d40:#8e7664:0.58')
const tiles = coat('agedClay:#55483d').tint
const quarter = Math.PI / 2

// Splayed metal lights. Return the stone right through the brickwork
// and use a single clear pane so the side views look into the nave.
function wall(k: Kit, boundary: Pt[], holes: Pt[][]) {
  plate(k, boundary, holes, 0, brick)
  const flip = (p: Pt[]): Pt[] => p.map(([x, y]) => [-x, y])
  k.at(0, 0, -0.326, Math.PI, () => plate(k, flip(boundary), holes.map(flip), 0, inside))
  for (const hole of holes) {
    reveal(k, hole, hole, 0, 0.326, stone)
    plate(k, hole, [], -0.188, 'plateGlass:#b7c6c5')
  }
}

function bars(k: Kit, a: Arch) {
  const { x, w, sill, spring, apex } = a,
    count = Math.max(3, Math.round((spring - sill) / 0.45))
  const r = w / 2
  ribbon(k, archRing(a, 0.079, 0.063), 0.151, -0.011, 0.067, rim)
  ribbon(k, archRing(a, -0.023, 0), 0.048, -0.212, -0.142, dark)
  k.box(x, sill - 0.065, 0.021, w + 0.344, 0.141, 0.149, stone)
  for (let j = 1; j < 4; j++) {
    const u = w * (j / 4 - 0.5)
    const h = spring - sill + Math.sqrt(r * r - u * u)
    k.box(x + u, sill + h / 2, -0.159, 0.023, h, 0.041, dark)
  }
  for (let i = 1; i <= count; i++) k.box(x, sill + (i * (spring - sill)) / count, -0.158, w, 0.026, 0.043, dark)
  k.box(x, apex + 0.057, 0.052, 0.217, 0.164, 0.114, stone)
}

function end(k: Kit, front: boolean) {
  const a: Arch = front
    ? { x: 0, w: 1.071, sill: 2.204, spring: 11.543, apex: 12.0785 }
    : { x: 0, w: 1.187, sill: 9.058, spring: 10.693, apex: 11.2865 }
  const outline: Pt[] = [
    [-half, -0.55],
    [half, -0.55],
    [half, eaves],
    [0, ridge],
    [-half, eaves],
  ]
  wall(k, outline, [archRing(a)])
  bars(k, a)
  if (front) {
    k.box(0, 4.803, -0.057, 1.192, 1.379, 0.193, stone)
    for (const y of [4.069, 5.509]) k.box(0, y, 0.014, 1.291, 0.094, 0.227, rim)
    plate(
      k,
      [
        [-half + 0.348, 11.574],
        [half - 0.348, 11.574],
        [0, ridge - 0.047],
      ],
      [],
      0.019,
      deeper
    )
  } else {
    const arch: Arch = { x: 0, w: 5.652, sill: 0.26, spring: 9.018, apex: 11.844 }
    ribbon(k, archLine(arch), 0.301, -0.04, 0.276, brick.tint)
    for (const s of [-1, 1]) k.box(s * 2.826, 4.367, 0.117, 0.304, 9.321, 0.303, brick.tint)
  }
  for (const s of [-1, 1]) {
    const x = s * half
    k.box(x, 5.504, -0.11, 0.252, 11.54, 0.428, brick.tint)
    k.box(x, eaves, 0.007, 0.624, 0.168, 0.483, stone)
    k.rod(x, eaves + 0.064, 0.041, 0, ridge + 0.091, 0.041, 0.109, rim, 6)
    k.box(s * (half / 2), 0.687, 0.009, half, 0.117, 0.12, rim)
  }
}

function naveRoofs(k: Kit, s: number) {
  const x = s * (half + 0.131)
  tileSlope(
    k,
    [x, eaves, 0.126],
    [x, eaves, -long - 0.126],
    [0, ridge, -long - 0.126],
    [0, ridge, 0.126],
    tiles
  )
  k.rod(x, eaves, 0.083, x, eaves, -long - 0.061, 0.092, dark, 7)
  k.rod(x, 0, -long + 1.52, x, eaves, -long + 1.52, 0.079, dark, 6)
}

function circular(k: Kit) {
  const y = 6.871
  const circle = (r: number): Pt[] =>
    Array.from({ length: 25 }, (_, i) => [
      r * Math.cos((i * Math.PI) / 12),
      y + r * Math.sin((i * Math.PI) / 12),
    ])
  const ring = circle(0.687)
  wall(
    k,
    [
      [-2.019, 3.614],
      [2.019, 3.614],
      [2.019, 9.127],
      [-2.019, 9.127],
    ],
    [ring.slice(0, -1)]
  )
  ribbon(k, circle(0.762), 0.158, -0.017, 0.066, stone)
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 4
    k.box(0, y, -0.147, 1.372, 0.031, 0.038, dark, 0, 0, a)
  }
}

function aisle(k: Kit, s: number) {
  const bays = s < 0 ? 5 : 6
  const first = 3.996,
    last = 4.08 + 5.28 * bays
  const back = s < 0 ? long : 37.435
  k.at(s * side, 0, 0, s * quarter, () => {
    const lights: Arch[] = Array.from({ length: bays }, (_, i) => ({
      x: s * (6.72 + 5.28 * i),
      w: 1.356,
      sill: 1.541,
      spring: 6.949,
      apex: 7.627,
    }))
    const l = Math.min(s * first, s * last),
      r = Math.max(s * first, s * last)
    wall(
      k,
      [
        [l, -0.458],
        [r, -0.458],
        [r, 9.127],
        [l, 9.127],
      ],
      lights.map((a) => archRing(a))
    )
    for (const a of lights) bars(k, a)
    for (let j = 0; j <= bays; j++) {
      const u = s * (4.08 + j * 5.28)
      k.box(u, 4.252, -0.336, 0.584, 8.517, 0.272, inside)
      if (j % 3 === 1) k.rod(u, 0.016, 0.083, u, 9.023, 0.083, 0.068, dark, 6)
    }
    for (const y of [0.646, 8.788, 9.074])
      k.box((l + r) / 2, y, 0, r - l + 0.069, 0.122, 0.174, y > 9 ? stone : deeper.tint)
  })
  const mid = (s * (side + half)) / 2
  k.at(mid, 0, -last, Math.PI, () => circular(k))
  k.box(mid, 9.052, -(first + last) / 2, side - half + 0.078, 0.135, last - first + 0.047, dark)
  k.box(mid, 4.533, -first, side - half, 9.129, 0.134, brick.tint)

  // The east ends of the low roofs step back at different bays. The
  // remaining pair of chancel lancets appear high over their roofs.
  const span = back - last
  k.box(mid, 1.835, -(back + last) / 2, side - half, 4.398, span + 0.015, brick.tint)
  k.box(mid, 4.097, -(back + last) / 2, side - half + 0.083, 0.126, span + 0.1, '#61574e')
  k.at(s * half, 0, 0, s * quarter, () => {
    const from = s > 0 ? 35.76 : 30.48
    const a: Arch = { x: s * (s > 0 ? 38.138 : 35.852), w: 1.207, sill: 5.023, spring: 9.597, apex: 10.2005 }
    const left = Math.min(s * long, s * from),
      right = Math.max(s * long, s * from)
    wall(
      k,
      [
        [left, -0.53],
        [right, -0.53],
        [right, eaves],
        [left, eaves],
      ],
      [archRing(a)]
    )
    bars(k, a)
    const l = Math.min(0, s * from),
      r = Math.max(0, s * from)
    k.box((l + r) / 2, 10.043, -0.142, r - l, 2.51, 0.329, brick.tint)
    if (s > 0) {
      // The door to the south aisle is lower than the tower opposite.
      // Return the nave brickwork above its lead roof to the first bay.
      k.box(2.004, 6.921, -0.146, 4.032, 4.146, 0.328, brick.tint)
      k.box(33.124, 4.268, -0.166, 5.327, 9.267, 0.37, inside)
    }
  })
}

function narthex(k: Kit) {
  const x = (half + side) / 2
  k.box(x, 2.339, -1.986, side - half, 5.155, 4.016, brick.tint)
  k.box(x, 4.938, -1.988, side - half + 0.14, 0.136, 4.102, rim)
  k.at(x, 0, 0.024, 0, () => {
    stGeorgeDoor(k, 0)
    k.box(0, 3.502, 0.062, 1.269, 1.212, 0.111, rim)
    for (const i of [-1, 0, 1]) k.box(i * 0.356, 3.508, 0.126, 0.324, 1.017, 0.042, 'glass:#524e48')
  })
}

const model: BuildingDetail = {
  id: 'w131066108',
  name: 'St George’s Church, Chesterton',
  aliases: ['St George, Chesterton', 'St George’s Church'],
  view: [1673.59, -2203.43, 1703.2, -2235.41, 12.75],
  wall: brick.tint,
  roof: tiles,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    if (site.points.length !== 6) return false
    if (k.scope === 'district') {
      const base = foundationLevel(site),
        local = frameAt([0, 0], -yaw)
      roofProfiles.set(site, (x, z) => {
        const [u, v] = local(x - centre[0], z - centre[1])
        if (Math.abs(u) <= half) return base + ridge - (Math.abs(u) * (ridge - eaves)) / half
        if (v > -4.007) return base + (u < 0 ? 26.7 : 4.986)
        return base + (-v > (u < 0 ? 30.48 : 35.76) ? 4.149 : 9.128)
      })
    }
    const here = (paint: () => void) => k.at(centre[0], 0, centre[1], yaw, paint)
    here(() => {
      end(k, true)
      k.at(0, 0, -long, Math.PI, () => end(k, false))
      for (const s of [-1, 1]) {
        naveRoofs(k, s)
        aisle(k, s)
      }
      k.rod(0, ridge, 0.071, 0, ridge, -long - 0.08, 0.108, tiles, 7)
      narthex(k)
      stGeorgeTower(k)
    })
    later(k, () => here(() => stGeorgeNave(k)))
    return true
  },
}
export default model
