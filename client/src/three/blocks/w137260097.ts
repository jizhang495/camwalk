import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { chair } from '../regional/girtonReading'
import { endWall } from '../regional/goughWayParts'
import { panel } from '../regional/hughesHall'
import { atrium } from '../regional/wolfsonFrontCourt'
import { sheet, type P3 } from '../regional/placeParts'
import {
  brick,
  cap,
  deck,
  frame,
  from,
  glass,
  lead,
  lights,
  metal,
  pipe,
  range,
  shell,
  stone,
} from '../regional/wolfsonParts'
import { glass as glassPane, hole, pierced } from '../regional/wychfieldParts'
import type { BuildingDetail } from './types'

// Chancellor's Centre of Wolfson College, 2003 to 2004, by Brewer Smith and Brewer with PDG
// Architects: conference and guest rooms behind a stone drum with a ribbed dome.
// Seen: the front from both sides, in a photograph of 15 February 2005 and in one by PDG.
// https://www.cambridge2000.com/cambridge2000/html/2005/P21517272.html
// https://www.pdgarchitects.co.uk/our-projects/wolfson-college-cambridge/
// Measured: eaves 10 m, ridge 11.2 m, dome 14.8 m. Environment Agency lidar, December 2019.
// Estimated: the back, the west end, lantern height, foyer arrangement and paving.
const [h, storey, ridge] = [10.1, 3.05, 11.3]
const [radius, cornice, crown] = [4.1, 11, 14.75]
const tinted = 'glass:#597e83'
const turn = (r: number, degrees: number): Vec2 => {
  const a = (degrees * Math.PI) / 180
  return [r * Math.sin(a), r * Math.cos(a)]
}

/** Stone drum on square posts, five bays round the front. The middle one is closed and has the arms. */
function drum(k: Kit) {
  const curve = (r: number, from: number, to: number, [y, Y]: Vec2, finish: string) => {
    const n = 3
    for (let i = 0; i < n; i++) {
      const [a, b] = [i, i + 1].map((j) => turn(r, from + ((to - from) * j) / n))
      sheet(
        k,
        [
          [a[0], y, a[1]],
          [b[0], y, b[1]],
          [b[0], Y, b[1]],
          [a[0], Y, a[1]],
        ],
        finish
      )
    }
  }
  for (const at of [-72, -36, 0, 36, 72]) {
    const [a, b] = [at - 18, at + 18]
    for (const band of [
      [3.1, 4],
      [6.6, 7.35],
      [10, cornice],
    ] as Vec2[])
      curve(radius, a, b, band, stone)
    for (const y of [4, 7.35]) {
      curve(radius - 0.12, a, b, [y, y === 4 ? 6.6 : 10], at ? tinted : stone)
      if (at)
        for (const s of [-6, 6]) {
          const [x, z] = turn(radius - 0.08, at + s)
          k.box(x, y + 1.3, z, 0.05, 2.65, 0.05, frame)
        }
    }
    if (at) {
      // The glazed foyer stands back behind the posts.
      curve(radius - 0.75, a, b, [-0.1, 3.1], 'plateGlass:#718584')
      curve(radius - 0.737, a, b, [1.443, 1.495], '#d4d8cc')
      k.at(0, 0, 0, (at * Math.PI) / 180, () => {
        k.box(0, 1.5, radius - 0.747, 0.043, 3.1, 0.044, frame)
      })
    }
  }
  for (let i = 0; i < 6; i++)
    k.at(0, 0, 0, ((i * 36 - 90) * Math.PI) / 180, () =>
      k.box(0, cornice / 2 - 0.1, radius - 0.12, 0.44, cornice + 0.2, 0.42, stone)
    )
  // Close the stone bands above and below the recessed glazing.
  for (const [y, up] of [
    [3.1, false],
    [4, true],
    [6.6, false],
    [7.35, true],
    [10, false],
    [cornice, true],
  ] as [number, boolean][])
    deck(
      k,
      Array.from({ length: 16 }, (_, i) => turn(radius, i * 12 - 90)),
      y,
      stone,
      !up
    )
  k.at(0, 5.35, radius - 0.1, 0, () => arms(k))
  foyer(k)
}

// The college notes chairs in the ground-floor foyer. The outer double
// doors stay closed. Their clear opening together is 1.47 m.
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-chancellors-centre
// https://www.wolfson.cam.ac.uk/sites/default/files/2019-01/wolfson-chancellors-centre-cropped.jpg
function foyer(k: Kit) {
  const tint = 'plateGlass:#718584',
    steel = 'metal:#959c9b'
  const z = (radius - 0.75) * Math.cos(Math.PI / 10)
  glassPane(k, hole(0, 2 * (radius - 0.75) * Math.sin(Math.PI / 10), 0.027, 3.04), z, {
    frame: steel,
    tint,
    bar: 0.049,
    bars: [0.826],
  })
  for (const s of [-1, 1]) {
    k.box(s * 0.775, 1.563, z + 0.047, 0.059, 3.065, 0.072, steel)
    k.box(s * 0.394, 0.112, z + 0.037, 0.714, 0.163, 0.058, 'metal:#ad965c')
    k.box(s * 0.137, 1.147, z + 0.137, 0.029, 0.443, 0.029, steel)
    for (const y of [0.925, 1.369]) k.rod(s * 0.047, y, z + 0.015, s * 0.137, y, z + 0.137, 0.015, steel, 6)
  }
  k.box(0, 1.469, z + 0.033, 2.041, 0.052, 0.014, '#d4d8cc')
  const floor = Array.from({ length: 14 }, (_, i) => turn(radius - 0.724, (i * 178) / 13 - 89))
  deck(k, floor, 0.043, 'flags:#9f8a6f')
  k.box(0, 1.283, z + 0.023, 0.017, 2.457, 0.021, steel)
  atrium(k)
  for (const s of [-1, 1]) {
    k.box(s * 3.324, 1.539, 0.178, 0.328, 3.141, 0.361, stone)
    k.at(s * 1.923, 0.047, 1.016, -s * 0.39, () => {
      for (const x of [-0.336, 0.336]) k.at(x, 0, 0, 0, () => chair(k, '#526765', frame))
    })
    k.cyl(s * 1.533, 3.011, 1.082, 0.279, 0.279, 0.109, '#d7ceb4', 10)
  }
}

// Simplified relief in the central bay. Silver picks out the shield, the
// flanking crests and the curved scroll against the smoother stone.
function arms(k: Kit) {
  const silver = 'metal:#bdc0c2',
    shadow = 'metal:#50565a'
  sheet(
    k,
    [
      [-0.317, 0.269, 0.102],
      [-0.317, -0.245, 0.102],
      [0, -0.533, 0.102],
      [0.317, -0.245, 0.102],
      [0.317, 0.269, 0.102],
    ],
    shadow
  )
  for (const s of [-1, 1]) {
    k.rod(s * 0.317, 0.273, 0.136, s * 0.317, -0.245, 0.136, 0.035, silver, 6)
    k.rod(s * 0.317, -0.245, 0.136, 0, -0.533, 0.136, 0.035, silver, 6)
    k.rod(s * 0.29, -0.118, 0.152, 0, 0.134, 0.152, 0.023, silver, 6)
    k.box(s * 0.522, -0.024, 0.071, 0.166, 0.694, 0.117, silver, 0, 0, s * 0.356)
    for (const [x, y] of [
      [0.611, -0.261],
      [0.495, 0.121],
      [0.504, 0.448],
    ]) {
      k.ball(s * x, y, 0.099, 0.137, 0.136, 0.117, silver)
      k.rod(s * x, y, 0.101, s * (x + 0.219), y + 0.214, 0.101, 0.04, shadow, 6)
    }
    k.box(s * 0.429, -0.602, 0.088, 0.604, 0.113, 0.116, silver, 0, 0, -s * 0.314)
  }
  k.box(0, -0.512, 0.086, 0.308, 0.114, 0.118, silver)
  k.ball(0, 0.439, 0.103, 0.258, 0.194, 0.106, silver)
  k.box(0, 0.647, 0.083, 0.349, 0.136, 0.092, shadow)
  for (const x of [-0.117, 0.012, 0.141]) k.box(x, 0.766, 0.087, 0.077, 0.114, 0.108, silver)
}

/** Dark dome between stone ribs, with a metal lantern. */
function dome(k: Kit) {
  const n = 5
  const at = (i: number, bigger = 0): Vec2 => {
    const a = (i / n) * (Math.PI / 2)
    return [0.55 + (radius - 0.95 + bigger) * Math.cos(a), cornice + (crown - cornice + bigger) * Math.sin(a)]
  }
  for (let s = 0; s < 10; s++) {
    for (let i = 0; i < n; i++) {
      const [[r, y], [R, Y]] = [at(i), at(i + 1)]
      const point = (q: number, up: number, degrees: number): P3 => {
        const [x, z] = turn(q, degrees)
        return [x, up, z]
      }
      const [a, b] = [s * 36 - 18, s * 36 + 18]
      sheet(k, [point(r, y, a), point(r, y, b), point(R, Y, b), point(R, Y, a)], 'slate:#4d4c52')
      k.at(0, 0, 0, (b * Math.PI) / 180, () => {
        const [[q, v], [Q, V]] = [at(i, 0.1), at(i + 1, 0.1)]
        k.box(
          0,
          (v + V) / 2,
          (q + Q) / 2,
          0.36,
          Math.hypot(Q - q, V - v) + 0.12,
          0.3,
          stone,
          -Math.atan2(q - Q, V - v)
        )
      })
    }
  }
  // Both long views show a second, narrower glazed stage above the lantern.
  const steel = 'metal:#596067'
  k.cyl(0, crown + 0.091, 0, 0.736, 0.839, 0.337, steel, 8)
  for (const [y, height, r] of [
    [0.257, 1.081, 0.613],
    [2.018, 0.43, 0.362],
  ]) {
    k.cyl(0, crown + y + height / 2, 0, r, r, height, 'glass:#8b999c', 8)
    for (let i = 0; i < 8; i++) {
      const [x, z] = turn(r + 0.02, i * 45 + 22.5)
      k.box(x, crown + y + height / 2, z, 0.071, height, 0.071, steel)
    }
    k.cyl(0, crown + y + height, 0, r + 0.127, r + 0.127, 0.117, steel, 8)
  }
  k.cyl(0, crown + 1.688, 0, 0.398, 0.695, 0.641, steel, 8)
  k.cyl(0, crown + 2.681, 0, 0.055, 0.478, 0.418, steel, 8)
}

const bronze = 'metal:#272624'
function clock(k: Kit) {
  // Quarter marks on the bare brick. The face has no surround or numbers.
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2
    k.box(Math.sin(a) * 1.037, Math.cos(a) * 1.037, 0.031, 0.087, 0.234, 0.041, bronze, 0, 0, -a)
  }
  for (const [a, r] of [
    [-0.422, 0.678],
    [3.669, 0.959],
  ]) {
    k.box(
      (Math.sin(a) * r) / 2,
      (Math.cos(a) * r) / 2,
      0.069,
      r < 0.8 ? 0.139 : 0.096,
      r,
      0.085,
      bronze,
      0,
      0,
      -a
    )
  }
  k.cyl(0, 0, 0.109, 0.147, 0.147, 0.105, bronze, 10, Math.PI / 2)
}

function lamp(k: Kit, x: number, z: number) {
  k.box(x, 2.109, z, 0.084, 0.114, 0.192, bronze)
  k.ball(x, 2.252, z + 0.072, 0.118, 0.129, 0.118, 'glass:#cfc4af')
}

// East end from the drive. The two brick towers rise beside a recessed
// stone screen. The W staircase entrance is card-controlled and stays shut.
// https://www.geograph.org.uk/photo/8138689
// https://www.cambridge-colleges.co.uk/wp-content/uploads/2020/12/IMG_3762-1024x683.jpg
// https://www.wolfson.cam.ac.uk/wolfson-accessibility-guide-chancellors-centre
function eastEnd(k: Kit, w: number) {
  const ashlar = 'portland:#d1bfa1'
  const left = 3.717,
    c = 5.879
  k.box(0.535, (h - 0.261) / 2, -0.039, 1.07, h + 0.261, 0.215, brick)
  k.box(0.149, 4.509, 0.091, 0.32, 9.335, 0.085, stone)
  for (let level = 0; level < 3; level++)
    k.box(0.164, 1.634 + level * storey, 0.147, 0.243, 2.373, 0.054, glass)
  k.box(0.514, h - 0.362, 0.108, 1.056, 0.732, 0.187, lead)
  // The tower stands in front of the projecting edge of the roof.
  k.box(2.375, 5.519, 0.119, 2.683, 11.681, 0.396, brick)
  k.box(2.375, 11.368, 0.119, 2.757, 0.083, 0.458, lead)
  k.at(2.375, 8.526, 0.317, 0, () => clock(k))
  lamp(k, 3.067, 0.376)
  k.box(3.067, 1.763, 0.349, 0.675, 0.19, 0.065, '#703523')
  for (const s of [-1, 1]) k.cyl(3.067 + s * 0.296, 1.762, 0.389, 0.012, 0.012, 0.014, bronze, 6, Math.PI / 2)
  const upper = Array.from({ length: 3 }, (_, i) => hole(4.423 + i * 1.494, 1.313, 3.379, 5.104))
  const lobby = [
    hole(4.356, 1.192, 0.154, 2.243),
    hole(c, 1.438, 0.018, 2.378),
    hole(7.481, 1.292, 0.154, 2.243),
  ]
  pierced(k, [left, w], [-0.23, h], [...lobby, ...upper], ashlar, 0.188)
  for (const pane of upper) {
    glassPane(k, pane, -0.187, { frame, tint: glass, lights: 2, bar: 0.067, bars: [0.638] })
    const x = (pane.l + pane.r) / 2
    k.box(x, 3.314, 0.006, 1.362, 0.103, 0.256, '#b2a189')
    k.box(x, 5.931, -0.063, 0.133, 5.1, 0.237, ashlar)
  }
  // Standing seams continue down the raised metal gable between the towers.
  k.box((left + w) / 2, h - 0.286, 0.033, w - left, 0.731, 0.161, lead)
  sheet(
    k,
    [
      [left, h - 0.008, 0.125],
      [w, h - 0.008, 0.125],
      [w, h + 0.731, 0.125],
      [6.1, ridge, 0.125],
      [left, h + 0.731, 0.125],
    ],
    lead
  )
  for (const u of [4.23, 5.11, 5.97, 6.83, 7.69]) {
    const y = ridge - Math.abs(6.1 - u) * 0.192
    k.box(u, (y + 9.803) / 2, 0.146, 0.039, y - 9.803, 0.046, 'metal:#60687a')
  }
  // A short corridor and second door visible through the side lights.
  k.box(6.086, -0.048, -2.421, 4.761, 0.129, 4.756, '#92795a')
  k.box(6.086, 2.48, -2.421, 4.748, 0.158, 4.776, '#bbab93')
  k.box(6.086, 1.242, -4.714, 4.738, 2.561, 0.136, '#574e44')
  k.box(c, 1.114, -4.594, 1.258, 2.219, 0.113, 'wood:#764724')
  k.box(c, 1.377, -4.518, 0.409, 1.229, 0.059, glass)
  k.box(c + 0.756, 1.15, -4.594, 0.129, 0.176, 0.133, bronze)
  k.box(c, 2.358, -2.621, 0.425, 0.096, 1.091, '#ded2b1')
  for (const x of [left + 0.012, w - 0.022]) {
    k.box(x, 1.219, -2.372, 0.069, 2.527, 4.637, '#74634e')
    k.box(x, 0.149, -2.372, 0.091, 0.256, 4.637, 'wood:#674c30')
    k.box(x, 1.131, -2.372, 0.108, 0.069, 4.637, 'wood:#85694c')
  }
  for (const s of [-1, 1]) {
    glassPane(k, lobby[s + 1], -0.184, { frame, tint: 'plateGlass:#778783', bar: 0.078 })
    const x = c + s * 1.574
    k.box(x, 0.184, -0.059, 1.297, 0.154, 0.271, stone)
    k.box(x, 0.731, -0.145, 1.184, 0.047, 0.071, frame)
    k.box(x, 0.118, -4.603, 1.511, 0.207, 0.096, 'wood:#493727')
  }
  k.box(c, 1.206, -0.177, 1.445, 2.404, 0.107, frame)
  k.box(c - 0.197, 1.173, -0.102, 0.859, 2.29, 0.069, 'wood:#9b5c29')
  k.box(c + 0.464, 1.173, -0.102, 0.423, 2.29, 0.069, 'wood:#975928')
  k.box(c + 0.047, 1.328, -0.052, 0.297, 1.578, 0.041, glass)
  k.box(c - 0.211, 1.097, 0.014, 0.036, 0.364, 0.117, 'metal:#a28a63')
  k.box(c - 0.807, 1.14, 0.031, 0.127, 0.194, 0.062, bronze)
  k.box(c, 0.005, 0.027, 1.69, 0.036, 0.572, '#c1b59e')
}

// Stair flights seen through the vertical slit in the projecting brick tower.
function stairTower(k: Kit, w: number) {
  const c = w * 0.475
  const lightsAt = [0.56, 3.64, 6.765].map((y) => hole(c, 0.646, y, 2.285))
  pierced(k, [0, w], [-0.271, h], lightsAt, brick, 0.157)
  for (const s of [-1, 1]) k.box(c + s * 1.446, 4.862, -0.807, 0.093, 10.171, 1.458, '#8c8070')
  k.box(c, 4.862, -1.474, 3.467, 10.171, 0.169, '#39362f')
  for (const light of lightsAt) {
    glassPane(k, light, -0.157, { frame: bronze, tint: 'plateGlass:#464840', bar: 0.039 })
    if (light !== lightsAt[1]) continue
    k.box(c, light.y + 1.237, -0.628, 2.969, 0.246, 0.921, '#b8ab90', 0, 0, 0.607)
    k.rod(c - 1.089, light.y + 1.361, -0.378, c + 1.089, light.y + 2.859, -0.378, 0.022, bronze, 5)
  }
  for (const side of [-1, 1]) k.box(c + side * 0.509, 5.539, 0.027, 0.058, 11.286, 0.066, '#735139')
  k.box(w / 2, 10.692, -0.94, w, 1.186, 1.872, brick)
  k.box(w / 2, 11.293, -0.879, w + 0.132, 0.086, 2.026, lead)
  lamp(k, 0.548, 0.092)
  k.cyl(0.548, 1.758, 0.054, 0.157, 0.157, 0.072, '#6c3025', 12, Math.PI / 2)
  k.sign(0.548, 1.758, 0.099, 0.197, 0.201, 'W', '#6c3025', '#e4d9c5', 0, { border: false })
}

const model: BuildingDetail = {
  id: 'w137260097',
  name: "Chancellor's Centre, Wolfson College",
  view: [-1222, 653, -1238, 638, 6],
  wall: brick,
  roof: metal,
  eaves: h,
  roofRise: 0,
  mass(k, site) {
    const p = site.points
    if (p.length !== 15) return false
    const edge = (w: number) => k.box(w / 2, h - 0.36, 0.06, w + 0.1, 0.72, 0.2, lead)
    /** Stone bays from given places on plain brick. */
    const bays =
      (at: number[], ...pipes: number[]) =>
      (w: number) => {
        edge(w)
        for (const x of at) k.at(x, 0, 0, 0, () => range(k, 3.1, 's', { h, storey, bare: true }))
        for (const x of pipes) pipe(k, x, h)
      }
    // The outline runs round the drum. Its own walls take their place, with a stone slot on each side.
    const ring = [p[0], ...p.slice(8)]
    // The foyer continues into the range through a wide opening
    // behind the curved wall. Keep both three-storey stone slots.
    from(k, p[0], p[8], (w) => {
      const margin = (w - 6.578) / 2
      panel(k, 0, margin, -0.35, 3.1, 0, brick)
      panel(k, w - margin, w, -0.35, 3.1, 0, brick)
      panel(k, 0, w, 3.1, h, 0, brick)
      edge(w)
      for (const x of [0.75, w - 0.75]) {
        k.box(x, h / 2 - 0.4, 0.02, 1.45, h - 0.1, 0.14, stone)
        for (let f = 0; f < 3; f++)
          k.at(0, 0, 0.075, 0, () => lights(k, x, 0.7 + f * storey, 1.05, 1.8, 0, 0.98))
      }
    })
    shell(k, ring, [-0.35, h], brick, [
      null,
      bays([1.9, 7], 6),
      null,
      undefined,
      null,
      (w) => {
        edge(w)
        range(k, 14.3, 'wwws', { h, storey })
        k.at(28.3, 0, 0, 0, () => range(k, w - 28.3, 'sww', { h, storey }))
      },
      (w) => endWall(k, w, h, ridge, storey),
      bays([1.2, 6.3], 5.3),
    ])
    from(k, p[9], p[10], (w) => eastEnd(k, w))
    from(k, p[11], p[12], (w) => stairTower(k, w))
    deck(k, ring, h, metal)
    // X runs east along the front, Z towards Barton Road.
    from(k, p[14], p[9], (w) => {
      cap(k, [0, w, -12.2, 0], 'x', {
        eaves: h + 0.02,
        ridge,
        finish: metal,
        wall: brick,
        over: 0.16,
        trim: lead,
      })
      k.at(17.1, 0, 0.1, 0, () => {
        drum(k)
        dome(k)
      })
    })
    if (k.scope !== 'district') return true
    terrain(k, () =>
      from(k, p[14], p[9], () =>
        k.at(17.1, 0, 0.1, 0, () =>
          k.convexGround(
            Array.from({ length: 11 }, (_, i) => turn(6.4, i * 18 - 90)),
            0.018,
            'flags:#d2c29d'
          )
        )
      )
    )
    return true
  },
}
export default model
