import type { Feature, Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { parkBin, shelter } from '../coleridgeRoadParts'
import { bench } from '../kiteFurniture'
import { bollard, column, signal } from '../madingleyFurniture'
import { blisters, part, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { onPlot } from '../millRoadWork'
import { glazed, houseDoor, pitched, sheet, stack, type P3 } from '../placeParts'
import { paintYard, stand, yellow } from '../yardParts'
import { offset } from '../yardPlan'
import {
  alongFields,
  angle,
  bin,
  button,
  columns,
  crossing,
  ditton,
  dittonWalk,
  fields,
  lane,
  laneYaw,
  noses,
  pole,
  seat,
  seatYaw,
  signals,
  stone,
  stop,
  stopYaw,
  yard,
} from './plans/barnwellFrontages'

// Mike W Hallett, 21 August 2023, Geograph 7577192. The worn end of
// the two-mile stone has no legible inscription in the approach view.
// The height, taper and spacing from the galvanised post are estimates.
function milestone(k: Kit) {
  stand(k, stone, angle, () => {
    const corners: Vec2[] = [
      [-0.195, 0.137],
      [-0.137, 0.202],
      [0.174, 0.182],
      [0.213, 0.108],
      [0.185, -0.156],
      [0.116, -0.182],
      [-0.162, -0.171],
      [-0.203, -0.132],
    ]
    const ring = (y: number, r: number) =>
      corners.map(([x, z], i): P3 => [x * r, y + 0.016 * Math.cos(i * 3 + y), z * r])
    let base = ring(-0.034, 1.14)
    for (const [y, r, finish] of [
      [0.227, 1.051, 'plaster:#b68c68'],
      [0.605, 0.966, 'plaster:#c1bfb2'],
      [0.732, 0.822, 'plaster:#b3b2ac'],
      [0.795, 0.592, 'plaster:#a29e90'],
    ] as [number, number, string][]) {
      const edge = ring(y, r)
      for (let i = 0; i < edge.length; i++) {
        const j = (i + 1) % edge.length
        sheet(k, [base[i], base[j], edge[j], edge[i]], finish)
      }
      base = edge
    }
    sheet(k, base, 'plaster:#a8a599')
  })
  stand(k, pole, angle, () => {
    const zinc = 'metal:#bec5c4'
    k.cyl(0, 0.671, 0, 0.111, 0.115, 1.496, zinc, 10)
    k.cyl(0, 3.312, 0, 0.071, 0.085, 4.09, zinc, 9)
    k.cyl(0, 0.204, 0, 0.119, 0.122, 0.413, '#302e2c', 10)
    for (const h of [1.33, 1.684]) k.cyl(0, h, 0, 0.093, 0.097, 0.059, '#393633', 9)
  })
}

function fieldCrossing(k: Kit) {
  const white = 'marking:#ddd9cc'
  for (const s of [-1, 1]) {
    // Two rows of studs, two opposing stop lines and the approach zigzags.
    const bar = button + 2.64 * s
    const edge = button + 1.336 * s
    stripe(k, [alongFields(bar, 0), alongFields(bar, 3.84 * s)], 0, 0.188, white)
    stripe(k, [alongFields(edge, -3.93), alongFields(edge, 3.93)], 0, 0.105, white, 0.102, 0.472)
    for (const side of [-1, 1]) {
      const line: Vec2[] = []
      for (let i = 0; i <= 9; i++)
        line.push(alongFields(bar + s * (0.62 + i * 2.05), side * (i % 2 ? 3.04 : 3.52)))
      stripe(k, line, 0, 0.095, white)
    }
    blisters(
      k,
      alongFields(button - 1.33, s * 4.08),
      alongFields(button + 1.33, s * 4.08),
      s * 0.816,
      'tactile:#bb8370'
    )
  }
  // Short parking bay beyond the milestone on the south side.
  stripe(k, part(fields, 65.73, 91.85), 2.34, 0.103, white)
}

function abbeyCrossings(k: Kit) {
  // Both halves of the island at Ditton Walk. A flush strip carries the
  // crossing and leaves space for a bicycle between the bollards.
  for (const [a, b] of [
    [0.481, 2.29],
    [4.81, 6.65],
  ]) {
    const line = part(dittonWalk, a, b)
    strip(k, line, -0.48, 0.48, 0.021, 0.021, 'pavement:#c2bdaf')
    strip(k, line, -0.342, 0.342, 0.024, 0.024, 'asphalt:#acab9f')
  }
  for (const [at, turn] of noses) bollard(k, ...at, turn)
  for (const t of [-1, 1]) {
    const a = offset(dittonWalk, 2.524, t * 3.62),
      b = offset(dittonWalk, 4.666, t * 3.62)
    blisters(k, a, b, t * 0.77, 'tactile:#d3ae7c')
  }
  // The signalled crossing links the Newmarket Road cycleway to Coldham's
  // Common. Keep both mapped access points open.
  for (const s of [-1, 1]) {
    const r = 1.561 * s
    stripe(k, part(crossing, 2.114, 10.467), r, 0.114, 'marking:#dad7ce', 0.135, 0.493)
    stripe(
      k,
      part(crossing, s === 1 ? 2.114 : 6.31, s === 1 ? 6.31 : 10.467),
      2.67 * s,
      0.199,
      'marking:#e1ded6'
    )
    const z = s > 0 ? 1.985 : 10.66
    blisters(k, offset(crossing, z, -1.368), offset(crossing, z, 1.368), s > 0 ? -0.735 : 0.735)
  }
}

// The 2024 photograph of the forecourt shows white render and a dark
// door. Estimate the upper lights and the common hip from the older view
// across the crossing. Keep the homes private.
// https://commons.wikimedia.org/?curid=179261762
// https://www.geograph.org.uk/photo/1461065
function pair(k: Kit, site: Feature) {
  const left = site.id === 'w169740929'
  const a: Vec2 = left ? [2661.4, -1019.3] : [2667.3, -1017.1]
  const b: Vec2 = left ? [2667.3, -1017.1] : [2673.3, -1014.9]
  const w = Math.hypot(b[0] - a[0], b[1] - a[1]),
    d = 7.786
  const dark = 'enamel:#272c30',
    white = left ? 'render:#e3e2db' : 'render:#ece8e0'
  const across = (x: number) => (left ? x : w - x)
  onPlot(k, site, a, b, ({ foot, floor }) => {
    const low = Math.min(foot([0, 0], [w, 0]), foot([0, d], [w, d]))
    k.box(w / 2, (5.487 + low) / 2, -d / 2, w, 5.487 - low, d, white)
    k.box(w / 2, 0.088, 0.027, w, 0.174, 0.071, dark)
    k.at(w / 2, 0, -d / 2, 0, () =>
      pitched(k, {
        w: w / 2,
        d: d / 2,
        eaves: 5.484,
        ridge: 8.418,
        hips: left ? [2.478, 0] : [0, 2.478],
        finish: 'plainClay:#6f5240',
        wall: white,
        over: 0.189,
        verge: 0.012,
        trim: dark,
      })
    )
    houseDoor(k, across(1.133), floor(across(1.133)), dark, dark)
    const x = across(3.928)
    for (const y of [0.604, 3.277]) {
      glazed(k, x, y, 2.825, 1.705, { frame: dark, glass: 'glass:#6b787d', lights: 1 })
      const u = across(4.728)
      k.box(u, y + 0.856, 0.043, 0.078, 1.665, 0.072, dark)
      k.box(across(5.03), y + 1.246, 0.049, 0.597, 0.069, 0.062, dark)
    }
    glazed(k, across(1.242), 3.328, 1.118, 1.53, { frame: dark, lights: 2 })
    k.box(w / 2, 2.562, 0.018, w, 0.096, 0.138, white)
    k.box(across(0.065), 2.687, 0.111, 0.081, 5.379, 0.083, dark)
    if (left) {
      k.box(w - 0.059, 2.686, 0.096, 0.082, 5.403, 0.103, dark)
      stack(k, w - 0.02, -4.062, 7.398, 8.804, 'stock:#dbc8a8', 3)
    }
    k.at(left ? 0 : w, 0, -4.733, left ? -Math.PI / 2 : Math.PI / 2, () => {
      for (const y of [1.174, 3.731]) glazed(k, 0, y, 1.269, 1.069, { frame: dark, lights: 2 })
    })
    k.at(w / 2, 0, -d, Math.PI, () => {
      for (const u of [-1.548, 1.553])
        for (const y of [0.82, 3.32]) glazed(k, u, y, 1.827, 1.444, { frame: dark, lights: 2 })
    })
  })
}

const place: Place = {
  homes: { w169740929: pair, w430080443: pair },
  *paint(k) {
    yield* paintYard(k, yard)
    terrain(k, () => {
      for (const [p, a] of columns) column(k, ...p, a)
      for (const [p, a] of signals) signal(k, ...p, a)
    })
    yield
    // The small blue sign on the column in Alan Murray-Rust's December
    // 2019 view of the Round House. Leave off seasonal decorations.
    stand(k, columns[0][0], 1.22, () => {
      k.cyl(0, 2.073, 0.099, 0.189, 0.189, 0.043, '#e9ece3', 16, Math.PI / 2)
      k.cyl(0, 2.073, 0.131, 0.172, 0.172, 0.025, 'enamel:#28588d', 16, Math.PI / 2)
      const ink = '#ede8df'
      // Pedestrian above a bicycle on the small shared-use disc.
      k.cyl(-0.012, 2.198, 0.148, 0.016, 0.016, 0.008, ink, 7, Math.PI / 2)
      k.box(-0.009, 2.152, 0.149, 0.023, 0.056, 0.008, ink, 0, 0, 0.14)
      for (const s of [-1, 1]) {
        k.box(-0.008 + s * 0.017, 2.108, 0.149, 0.014, 0.061, 0.008, ink, 0, 0, s * 0.49)
        k.box(-0.008 + s * 0.028, 2.15, 0.149, 0.014, 0.054, 0.008, ink, 0, 0, s * 0.856)
        k.cyl(s * 0.058, 2.0, 0.149, 0.035, 0.035, 0.009, ink, 10, Math.PI / 2)
        k.cyl(s * 0.058, 2.0, 0.155, 0.024, 0.024, 0.005, '#28588d', 10, Math.PI / 2)
      }
      k.box(0, 2.033, 0.158, 0.103, 0.011, 0.007, ink)
      k.box(-0.042, 2.026, 0.158, 0.011, 0.069, 0.007, ink, 0, 0, -0.474)
      k.box(0.041, 2.026, 0.158, 0.011, 0.069, 0.007, ink, 0, 0, 0.474)
    })
    terrain(k, () => abbeyCrossings(k))
    bench(k, seat, seatYaw, 1.584)
    yield
    // The mapped westbound Ditton Walk stop has a shelter, seat, flag and
    // bin. Estimate the pad from the kerb and the width of the eastbound bay.
    shelter(k, stop, stopYaw)
    parkBin(k, bin, stopYaw)
    terrain(k, () => {
      const bay = part(ditton, 20.27, 50.81)
      stripe(k, bay, 3.833, 0.211, yellow)
      stripe(k, bay, 1.437, 0.113, yellow, 0.991, 0.871)
      for (const d of [20.27, 50.81])
        stripe(k, [offset(ditton, d, 1.413), offset(ditton, d, 3.877)], 0, 0.128, yellow, 0.721, 0.491)
    })
    yield
    terrain(k, () => fieldCrossing(k))
    milestone(k)
    // Tiger, 28 May 2020, Geograph 6488797. Keep the three-word
    // spelling on the plate and the existing mapped name on the lane.
    stand(k, lane, laneYaw, () => {
      const iron = 'enamel:#232928'
      for (const h of [0.26, 1.056]) k.box(0, h, -0.165, 1.815, 0.114, 0.063, 'weatheredOak:#997c54')
      for (let i = -6; i <= 6; i++) {
        const x = i * 0.141,
          tint = i % 2 ? 'weatheredOak:#ceb783' : 'weatheredOak:#c5ae83'
        k.box(x, 0.666, -0.112, 0.093, 1.249, 0.046, tint)
        k.box(x, 1.294, -0.112, 0.069, 0.035, 0.044, tint)
      }
      for (const x of [-0.559, 0.559]) {
        k.box(x, 0.529, 0, 0.056, 1.166, 0.059, iron)
        k.box(x, 1.112, 0, 0.061, 0.035, 0.062, iron)
      }
      k.box(0, 1.005, 0, 1.112, 0.159, 0.05, iron)
      k.sign(0, 1.005, 0.031, 1.061, 0.121, 'CUT THROAT LANE', '#eff0e8', '#171e21', 0, {
        font: 'Georgia,serif',
        height: 0.76,
        border: false,
      })
    })
  },
}
export default place
