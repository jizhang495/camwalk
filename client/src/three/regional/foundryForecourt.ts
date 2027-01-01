import { rng } from '../../art/pixel'
import { rigid, type Kit } from '../kit'
import { clump as grass, foliage, leafCard, leafSprays, leafyShrub } from '../plants'
import { clump, stone } from './camFoundry'
import { coat } from './homeFinish'
import { toLocal, type Frame } from './homePlan'
import { foundryBeds as edges } from './millVineryEdges'
import { block, deck } from './millRoadWork'
import { pave } from './placeParts'
import { forecourtTrees } from './places/plans/foundryCourt'

// John Sutton, 4 August 2019, https://www.geograph.org.uk/photo/6227977.
// A four-part casting with slots running in from each edge to a round soil pit.
function grille(k: Kit, random: ReturnType<typeof rng>) {
  const iron = 'metal:#343739'
  k.box(0, -0.0125, 0, 1.536, 0.02, 1.536, 'honedStone:#beb89d')
  for (let i = 0; i < 4; i++)
    k.at(0, 0, 0, (i * Math.PI) / 2, () => {
      // Align the shared grate's diagonal slots perpendicular to this edge.
      k.tri([-0.7, 0, 0.7], [0.7, 0, 0.7], [0, 0, 0], 'grate:#474946', [
        [-0.7, -0.44],
        [-0.7, 0.96],
        [0, 0],
      ])
      k.box(0, -0.004, 0.7, 1.43, 0.014, 0.033, iron)
      k.box(0.35, -0.002, 0.35, 0.99, 0.012, 0.024, iron, 0, -Math.PI / 4)
    })
  k.cyl(0, -0.001, 0, 0.305, 0.305, 0.014, iron, 24)
  k.cyl(0, 0.004, 0, 0.283, 0.283, 0.012, 'looseGravel:#493624', 24)
  // Loose leaves lie in the recess around the trunk.
  const litter = ['#8b6e44', '#b69758', '#6a5b32', '#5a3d26']
  for (let i = 0; i < 28; i++)
    k.at(0, 0, 0, random(6.28), () => {
      const r = 0.065 + random(0.185)
      k.tri([r, 0.012, -0.035], [r - 0.021, 0.017, 0.03], [r + 0.019, 0.028, 0.018], litter[i % 4])
    })
}

/** Open iron rail on the mosque side, turning into upright boards at the back. */
function boundary(k: Kit) {
  const { rail, screen, seat } = edges
  const iron = 'enamel:#302d2b'
  const x = (rail.u[0] + rail.u[1]) / 2
  const [start, end] = rail.v
  const panels = 8
  const width = (end - start) / panels
  for (let i = 0; i <= panels; i++) {
    const z = -(start + i * width)
    k.box(x, rail.high / 2 - 0.04, z, 0.09, rail.high + 0.1, 0.07, iron)
    if (i === panels) break
    for (const y of [0.12, rail.high - 0.7, rail.high - 0.02])
      k.box(x, y, z - width / 2, 0.044, 0.04, width, iron)
    for (let j = 1; j < 18; j++)
      k.box(x, rail.high / 2 + 0.05, z - (j * width) / 18, 0.026, rail.high - 0.12, 0.018, iron)
  }
  const [a, b] = screen.u
  const boards = Math.round((b - a) / 0.19)
  const weathered = ['#615c56', '#756e68', '#6a645e', '#595552', '#736e6a']
  for (let i = 0; i < boards; i++)
    k.box(
      a + ((i + 0.5) * (b - a)) / boards,
      screen.high / 2 - 0.04,
      -screen.v[0] - 0.02,
      0.135,
      screen.high + 0.08,
      0.04,
      weathered[i % weathered.length]
    )
  for (const h of [0.3, 1.25, 2.18]) k.box((a + b) / 2, h, -screen.v[1] + 0.03, b - a, 0.09, 0.06, '#65574c')
  // The seat seen across the planting. Simplified profile of one of the cast
  // concrete benches, https://capturingcambridge.org/mill-road-area/mill-road/the-cam-foundry/
  const u = (seat.u[0] + seat.u[1]) / 2
  const z = -(seat.v[0] + seat.v[1]) / 2
  k.box(u, seat.high - 0.14, z, seat.u[1] - seat.u[0], 0.28, seat.v[1] - seat.v[0], 'castConcrete:#968f81')
  k.box(u, 0.06, z, seat.u[1] - seat.u[0] - 0.35, 0.33, 0.36, 'castConcrete:#87827a')
}

// The two rust-coloured planters flanking the mosque drive, and the green
// enclosure on its concrete skids. The position of the box is estimated.
// https://www.geograph.org.uk/photo/6755407 (John Sutton, 16 February 2021)
// https://www.geograph.org.uk/photo/6923018 (N Chadwick, 3 October 2020)
function drive(k: Kit) {
  const random = rng(6755407)
  const rust = 'metal:#764b33'
  const greens = ['#566332', '#445c38', '#6a753e'].map(foliage)
  for (const { u, v, high } of edges.planters) {
    const x = (u[0] + u[1]) / 2,
      z = -(v[0] + v[1]) / 2
    const w = u[1] - u[0],
      d = v[1] - v[0]
    rigid(k, k.ground(x, z), () => {
      k.box(x, 0.07, z, w - 0.1, 0.24, d - 0.12, '#3b3029')
      for (const s of [-1, 1]) {
        k.box(x + (s * (w - 0.03)) / 2, (high + 0.065) / 2, z, 0.03, high - 0.065, d, rust)
        k.box(x, (high + 0.065) / 2, z + (s * (d - 0.03)) / 2, w - 0.06, high - 0.065, 0.03, rust)
      }
      deck(k, ...u, ...v, high - 0.052, '#45382f')
      for (let t = v[0] + 0.32, i = 0; t < v[1] - 0.1; t += 0.42, i++) {
        leafyShrub(k, [x + random(0.12) - 0.06, high - 0.07, -t], 0.64, 0.24 + random(0.39), greens[i % 3], {
          seed: t,
          cards: 22,
        })
        if (i % 2)
          grass(k, [x, high - 0.04, -t], 0.55 + random(0.18), 0.46, '#7a6a56', {
            seed: i,
            spikes: true,
            cards: 6,
          })
      }
    })
  }
  enclosure(k)
}

function enclosure(k: Kit) {
  const { u, v, high } = edges.box
  const x = (u[0] + u[1]) / 2,
    z = -(v[0] + v[1]) / 2
  const w = u[1] - u[0],
    d = v[1] - v[0]
  const green = 'enamel:#1e493c',
    lip = 'enamel:#335d4d'
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, 0, () => {
      const eaves = high - 0.11
      k.box(0, (eaves + 0.13) / 2, 0, w, eaves - 0.13, d, green)
      for (const s of [-1, 1]) {
        k.box((s * w) / 4, 0.04, 0, w / 2 - 0.055, 0.18, d + 0.07, 'castConcrete:#ada88f')
        k.tri(
          [(-s * w) / 2, eaves, (s * d) / 2],
          [(s * w) / 2, eaves, (s * d) / 2],
          [0, high, (s * d) / 2],
          green
        )
        k.box(
          (s * w) / 4,
          high - 0.055,
          0,
          Math.hypot(w / 2, 0.11) + 0.021,
          0.024,
          d + 0.02,
          lip,
          0,
          0,
          -s * Math.atan2(0.11, w / 2)
        )
      }
      // Recessed hatch and small blue plate on the side facing the park.
      const side = w / 2 + 0.006
      const seam = '#152e24'
      k.box(side, 0.43, -0.33, 0.018, 0.023, 0.84, seam)
      k.box(side, 0.64, 0.09, 0.018, 0.43, 0.023, seam)
      k.box(side, 1.19, 0.36, 0.02, 0.18, 0.28, 'enamel:#375e91')
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 12,
          b = ((i + 1) * Math.PI) / 12
        k.rod(
          side,
          0.85 + 0.28 * Math.sin(a),
          -0.75 + 0.84 * Math.cos(a),
          side,
          0.85 + 0.28 * Math.sin(b),
          -0.75 + 0.84 * Math.cos(b),
          0.012,
          seam,
          4
        )
        k.rod(
          -0.37 + 0.71 * Math.cos(a),
          0.24 + 0.94 * Math.sin(a),
          d / 2 + 0.006,
          -0.37 + 0.71 * Math.cos(b),
          0.24 + 0.94 * Math.sin(b),
          d / 2 + 0.006,
          0.013,
          lip,
          4
        )
      }
    })
  )
}

// The photographed crowns narrow towards the trunk below the branching
// point. Let the shared trees supply the limbs and moving upper tips.
function sprays(k: Kit, x: number, z: number, height: number, spread: number) {
  const leaves = foliage('#50763f')
  const random = rng(x * 31)
  for (let i = 0; i < 126; i++) {
    const t = i / 126,
      turn = 2.4 * i + random(0.34)
    const c = Math.cos(turn),
      s = Math.sin(turn)
    const y = 1.56 + (height - 2.18) * t + random(0.14)
    const reach = spread * (0.1 + 0.22 * Math.sin(Math.PI * t * 0.85)) * (0.7 + random(0.36))
    const rise = 0.27 + random(0.29)
    const twist = turn + random(1.6) - 0.8
    const tilt = random(0.15) - 0.075
    leafCard(
      k,
      (across, along) => [
        x + c * (0.1 + along * reach) - Math.sin(twist) * across * 0.1,
        y + rise * along + tilt * across,
        z + s * (0.1 + along * reach) + Math.cos(twist) * across * 0.1,
      ],
      leaves.tints[i % leaves.tints.length],
      [0.78, 1.14]
    )
  }
}

/** Raised brick beds and flagged paths between the drive and the mosque. */
export function foundryForecourt(k: Kit, frame: Frame) {
  const random = rng(23)
  // The diagonal flags meet Mill Road and follow the east kerb at the
  // bend between the mosque drive w674380817 and ramp w905029971.
  pave(
    k,
    [
      [-8.25, 0],
      [7.3, 0],
      [7.3, 25.84],
      [-7.64, 25.84],
      [-7.64, 21.36],
    ],
    -0.012,
    'flags:#d8dac8',
    ([x, z]) => [(x + z) * Math.SQRT1_2, (z - x) * Math.SQRT1_2]
  )
  deck(k, -7.23, 7.3, -23.06, -22.96, -0.005, 'castConcrete:#93937d')
  deck(k, -7.23, 7.3, -22.96, -22.94, -0.005, '#5d554e')
  const leaves = foliage('#416630')
  for (const [x, z, height, spread] of forecourtTrees) {
    const [u, v] = toLocal(frame, [x, z])
    rigid(k, k.ground(u, -v), () => {
      k.at(u, 0, -v, 0, () => grille(k, random))
      sprays(k, u, -v, height, spread)
    })
  }
  boundary(k)
  drive(k)
  const brick = coat('gault:#c1b39b:#988878:0.42')
  for (const { u, v } of edges.beds) {
    const high = 0.31
    const [w, d] = [u[1] - u[0], v[1] - v[0]]
    const mid = [(u[0] + u[1]) / 2, (v[0] + v[1]) / 2]
    rigid(k, k.ground(mid[0], -mid[1]), () => {
      block(k, [...u, ...v], -0.3, high - 0.06, brick)
      deck(k, ...u, ...v, high - 0.1, '#4d4336')
      // Short slabs of pale coping project slightly over the brick face.
      for (const s of [-1, 1]) {
        const across = Math.ceil(w / 1.6),
          back = Math.ceil((d - 0.6) / 1.6)
        for (let i = 0; i < across; i++)
          k.box(
            u[0] + ((i + 0.5) * w) / across,
            high - 0.03,
            -(mid[1] + s * (d / 2 - 0.13)),
            w / across,
            0.07,
            0.32,
            stone
          )
        for (let i = 0; i < back; i++)
          k.box(
            mid[0] + s * (w / 2 - 0.13),
            high - 0.03,
            -(v[0] + 0.29 + ((i + 0.5) * (d - 0.58)) / back),
            0.32,
            0.07,
            (d - 0.58) / back,
            stone
          )
      }
      // Low leaves and grass spikes leave a view across to the screen.
      for (let x = u[0] + 0.6; x < u[1] - 0.4; x += 0.72)
        for (let y = v[0] + 0.6; y < v[1] - 0.4; y += 0.72) {
          clump(k, random, x, high - 0.12, -y, 0.42 + random(0.21))
          if (random() < 0.5)
            grass(k, [x, high - 0.11, -y], 0.37 + random(0.5), 0.5, '#76854d', {
              seed: random(6),
              spikes: random() < 0.35,
              cards: 7,
            })
        }
      for (const x of [u[0] + 0.46, u[1] - 0.46])
        for (const y of [v[0] + 0.46, v[1] - 0.46]) {
          k.cyl(x, 0.54, -y, 0.083, 0.083, 0.7, 'enamel:#4f5b64', 10)
          k.cyl(x, 0.94, -y, 0.067, 0.082, 0.1, 'glass:#89999e', 10)
          k.ball(x, 1, -y, 0.09, 0.067, 0.09, 'enamel:#58656e')
        }
      for (let x = u[0] + 0.84; x < u[1] - 0.6; x += 0.96)
        leafyShrub(k, [x, 0.2, -v[0] - 0.72], 1.08, 0.42 + random(0.27), leaves, { seed: x, cards: 21 })
      if (v[0] > -10) {
        const x = mid[0] - 0.62
        leafyShrub(k, [x, 0.2, -mid[1]], 1.64, 2.25, foliage('#608137'), { seed: u[0], cards: 124 })
        for (let i = 0; i < 4; i++) {
          const tip = x + random(1.06) - 0.53
          const y = 1.85 + i * 0.33
          k.rod(x, 1.24, -mid[1], tip, y, -mid[1], 0.014, '#62503c', 4)
          leafSprays(k, [tip, y, -mid[1]], 0.58, leaves, random, 34)
        }
      }
    })
  }
}
