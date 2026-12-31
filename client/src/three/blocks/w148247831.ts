import { rng } from '../../art/pixel'
import type { Kit } from '../kit'
import { clump, foliage, leafCard, leafyShrub } from '../plants'
import { concrete, lights, shell, within, type Grid, type Wall } from '../regional/churchillCollegeParts'
import { quad } from '../regional/churchillGlass'
import { coat, panel } from '../regional/homeFinish'
import { inscription } from '../regional/kingStreetEast'
import type { P3 } from '../regional/placeParts'
import { sheet, stroke } from './botolphMasonry'
import type { BuildingDetail } from './types'

// Richard Sheppard's chapel, 1967. The narrow porch takes the path from
// the north, alongside the glazed west narthex. See the listing, NHLE 1331925,
// and the Twentieth Century Society's account in tools/buildings/sites/w148247831.json.
// Grid from the 20 mapped corners. EA 1 m returns give 4.5 m over the
// side rooms and 6 m along both arms of the cross. North entrance from
// Jim Barton, 20 February 2019, https://www.geograph.org.uk/photo/6067669.
const grid: Grid = { at: [-1408.2, -1145], yaw: -0.395 }
const brick = coat('brick:#908b82:#a9a598:0.66'),
  copper = 'metal:#7c998c',
  seam = 'metal:#4f645e',
  oak = 'matte:#785439',
  flashing = 'metal:#707a84',
  shaded = '#302c2b',
  doorway = 5.375,
  top = 4.7

// The four sloping lights drain towards the middle of the crossing.
// Each face of the square upstand is trapezoidal and clad in copper.
function lantern(k: Kit) {
  const ring: P3[] = [
    [0.17, 5.6, 0.17],
    [0.17, 6.75, 2.82],
    [2.82, 7.9, 2.82],
    [2.82, 6.75, 0.17],
  ]
  const foot = ([x, , z]: P3): P3 => [x, top - 0.14, z]
  for (let i = 0; i < 4; i++) {
    const p = ring[i],
      q = ring[(i + 1) % 4]
    k.tri(foot(p), foot(q), q, copper)
    k.tri(foot(p), q, p, copper)
    k.rod(...p, ...q, 0.058, seam, 5)
    for (let j = 0; j < 4; j++) {
      const s = j / 4,
        x = p[0] + s * (q[0] - p[0]),
        z = p[2] + s * (q[2] - p[2])
      k.rod(x, top - 0.12, z, x, p[1] + s * (q[1] - p[1]), z, 0.019, seam, 4)
    }
  }
  k.tri(ring[0], ring[1], ring[2], 'glass:#52707b')
  k.tri(ring[0], ring[2], ring[3], 'glass:#52707b')
  k.rod(...ring[0], ...ring[2], 0.045, seam, 5)
}

// The arm ends are boarded above the separated slabs. The deep concrete
// beams run past the glass, supporting a metal fascia around the roof.
function crossing(k: Kit) {
  for (const z of [3.79, 9.56]) k.box(10.5, 4.92, z, 18.6, 1.6, 0.45, 'castConcrete:#b1b3ad')
  for (const x of [7.69, 13.36]) k.box(x, 4.92, 6.775, 0.46, 1.58, 16.65, 'castConcrete:#b1b3ad')
  for (const [x, z, yaw, reach, end] of [
    [10.525, -1.1, Math.PI, 4.8, 0.46],
    [10.525, 14.65, 0, 5, 0.5],
    [19.3, 6.675, Math.PI / 2, 5.7, 0.52],
    [3.4, 6.675, -Math.PI / 2, 4.05, 2.23],
  ]) {
    k.at(x, 0, z, yaw, () => {
      panel(k, -2.7, 2.7, top - 0.19, 5.74, 0, coat('plank:#716158'), 0, 1, 0.59)
      for (let i = -15; i <= 15; i++)
        quad(k, i * 0.175 - 0.004, i * 0.175 + 0.004, top - 0.19, 5.7, 0.007, shaded)
      k.box(0, 5.913, (end - reach) / 2, 6.15, 0.46, end + reach, flashing)
      for (let i = -3; i <= 3; i++) k.box(i * 0.86, 5.913, end, 0.017, 0.46, 0.026, 'metal:#464e54')
    })
  }
}

// The bell mouth turns in towards the clapper, seen from the path below.
function bell(k: Kit) {
  const bronze = '#474340'
  const profile = [
    [0.041, 3.98],
    [0.103, 3.957],
    [0.122, 3.918],
    [0.142, 3.77],
    [0.185, 3.64],
    [0.246, 3.59],
    [0.247, 3.57],
    [0.211, 3.57],
    [0.079, 3.945],
  ]
  const rim = (a: number) => profile.map(([r, y]): P3 => [r * Math.sin(a), y, r * Math.cos(a)])
  let a = rim(0)
  for (let i = 1; i <= 16; i++) {
    const b = rim((i * Math.PI) / 8)
    for (let j = 1; j < a.length; j++) sheet(k, a[j - 1], a[j], b[j], b[j - 1], j > 6 ? '#2b2521' : bronze)
    a = b
  }
  k.cyl(0, 4.08, 0, 0.057, 0.057, 0.25, bronze, 8)
  k.rod(0, 3.98, 0, -0.07, 3.47, -0.06, 0.015, bronze)
  k.ball(-0.056, 3.56, -0.048, 0.04, 0.05, 0.04, bronze)
  k.rod(-0.07, 3.47, -0.06, -0.87, 3.31, 0, 0.009, '#998472', 5)
}

// Recessed pairs of boarded panels and a wider boarded head. In wall
// space the origin is on the face of the brick jambs, +Z towards the bell.
function doors(k: Kit, base: number) {
  quad(k, -0.77, 0.77, base, 4.36, -0.178, shaded)
  for (const s of [-1, 1]) {
    k.at(s * 0.765, 0, 0, (-s * Math.PI) / 2, () =>
      panel(k, s < 0 ? 0 : -0.18, s < 0 ? 0.18 : 0, base, 4.35, 0, brick)
    )
    const x = s * 0.353
    panel(k, x - 0.348, x + 0.348, 0.19, 2.24, -0.14, coat('plank:#715d53'), 0, 1.18, 0.84)
    for (const y of [0.35, 1.29]) {
      quad(k, x - 0.263, x + 0.263, y, y + 0.83, -0.13, shaded)
      for (let i = 0; i < 6; i++) {
        const l = x - 0.261 + i * 0.0875
        panel(k, l, l + 0.083, y, y + 0.826, -0.125, coat('plank:#6e5c53'), 0, 1 + Math.sin(i) * 0.07, 0.84)
      }
    }
    k.box(s * 0.733, 1.21, -0.117, 0.061, 2.1, 0.09, '#695852')
  }
  k.cyl(-0.064, 1.236, -0.11, 0.03, 0.03, 0.08, flashing, 10, Math.PI / 2)
  k.box(-0.064, 1.103, -0.103, 0.046, 0.09, 0.1, 'metal:#615852')
  k.box(0.009, 1.115, -0.039, 0.174, 0.024, 0.034, 'metal:#837669')
  for (let i = -4; i <= 4; i++)
    panel(k, i * 0.17 - 0.081, i * 0.17 + 0.081, 2.42, 4.25, -0.094, coat('plank:#76645d'), 0, 1, 0.57)
  k.box(0, 2.373, -0.102, 1.53, 0.293, 0.172, 'matte:#b68b6d')
  inscription(k, 0, 2.373, -0.009, 1.49, 0.277, '#724b3b', '#c19d83', [
    ['Bell presented to Churchill College Chapel'],
    ['by the Admiralty Board, 1967, in memory of'],
    ['SIR WINSTON CHURCHILL', 1.28],
    ['First Lord of the Admiralty 1911–15 and 1939–40'],
  ])
  k.box(0.87, 1.93, 0.042, 0.166, 0.39, 0.084, 'metal:#84919c')
  k.box(0.87, 1.93, 0.095, 0.14, 0.363, 0.048, 'enamel:#e4eef3')
  k.box(0.847, 1.43, 0.018, 0.081, 0.094, 0.037, flashing)
  k.cyl(0.847, 1.437, 0.045, 0.016, 0.016, 0.02, shaded, 6, Math.PI / 2)
}

function portico(k: Kit) {
  // Open under the canopy. The two posts and pots are guarded in drawnWalls.
  k.box(0, 0.043, 2.22, 2.1, 0.224, 3.42, 'castConcrete:#928c79')
  sheet(k, [-1.05, 0.16, 3.93], [1.05, 0.16, 3.93], [1.05, 0.16, 0.51], [-1.05, 0.16, 0.51], 'setts:#e2d9c4')
  k.box(0, 0.17, 1.23, 1.31, 0.063, 1.45, 'castConcrete:#65584e', 0.042)
  k.box(0, 4.39, 2.25, 1.59, 0.397, 3.45, shaded)
  for (let i = 0; i < 3; i++) {
    const y = 4.262 + i * 0.143
    const plank = {
      tint: ['weatheredOak:#847b70', 'weatheredOak:#756c63', 'weatheredOak:#807770'][i],
      scale: 2.8,
      gain: 1,
      turn: Math.PI / 2,
    }
    for (const s of [-1, 1])
      k.at(s * 0.804, 0, 2.25, (s * Math.PI) / 2, () => panel(k, -1.74, 1.74, y - 0.067, y + 0.067, 0, plank))
    panel(k, -0.804, 0.804, y - 0.067, y + 0.067, 3.99, plank)
  }
  k.box(0, 4.629, 2.25, 1.626, 0.037, 3.51, flashing)
  k.cyl(0, 4.19, 1.86, 0.046, 0.046, 0.018, '#b8af9e', 10)
  k.at(0, 0, 3.25, 0, () => bell(k))
  k.box(0, 6.084, 3.25, 1.61, 0.26, 0.264, '#897f6e')
  k.box(0, 6.23, 3.25, 2.14, 0.035, 0.292, flashing)
  for (const s of [-1, 1]) {
    const x = s * 0.925
    k.box(x, 0.215, 3.25, 0.233, 0.174, 0.242, '#756c60')
    for (let i = 0; i < 4; i++) {
      const tint = i % 2 ? 'weatheredOak:#766e6a' : 'weatheredOak:#888776'
      k.at(x, 0, 3.25, (i * Math.PI) / 2, () =>
        panel(k, -0.132, 0.132, 0.287, 6.215, 0.132, { tint, gain: 1, scale: 2.6 }, i + s, 0.82, 1)
      )
    }
    for (const y of [5.77, 5.91, 6.04, 6.15]) k.cyl(x, y, 3.391, 0.012, 0.012, 0.022, shaded, 6, Math.PI / 2)
  }
}

function garden(k: Kit) {
  const random = rng(148247831)
  for (const s of [-1, 1]) {
    const x = s * 1.37,
      z = 3.57
    k.cyl(x, 0.244, z, 0.277, 0.156, 0.316, 'castConcrete:#99946f')
    k.cyl(x, 0.409, z, 0.288, 0.288, 0.046, 'castConcrete:#aaa782')
    k.cyl(x, 0.432, z, 0.255, 0.255, 0.01, 'soil:#63583e')
    // The sparse stems show through the leaves against the timber posts.
    for (let i = 0; i < 6; i++) {
      const a = s + i * 2.4,
        u = Math.cos(a) * 0.17,
        v = Math.sin(a) * 0.17
      const h = 1.5 + Math.cos(i * 4.1) * 0.23
      k.rod(x, 0.43, z, x + u, 0.43 + h, z + v, 0.01, '#726a50', 5)
      for (let j = 0; j < 16; j++) {
        const f = 0.1 + j * 0.057,
          c = Math.cos(a + j * 2.4),
          d = Math.sin(a + j * 2.4)
        leafCard(
          k,
          (p, t) => [
            x + u * f + c * 0.16 * t - d * 0.061 * p,
            0.43 + h * f + 0.205 * t,
            z + v * f + d * 0.16 * t + c * 0.061 * p,
          ],
          ['#89a161', '#adbd7f', '#9db675'][j % 3],
          [0.64, 1.09]
        )
      }
    }
    // The dry leaves trail off into the lawn on the outer edge.
    const y = 0.119 + s * 0.016
    k.box(s * 1.92, y - 0.043, 1.77, 1.76, 0.086, 2.26, 'soil:#514438')
    for (let i = 0; i < 63; i++) {
      const u = s * (1.1 + random(1.75)),
        v = 1.08 + random(1.83),
        a = random(2 * Math.PI)
      leafCard(
        k,
        (p, t) => [u + 0.09 * p + Math.sin(a) * 0.19 * t, y + 0.004 + 0.05 * t, v + Math.cos(a) * 0.22 * t],
        ['#bb8b5c', '#907459', '#9c704b', '#aa9469'][i % 4]
      )
    }
    const grass = s * 1.65
    for (let i = 0; i < 19; i++) {
      const u = grass + 0.24 * Math.sin(i * 2.4),
        h = 1.31 + 0.54 * Math.cos(i * 3.8)
      k.tri([u, 0.11, 1.16], [u + 0.015, 0.11, 1.16], [u + 0.2 * Math.cos(i), h, 1.28], '#b69f78')
    }
    clump(k, [grass, 0.11, 1.2], 0.87, 0.59, '#b6a27f', { seed: s * 5, cards: 6 })
    leafyShrub(k, [s * 1.55, y, 1.92], 0.89, 0.52, foliage('#536c4a'), { seed: s, cards: 72 })
    if (s > 0) leafyShrub(k, [2.62, y, 1.42], 1.23, 1.4, foliage('#687052'), { cards: 95 })
    for (let i = 0; i < 10; i++)
      clump(
        k,
        [s * (1.14 + ((i * 0.54) % 1.51)), y, 2.35 + 0.38 * Math.cos(i)],
        0.26 + 0.07 * Math.sin(i),
        0.45,
        '#8d9d6e',
        { seed: i, cards: 7 }
      )
  }
}

function elevation(k: Kit, wall: Wall, base: number) {
  const { w, side, look, top: head } = wall
  const cap = head - 0.19
  if (look === 'entrance' && side === 'n') {
    const x = wall.x(doorway)
    panel(k, 0, x - 0.765, base, head, 0, brick)
    panel(k, x + 0.765, w, base, head, 0, brick)
    panel(k, x - 0.765, x + 0.765, 4.2, head, 0, brick)
    k.at(x, 0, 0, 0, () => doors(k, base))
    return
  }
  if (look !== 'arm' && look !== 'entrance') k.box(w / 2, head - 0.09, -0.03, w + 0.04, 0.18, 0.23, copper)
  if (look === 'narthex' && side !== 'n') {
    quad(k, 0, w, base, 0.02, 0, concrete)
    lights(k, 0, w, 0.02, cap, { pitch: 1.13, frame: oak, glass: 'glass:#394345' })
    k.box(w / 2, 2.29, 0.05, w, 0.09, 0.125, oak)
    return
  }
  if (look !== 'arm' || w < 5) {
    panel(k, 0, w, base, look === 'arm' || look === 'entrance' ? head : cap, 0, brick)
    return
  }
  // Two deeply set coloured slits per arm. Tints suggest the daylight
  // colours recorded by the Society without attempting the glass design.
  panel(k, 0, w, base, 0.32, 0, brick)
  const slots = [0.41, w - 0.41]
  for (const [a, b] of [
    [0, 0.25],
    [0.57, w - 0.57],
    [w - 0.25, w],
  ])
    panel(k, a, b, 0.32, cap, 0, brick)
  const tints = ['#384e78', '#786383', '#b49047', '#476457']
  for (const [i, x] of slots.entries()) {
    for (const j of [-1, 1])
      k.at(x + j * 0.16, 0, -0.06, (-j * Math.PI) / 2, () => panel(k, -0.06, 0.06, 0.32, cap, 0, brick))
    k.box(x, 0.32, -0.055, 0.32, 0.028, 0.12, flashing)
    if (side === 'n' && i === 1) {
      // A dark exterior with a loose network of lead lines. The pattern is indicative.
      quad(k, x - 0.16, x + 0.16, 0.32, cap, -0.12, 'glass:#344348')
      const pitch = (cap - 0.32) / 29
      for (let j = 0; j < 29; j++) {
        const y = 0.32 + pitch * j
        stroke(k, x - 0.16, y, x + 0.16, y + 0.054 * Math.cos(j), -0.113, 0.009, '#92978d')
        for (const s of [-1, 1])
          stroke(
            k,
            x + s * (0.083 + 0.06 * Math.sin(j)),
            y,
            x + s * (0.083 + 0.06 * Math.sin(j + 1)),
            y + pitch,
            -0.111,
            0.009,
            '#878e8f'
          )
      }
      continue
    }
    for (let j = 0; j < 5; j++) {
      const h = (cap - 0.32) / 5
      quad(k, x - 0.16, x + 0.16, 0.32 + h * j, 0.32 + h * (j + 1), -0.12, 'glass:' + tints[(2 * i + j) % 4])
      k.box(x, 0.32 + h * j, -0.1, 0.32, 0.043, 0.065, seam)
    }
  }
}

const model: BuildingDetail = {
  id: 'w148247831',
  name: 'The Chapel at Churchill College',
  // w148248070 is a private college path. Keep this as a review view
  // and share the visitor approach at the Porters’ Lodge.
  partOf: 'w148247738',
  view: [-1394.6, -1162.5, -1401.9, -1146.1, 3.5],
  wall: brick.tint,
  roof: copper,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 20) return false
    shell(
      k,
      site,
      grid,
      [
        { at: [3.5, 0, 17.25, 13.75], top, roof: copper },
        { at: [7.55, -1.1, 13.5, 0], top, look: 'arm', roof: copper },
        { at: [7.55, 13.75, 13.5, 14.65], top, look: 'arm', roof: copper },
        { at: [17.25, 3.7, 19.3, 9.65], top, look: 'arm', roof: copper },
        { at: [3.4, 3.7, 3.5, 9.65], top, look: 'arm', roof: copper },
        { at: [0, 0, 3.4, 13.75], top: 2.95, look: 'narthex', roof: copper },
        { at: [3.4, 0, 3.5, 3.7], top: 2.95, look: 'narthex', roof: copper },
        { at: [3.4, 9.65, 3.5, 13.75], top: 2.95, look: 'narthex', roof: copper },
        { at: [3.4, -0.69, 7.55, 0], top, look: 'entrance', roof: copper },
      ],
      (wall, base) => elevation(k, wall, base)
    )
    within(k, grid, () => {
      crossing(k)
      k.at(doorway, 0, 0, Math.PI, () => {
        portico(k)
        if (k.scope === 'district') garden(k)
      })
      for (let i = 0; i < 4; i++) k.at(10.525, 0, 6.675, (i * Math.PI) / 2, () => lantern(k))
    })
    return true
  },
}
export default model
