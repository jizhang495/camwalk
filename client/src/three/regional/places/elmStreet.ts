import type { Vec2 } from '../../../geo'
import { rigid, terrain, type Kit } from '../../kit'
import { leafyShrub } from '../../plants'
import { yawOf } from '../../streetPlan'
import { plainLight } from '../earlStreetParts'
import {
  addition,
  backGate,
  backShrubs,
  backWall,
  bins,
  bollards,
  cars,
  cornerBins,
  cornerWall,
  courtBeds,
  courtFront,
  courtShrubs,
  edgeOut,
  elm,
  fences,
  front,
  gablets,
  gardenShrubs,
  northFrame,
  northWalls,
  outhouse,
  paling,
  pairs,
  path,
  pathLamps,
  pathWall,
  piers,
  stinkpipe,
  westRail,
  yardLine,
  yardWall,
  yew,
  elmPole,
} from '../elmPlan'
import { bush } from '../orchardPlants'
import { bins as drawBins, column, parked, stand, wirePole } from '../parkerFurniture'
import { noWaiting } from '../yardParts'
import { brick, gable, railings } from '../parkerParts'
import { opening } from '../../blocks/botolphMasonry'
import type { Place } from '../placePainters'
import { along, boardFence, gardenWall, pave } from '../placeParts'
import { slope } from '../wesleyCourt'

// Elm Street and the footpath of Orchard Street. The photographs stand in elmPlan.ts.
// Planting between the seen gardens is an estimate.
const garden = 'stock:#b5b0a4',
  pale = 'stock:#c6c4b8',
  cap = 'stock:#8f8770',
  gravel = 'aggregate:#cdb68f',
  tarmac = 'asphalt:#c6c1b7',
  leaf = {
    laurel: ['#4e6f3a', '#5d8045', '#43602f'],
    light: ['#7d9c50', '#8fae62', '#6d8c46'],
    ivy: ['#5c7a44', '#6f8d55', '#4a6638', '#8fa572'],
    silver: ['#93a07f', '#a5b193', '#7f8e6b'],
  }

/** Split chestnut pales wired between posts. */
function chestnut(k: Kit, line: Vec2[]) {
  along(k, line, 1.9, (size, i, last) => {
    const n = Math.round(size / 0.095)
    for (let j = 0; j < n; j++)
      k.box(
        ((j + 0.5) / n - 0.5) * size,
        paling.high / 2 + 0.03 + 0.012 * ((j * 7 + i) % 4),
        0,
        0.055,
        paling.high - 0.06,
        0.022,
        ['matte:#9a8b76', 'matte:#8a7b67', 'matte:#a69884'][(j + i) % 3],
        0,
        0,
        0.02 * (((j * 5) % 3) - 1)
      )
    for (const y of [0.24, 0.74]) k.box(0, y, -0.02, size, 0.05, 0.03, 'matte:#85765f')
    for (const x of last ? [-size / 2, size / 2] : [-size / 2])
      k.box(x, 0.5, -0.03, 0.08, 1.05, 0.08, 'matte:#7c6e59')
  })
}

const place: Place = {
  *paint(k) {
    // Front gardens of 1 to 8: gravel stands, brick piers and paling.
    for (const { l, r } of pairs)
      pave(
        k,
        [front(l, 0.05), front(r + 0.3, 0.05), front(r + 0.3, edgeOut(r)), front(l, edgeOut(l))],
        0.012,
        gravel
      )
    for (const [, line] of fences) chestnut(k, line)
    yield
    for (const at of piers)
      stand(k, at, yawOf(front(0, 0), front(1, 0)), () => {
        k.box(0, paling.pier / 2 - 0.1, 0, 0.36, paling.pier + 0.2, 0.36, pale)
        k.box(0, paling.pier + 0.02, 0, 0.42, 0.07, 0.42, cap)
      })
    parked(k, cars)
    drawBins(k, bins)
    for (const [u, out, high, wide, kind] of gardenShrubs) {
      const [x, z] = front(u, out)
      bush(k, x, z, high, wide, leaf[kind])
    }
    yield
    // The great yew, clipped to a dome over the corner wall.
    const [x, z] = yew.at
    rigid(k, k.ground(x, z), () => {
      k.cyl(x, 1, z, 0.26, 0.36, 2.2, 'matte:#6d4f3d', 9)
      for (const a of [0, 1.6, 3.1, 4.7])
        k.rod(x, 1.3, z, x + 1.2 * Math.cos(a), 2.3, z + 1.2 * Math.sin(a), 0.11, 'matte:#6d4f3d', 6)
      k.cyl(x, 2.35, z, yew.wide * 0.4, yew.wide * 0.3, 1, 'foliage:#33502c', 14)
      leafyShrub(
        k,
        [x, 1.95, z],
        yew.wide,
        yew.high - 1.95,
        { core: 'foliage:#365430', tints: ['#416539', '#385a32', '#4c7241', '#2f4d2b'] },
        { sides: 14, size: 0.5, cards: 900 }
      )
    })
    gardenWall(k, cornerWall, 2, garden, cap, 0.24)
    for (const [t, high] of [
      [2.2, 1.1],
      [3.6, 0.9],
    ]) {
      const [a, b] = cornerWall,
        w = Math.hypot(b[0] - a[0], b[1] - a[1])
      const [u, v] = [a[0] + ((b[0] - a[0]) * t) / w, a[1] + ((b[1] - a[1]) * t) / w]
      rigid(k, k.ground(u, v), () =>
        leafyShrub(
          k,
          [u, 1.6, v],
          1.5,
          high,
          { core: 'foliage:#5a7436', tints: leaf.light },
          { size: 0.32, seed: t }
        )
      )
    }
    yield
    // Wall of the yards behind the cottages, with doors and the gables of the outhouses.
    gardenWall(k, yardLine(), yardWall.high, garden, cap, yardWall.deep)
    yield
    for (const [i, s] of gablets.entries()) {
      const [p, q] = [elm.at(s + 1.35, yardWall.out - 0.13), elm.at(s - 1.35, yardWall.out - 0.13)]
      const mid = elm.at(s, yardWall.out)
      rigid(k, k.ground(...mid), () =>
        gable(
          k,
          p,
          q,
          -0.3,
          [
            [0, 2.12],
            [1.35, 2.95],
            [2.7, 2.12],
          ],
          i % 3 ? garden : pale,
          cap
        )
      )
      // The door of the yard beside each outhouse.
      const at = elm.at(s + 2.6, yardWall.out - 0.12)
      stand(k, at, yawOf(p, q), () => {
        k.box(0, 0.98, 0.02, 0.86, 1.96, 0.04, ['#2f3431', '#3b4a44', '#51402f', '#26303c'][i % 4])
        for (let j = -2; j <= 2; j++) k.box(j * 0.16, 0.98, 0.042, 0.012, 1.9, 0.008, '#1b1d1c')
        k.box(0, 2.03, 0.02, 1.1, 0.14, 0.07, cap)
      })
      if (i % 3 === 0) yield
    }
    // Outhouse of No. 13, brown brick with a slate lean-to.
    const [a, b, c, d] = [
      elm.at(outhouse.r, yardWall.out),
      elm.at(outhouse.l, yardWall.out),
      elm.at(outhouse.l, yardWall.out + outhouse.deep),
      elm.at(outhouse.r, yardWall.out + outhouse.deep),
    ]
    rigid(k, k.ground(...a), () => {
      const { low, high, deep } = outhouse,
        red = 'stock:#a59d8d'
      brick(k, a, b, -0.3, low, red)
      gable(
        k,
        d,
        a,
        -0.3,
        [
          [0, high],
          [deep, low],
        ],
        red
      )
      gable(
        k,
        b,
        c,
        -0.3,
        [
          [0, low],
          [deep, high],
        ],
        red
      )
      brick(
        k,
        c,
        d,
        -0.3,
        high,
        red,
        [opening(1.6, 0.9, 1, 2.1, 0.1), opening(3.4, 0.9, 0.05, 2.05, 0.1)],
        (o) => plainLight(k, o)
      )
      slope(
        k,
        'slate:#71849b',
        [a[0], low + 0.05, a[1]],
        [b[0], low + 0.05, b[1]],
        [c[0], high + 0.05, c[1]],
        [d[0], high + 0.05, d[1]]
      )
      k.rod(a[0], low, a[1], b[0], low, b[1], 0.06, 'metal:#2c2b29', 6)
    })
    yield
    // Tarmac from wall to wall along the footpath, and up to the wall of the yards.
    const strip = (a: Vec2[], b: Vec2[], finish = tarmac) =>
      a.slice(1).forEach((q, i) => pave(k, [a[i], q, b[i + 1], b[i]], 0.012, finish))
    const steps = (from: number, to: number, n: number, at: (v: number) => Vec2) =>
      Array.from({ length: n + 1 }, (_, i) => at(from + ((to - from) * i) / n))
    strip(
      steps(4.45, 72, 24, (s) => path.at(s, 0.5)),
      steps(4.45, 72, 24, (s) => path.at(s, 1.12))
    )
    strip(
      steps(3.6, 16.6, 5, (s) => path.at(s, -0.5)),
      steps(0.4, 11, 5, (u) => addition.frame(u, 0.02))
    )
    strip(
      steps(16.6, 65.5, 16, (s) => path.at(s, -0.5)),
      steps(0, 45.35, 16, (u) => courtFront(u, 0))
    )
    strip(
      steps(28, 136.2, 40, (s) => elm.at(s, 1.6)),
      steps(28, 136.2, 40, (s) => elm.at(s, yardWall.out - 0.1))
    )
    // The same tarmac before the garden between those walls and Emmanuel Road
    strip(
      steps(21.1, 28, 3, (s) => elm.at(s, 1.6)),
      steps(21.1, 28, 3, (s) => elm.at(s, yardWall.out - 0.1))
    )
    // Flags to the foot of the yard wall on the north side
    pave(k, [[653.9, -241.7], [655.4, -241.75], [665.4, -236.2], [665, -235.6], [654.5, -240.6]], -0.03, 'pavement:#cbc5b9') // prettier-ignore
    // Double yellow lines on both sides of the lane, and tarmac up to the garden of No. 16.
    const lane: Vec2[] = [elm.at(20, 0), elm.at(82.8, 0), elm.at(93.7, 0), elm.at(104, 0), elm.at(198, 0)]
    for (const span of [
      [4, 116],
      [131, 176],
    ] as Vec2[])
      for (const side of [-1.65, 1.65]) noWaiting(k, lane, span, side)
    strip(
      steps(146, 162, 6, (s) => elm.at(s, 1.6)),
      steps(149, 162, 6, (s) => elm.at(s, 2.85))
    )
    gardenWall(k, backWall, 0.92, garden, cap, 0.24)
    boardFence(k, backGate, 1.85, '#6d5d4a')
    for (const [x, z, high, wide, kind] of backShrubs) bush(k, x, z, high, wide, leaf[kind])
    drawBins(k, cornerBins)
    wirePole(k, elmPole, [
      ...[1, 3, 5, 7].map((i): [number, number, number] => [front(i * 3.87, -0.02)[0], 4.6, front(i * 3.87, -0.02)[1]]),
      [757.9, 5, -183.8],
      [762.3, 4.9, -178.2],
    ])
    yield
    // Stands behind Orchard Court, mostly gravel.
    strip(
      steps(162, 207, 12, (s) => elm.at(s, 1.6)),
      steps(45.4, 0, 12, (u) => northFrame(u, 0)),
      gravel
    )
    yield
    // Footpath: its long buff wall, the gate of 16a and what leans over it.
    for (const line of pathWall.lines) gardenWall(k, line, pathWall.high, pale, cap, pathWall.deep)
    for (const p of pathWall.gate)
      stand(k, p, path.yaw(12), () => {
        k.box(0, 1.1, 0, 0.36, 2.4, 0.36, pale)
        k.box(0, 2.33, 0, 0.44, 0.08, 0.44, cap)
      })
    for (const [s, high, wide] of [
      [24, 1.2, 1.7],
      [27, 1.5, 2],
      [30, 1.3, 1.8],
      [33.5, 1.1, 1.6],
      [51, 1.2, 1.7],
      [54, 1.5, 2],
      [57, 1.2, 1.6],
    ]) {
      const [x, z] = path.at(s, 2)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(
          k,
          [x, 1.75, z],
          wide,
          high,
          { core: 'foliage:#4c6a33', tints: leaf.laurel },
          { size: 0.36, seed: s }
        )
      )
    }
    yield
    // Beds of hollyhocks and trailing leaves at the foot of Orchard Court.
    for (const [i, [l, r, out]] of courtBeds.entries()) {
      pave(
        k,
        [courtFront(l, 0.02), courtFront(r, 0.02), courtFront(r, out), courtFront(l, out)],
        0.022,
        'grass:#6d5d49'
      )
      const n = Math.round((r - l) / 0.6)
      for (let j = 0; j < n; j++) {
        const [x, z] = courtFront(l + ((j + 0.5) * (r - l)) / n, out * 0.5),
          tall = (j * 7 + i) % 5
        bush(k, x, z, 0.4 + 0.24 * tall, 0.5, [...leaf.light], 0.8, tall > 2 ? '#d58fa6' : undefined)
      }
    }
    // Walls and shrubs of the yards towards Elm Street.
    for (const line of northWalls) gardenWall(k, line, 1.7, pale, cap, 0.22)
    for (const [u, out, high, wide] of courtShrubs) {
      const [x, z] = northFrame(u, out)
      bush(k, x, z, high, wide, leaf.ivy)
    }
    yield
    for (const at of bollards)
      stand(k, at, path.yaw(5), () => {
        k.cyl(0, 0.44, 0, 0.065, 0.08, 1, 'enamel:#1f2224', 12)
        k.cyl(0, 0.8, 0, 0.074, 0.074, 0.05, '#b89a4c', 12)
        k.ball(0, 0.98, 0, 0.075, 0.08, 0.075, 'enamel:#1f2224')
      })
    column(k, pathLamps[0], path.yaw(5) + Math.PI, 5.6)
    column(k, pathLamps[1], path.yaw(50) + Math.PI, 5.6)
    stand(k, stinkpipe, path.yaw(31), () => {
      k.cyl(0, 0.35, 0, 0.12, 0.13, 0.8, 'metal:#3a2a26', 12)
      k.cyl(0, 4, 0, 0.075, 0.085, 7.6, 'metal:#4d2f29', 12)
      k.cyl(0, 7.75, 0, 0.12, 0.08, 0.16, 'metal:#4d2f29', 12)
      for (let i = 0; i < 6; i++)
        k.box(0.1 * Math.cos(i * 1.05), 7.9, 0.1 * Math.sin(i * 1.05), 0.03, 0.16, 0.03, 'metal:#4d2f29')
    })
    // No. 16: the low addition at its east end, and the railing on a low wall round its west end.
    const { l, r, out, back, high } = addition,
      at = addition.frame
    rigid(k, k.ground(...at(l, out)), () => {
      const tint = 'stock:#a8a497'
      brick(k, at(l, out), at(r, out), -0.3, high, tint, [opening(1.9, 0.7, 1.25, 2, 0.1)], (o) =>
        plainLight(k, o)
      )
      brick(k, at(r, out), at(r, back), -0.3, high, tint)
      brick(k, at(r, back), at(l, back), -0.3, high, tint, [opening(1.3, 0.85, 0.08, 2.05, 0.1)], (o) =>
        plainLight(k, o)
      )
      brick(k, at(l, 0), at(l, out), -0.3, high, tint)
      const p = [at(l, out + 0.06), at(r + 0.06, out + 0.06), at(r + 0.06, back - 0.06), at(l, back - 0.06)]
      slope(k, 'matte:#6b6d70', ...p.map(([x, z]): [number, number, number] => [x, high + 0.03, z]))
      for (const [i, q] of p.entries()) {
        const n = p[(i + 1) % 4]
        k.rod(q[0], high - 0.02, q[1], n[0], high - 0.02, n[1], 0.05, '#4a4a48', 4)
      }
    })
    westRail.slice(1).forEach((q, i) => {
      const p = westRail[i],
        w = Math.hypot(q[0] - p[0], q[1] - p[1])
      terrain(k, () =>
        k.at((p[0] + q[0]) / 2, 0, (p[1] + q[1]) / 2, yawOf(p, q), () => {
          const foot = i ? 0.12 : 0.5
          k.box(0, foot / 2 - 0.1, 0, w, foot + 0.2, 0.24, 'stock:#8f9693')
          k.box(0, foot + 0.02, 0, w, 0.06, 0.29, 'stone:#aaa391')
          railings(k, [-w / 2, 0], [w / 2, 0], foot + 0.03, 1 - foot, 0.13)
        })
      )
    })
    // Red roses before its bay.
    for (const [u, h, w] of [
      [1.1, 1.5, 1],
      [2.2, 1.9, 1.2],
      [3, 1.2, 0.8],
    ]) {
      const [x, z] = at(u, 0.35)
      bush(k, x, z, h, w * 0.6, [...leaf.laurel], 1, '#a8232f')
      rigid(k, k.ground(x, z), () => {
        for (let i = 0; i < 14; i++) {
          const a = i * 2.4
          k.ball(
            x + 0.3 * w * Math.cos(a),
            h * (0.35 + 0.045 * i),
            z + 0.3 * w * Math.sin(a),
            0.06,
            0.055,
            0.06,
            '#b32a35'
          )
        }
      })
    }
  },
}
export default place
