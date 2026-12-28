import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { pavementEdge } from '../pavementEdge'
import { beacon } from './parkerFurniture'

// The zebra opposite Ditchburn Place. Hugh Venables, 30 May 2017, shows
// the south beacon, salmon paving, bars and zigzags beside Nos 94–96.
// https://www.geograph.org.uk/photo/5419370
// The residents' 2022 response still identifies the zebra here (point M).
// https://www.sopra.org.uk/580/mill-road-consultation/
// Estimate its axis at the bend in w1530338643. Both approaches use the
// same road mitre. Beacon offsets, kerb drops and paint lengths are estimates.
type Point = [number, number, number]
type Sample = (t: number, r: number, y: number) => Point
const white = 'marking:#b9b4a3',
  worn = 'marking:#948f83'

export function millCrossing(k: Kit, point: Sample, half: number, start: number, d: number, arm: 1 | -1) {
  // s runs outwards from the crossing on either arm. Positive offsets
  // always face the shops. Stay short of the return onto Tenison Road.
  const at = (s: number, r: number, y: number) => point(arm === 1 ? s / d : 1 - s / d, r, y)
  function paint(a: number, b: number, r: number, w: number, drift = 0, tint = white) {
    const h = -0.001
    const p = at(a, r - w / 2, h),
      q = at(a, r + w / 2, h),
      u = at(b, r + drift + w / 2, h),
      v = at(b, r + drift - w / 2, h)
    k.tri(p, arm > 0 ? q : v, u, tint)
    k.tri(p, u, arm > 0 ? v : q, tint)
  }
  // The photographed paint is scuffed in the direction of traffic.
  // Divide the bars at tyre tracks, without stacking coplanar decals.
  for (let i = -2; i <= 2; i++) {
    const r = i * 1.16,
      track = r + Math.sin(i * 2.2) * 0.13,
      left = r - 0.26,
      right = r + 0.26
    paint(0, 1.57, (left + track - 0.055) / 2, track - 0.055 - left)
    paint(0, 1.57, (right + track + 0.068) / 2, right - track - 0.068)
    paint(0, 1.57, track - 0.02, 0.07, 0, worn)
    // Short losses in the centre of each worn streak expose the asphalt.
    const chip = 0.7 + 0.45 * Math.sin(arm * 17 + i * 13)
    paint(0, chip, track + 0.0415, 0.053, 0, white)
    paint(chip + 0.24, 1.57, track + 0.0415, 0.053, 0, worn)
  }
  for (let i = -5; i <= 5; i++) paint(1.645, 1.745, i * 0.51, 0.1)
  for (const r of [0.48, 1.46, 2.44]) paint(2.47, 2.68, arm * r, 0.54)
  for (const r of [0, half - 0.49, -half + 0.49])
    for (let i = 0; i < 8; i++) {
      const x = 2.96 + i * 1.84,
        offset = i % 2 ? 0.162 : -0.162
      paint(x, x + 1.7, r + offset, 0.082, -2 * offset, i % 3 === 1 ? worn : white)
    }
  // Resume the ordinary six-metre centre dashes at the same stations
  // as the next segment, including any dash split by the tile boundary.
  const first = Math.floor((start - 1.86) / 6) * 6 + 1.86 - start
  for (let x = first; x < d; x += 6) {
    const s = arm === 1 ? x : d - x - 1.985,
      a = Math.max(17.67, s),
      b = Math.min(s + 1.985, d)
    if (b > a) paint(a, b, 0, 0.11, 0, 'marking:#d9d7c7')
  }

  // Distances from the axis to the shop walls projected at their party
  // lines. Carry the same slab courses across the narrow private aprons.
  const shops =
    arm > 0
      ? [
          [6.18, 5.45],
          [12, 5.36],
          [18.2, 5.12],
        ]
      : [
          [6.23, 5.83],
          [12.38, 5.7],
          [18.77, 5.73],
          [23.3, 5.53],
        ]
  const end = shops[shops.length - 1][0]
  for (const side of [-1, 1]) {
    const back = (r: number) => (side > 0 ? r : half + 1.88)
    const stations = [[0, 5.7], [1.61, 5.7], [2.97, 5.7], ...shops]
    const level = (s: number) => (s <= 1.61 || s === end ? -0.005 : 0.018)
    for (let i = 1; i < stations.length; i++) {
      const [a, left] = stations[i - 1],
        [b, right] = stations[i]
      const p = (s: number, r: number) => at(s, side * r, level(s))
      const lipA = p(a, half),
        lipB = p(b, half)
      const capA = p(a, half + 0.185),
        capB = p(b, half + 0.185)
      const rearA = p(a, back(left)),
        rearB = p(b, back(right))
      const forward = arm * side > 0
      function strip(
        l: Point,
        r: Point,
        u: Point,
        v: Point,
        finish: string,
        l0: Vec2,
        r0: Vec2,
        u0: Vec2,
        v0: Vec2
      ) {
        k.tri(l, forward ? r : v, u, finish, [l0, forward ? r0 : v0, u0])
        k.tri(l, u, forward ? v : r, finish, [l0, u0, forward ? v0 : r0])
      }
      // One continuous stone course unfolds over the vertical face.
      const x = arm * a,
        y = arm * b
      const h = 0.22 + level(a),
        j = 0.22 + level(b)
      strip(lipA, capA, capB, lipB, 'stone:#b4ab9c', [x, h], [x, h + 0.185], [y, j + 0.185], [y, j])
      const lowA = at(a, half * side, -0.038),
        lowB = at(b, half * side, -0.038)
      if (forward) k.groundWall(lowA, lipA, lipB, lowB, 'stone:#74695d', [x, y, 0.22])
      else k.groundWall(lowB, lipB, lipA, lowA, 'stone:#74695d', [y, x, 0.22])
      // The first joint of the 580 mm slab scan is 21 mm in from the edge.
      const course = (r: number) => (back(r) - half - 0.185) * 1.12 - 0.021
      strip(
        capA,
        rearA,
        rearB,
        capB,
        'pavement:#c8b9a5',
        [x, -0.021],
        [x, course(left)],
        [y, course(right)],
        [y, -0.021]
      )
      pavementEdge(k, rearA, rearB)
      if (i === stations.length - 1) pavementEdge(k, lipB, rearB)
    }
    // 400 mm tactile slabs with six rows of blisters per tile, in line
    // with the kerb. Leave the supporting pavement exposed in the joints.
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 4; i++) {
        const s = 0.4 * i + 0.004,
          r = side * (half + 0.4 + row * 0.4)
        const p = at(s, r - 0.196, 0),
          q = at(s, r + 0.196, 0),
          u = at(s + 0.392, r + 0.196, 0),
          v = at(s + 0.392, r - 0.196, 0)
        const tile = (i + row * 3) % 4 === 1 ? 'tactile:#b6826e' : 'tactile:#bf8e7d'
        k.tri(p, arm > 0 ? q : v, u, tile, [
          [0, 0],
          [0, 1],
          [1, 1],
        ])
        k.tri(p, u, arm > 0 ? v : q, tile, [
          [0, 0],
          [1, 1],
          [1, 0],
        ])
      }
    paint(17.79, end, side * (half - 0.19), 0.067, 0, 'marking:#c4a15b')
  }
  const [x, , z] = at(1.92, arm * (half + 0.32), 0)
  beacon(k, [x, z], 0)
}
