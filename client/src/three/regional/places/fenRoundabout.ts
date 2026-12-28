import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { arrow } from '../madingleyFurniture'
import { bend, kerb, kerbTop, paint, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { pave, type P3 } from '../placeParts'
import { offset } from '../yardPlan'
import { markers, onIsland, radius, reflector, reflectorYaw } from './plans/fenRoundabout'

// Newnham Road roundabout, looking west from the Fen Causeway approach.
// N Chadwick, 27 October 2013, https://www.geograph.org.uk/photo/3888575
// The photo shows a narrow dark kerb, grass between curved beds of yellow,
// white and violet flowers, three bollards and a clockwise arrow. Estimate
// the bed ends, row count and white marks. The planting changes seasonally.
const lawn = 0.09
const worn = 'marking:#aba99e'

function island(k: Kit) {
  const line = Array.from({ length: 72 }, (_, i) => onIsland(5 * i, radius))
  terrain(k, () => {
    // Cover the generic inner row of slabs below the level of the original
    // asphalt. Keep all 19 road sections, the entries and outer walks intact.
    strip(k, line, -2.15, 0, -0.019, -0.019, 'asphalt:#c6c1b7', true)
    strip(k, line, -0.07, 0, -0.012, -0.012, 'asphalt:#746c62', true)
    strip(k, line, 0, 0.17, lawn, lawn + 0.006, 'castConcrete:#89898a', true)
    line.forEach(([x, z], i) => {
      const [u, v] = line[(i + 1) % line.length]
      k.groundWall([x, -0.025, z], [x, lawn, z], [u, lawn, v], [u, -0.025, v], 'castConcrete:#626264')
    })
    k.convexGround([...line].reverse(), lawn - 0.004, 'grass:#69b344')
    const [x, z] = onIsland(-7, 10.92)
    arrow(k, x, z, Math.PI + (7 * Math.PI) / 180, 0)
    stripe(
      k,
      Array.from({ length: 7 }, (_, i) => onIsland(7 + i * 2.65, 12.03)),
      0,
      0.081,
      worn
    )
    stripe(k, [onIsland(38, radius + 0.05), onIsland(42, 11.15)], 0, 0.083, worn)
  })
}

// Hugh Venables, 14 August 2015, https://www.geograph.org.uk/photo/4631168
// A dark paved refuge separates the north arm's one-way lanes. The rounded
// nose and hatch spacing are estimates, constrained by the mapped kerbs.
function northRefuge(k: Kit) {
  const line = bend(
    [-319.39, 609.48, 0.4, -318.52, 609.54, 0.37, -318.89, 614.62, 0.5, -322.67, 614.2, 0.47],
    true
  )
  // Cover the old grass outside the curves under the original carriageway.
  pave(
    k,
    [
      [-318.18, 606.88],
      [-317.62, 616.05],
      [-324.26, 615.03],
    ],
    -0.019,
    'asphalt:#c6c1b7'
  )
  pave(k, line, kerbTop - 0.004, 'aggregate:#928c82')
  terrain(k, () => {
    kerb(k, { line, lift: line.map(() => 1) }, 1, true, 'aggregate:#716e68')
    // Offset to the island side of the northbound way w143469262. The
    // return lane w143469261 carries the arrow towards the roundabout.
    const north: Vec2[] = [
      [-332.7, 620.7],
      [-316.3, 598],
    ]
    for (const s of [11, 15.8, 20.6]) {
      stripe(k, [offset(north, s, 1.55), offset(north, s + 3.4, 1.55)], 0, 0.082, worn)
    }
    for (const [s, end, width] of [
      [13.93, 13.08, 3.73],
      [16.87, 16.21, 3.7],
      [19.04, 19.45, 3.17],
      [21.74, 22.02, 2.08],
    ]) {
      stripe(k, [offset(north, s, 1.6), offset(north, end, width)], 0, 0.143, worn)
    }
    stripe(
      k,
      [
        [-318.59, 609.18],
        [-318.15, 606.39],
      ],
      0,
      0.084,
      worn
    )
    stripe(
      k,
      [
        [-318.02, 605.09],
        [-317.44, 602.57],
      ],
      0,
      0.084,
      worn
    )
    // The shorter arrow beside the refuge is much more worn than the
    // white one on the circulating lane.
    k.at(-317.96, 0, 611.44, Math.atan2(1.3, -19.7), () => {
      const faded = 'marking:#969489'
      stripe(
        k,
        [
          [0, 1.58],
          [0, -0.62],
        ],
        0,
        0.125,
        faded
      )
      k.convexGround(
        [
          [0, -1.64],
          [-0.24, -0.62],
          [0.24, -0.62],
        ],
        paint,
        faded
      )
    })
  })
  rigid(k, k.ground(...reflector) + kerbTop, () => {
    k.at(reflector[0], 0, reflector[1], reflectorYaw, () => {
      const black = '#1d1e20',
        amber = 'enamel:#d8a124'
      k.box(0, 0.012, 0, 0.4, 0.047, 0.3, 'metal:#878787')
      k.box(0, 0.057, 0, 0.24, 0.05, 0.145, black)
      k.cyl(0, 0.118, 0, 0.059, 0.076, 0.09, black, 8)
      k.box(0, 0.277, 0, 0.201, 0.25, 0.094, black, 0.18)
      k.box(0, 0.713, 0.021, 0.207, 0.644, 0.101, black)
      k.box(0, 0.27, 0.051, 0.145, 0.192, 0.009, amber, 0.18)
      k.box(0, 0.549, 0.076, 0.145, 0.222, 0.01, amber)
    })
  })
}

function marker(k: Kit, { at, yaw, yellow }: (typeof markers)[number]) {
  rigid(k, k.ground(...at) + lawn, () => {
    k.at(at[0], 0, at[1], yaw, () => {
      const white = 'enamel:#d6d3c8'
      k.box(0, 0.034, 0, 0.5, 0.094, 0.29, '#8d897e')
      k.box(0, 0.51, 0, 0.42, 0.88, 0.22, white)
      k.box(0, 0.967, 0, 0.39, 0.042, 0.2, white)
      k.box(0, 0.345, 0.114, 0.26, 0.38, 0.012, 'enamel:#a39763')
      if (yellow) k.box(0, 0.53, -0.115, 0.303, 0.691, 0.012, 'enamel:#c69d21')
      k.cyl(0, 0.744, 0.118, 0.155, 0.155, 0.013, 'enamel:#2052a3', 20, Math.PI / 2)
      k.box(0, 0.744, 0.128, 0.21, 0.026, 0.006, white)
      for (const s of [-1, 1])
        k.box(-0.067, 0.744 + s * 0.028, 0.131, 0.087, 0.025, 0.004, white, 0, 0, s * 0.75)
    })
  })
}

// Each low plant shares the branch atlas. Four small triangular petals
// catch the light above it, with no individual object or texture per plant.
function plant(k: Kit, [x, z]: Vec2, random: ReturnType<typeof rng>, colour: string) {
  const y = k.ground(x, z) + lawn + 0.012
  const angle = random(2 * Math.PI),
    h = 0.082 + random(0.085)
  for (let i = 0; i < 4; i++) {
    const a = angle + i * 1.57 + random(0.55),
      c = Math.cos(a),
      s = Math.sin(a),
      reach = 0.095 + random(0.105),
      half = 0.08 + random(0.064)
    leafCard(
      k,
      (u, v) => [x + c * v * reach - s * u * half, y + v * h, z + s * v * reach + c * u * half],
      i % 2 ? '#a4b86b' : '#82b971',
      [0.45, 1.03]
    )
  }
  if (random() < 0.18) return
  const r = 0.036 + random(0.026)
  const edge = (i: number): P3 => {
    const a = angle - (i * Math.PI) / 2
    const tilt = 0.39 + 0.66 * Math.cos(a - angle)
    return [x + r * Math.cos(a), y + h + r * tilt, z + r * Math.sin(a)]
  }
  for (let i = 0; i < 4; i++) k.tri(edge(i), edge(i + 1), [x, y + h, z], colour)
}

function* bed(k: Kit, start: number, end: number, from: number, to: number, random: ReturnType<typeof rng>) {
  // Both ends nearest the yellow reflector sweep out towards the kerb.
  const point = (t: number, across: number) => {
    const middle = from + (to - from) * t
    return onIsland(start + (end - start) * t, middle + across * (0.41 + 1.03 * Math.sin(Math.PI * t)))
  }
  const edge = (side: number) => Array.from({ length: 19 }, (_, i) => point(i / 18, side))
  pave(k, [...edge(1), ...edge(-1).reverse()], lawn + 0.009, 'aggregate:#5a4934')
  const rows = 9
  for (let i = 0; i < rows; i++) {
    const across = (2 * (i + 0.5)) / rows - 1
    const r = (from + to) / 2 + across
    const count = Math.round(((end - start) * Math.PI * r) / (180 * 0.31))
    const colours =
      Math.abs(across) > 0.63 ? ['#d7d4bc', '#8b639a', '#ae8abc'] : ['#f2c51e', '#f5d333', '#eda728']
    absolute(k, () => {
      for (let j = 0; j < count; j++) {
        if (Math.abs(across) > 0.8 && random() < 0.17) continue
        const at = point((j + 0.1 + random(0.8)) / count, across + random(0.18) - 0.09)
        plant(k, at, random, colours[Math.floor(random(colours.length))])
      }
    })
    yield
  }
}

export default {
  *paint(k) {
    island(k)
    for (const sign of markers) marker(k, sign)
    yield
    northRefuge(k)
    yield
    const random = rng(3888575)
    yield* bed(k, -20, 66, 6.34, 5.23, random)
    yield* bed(k, 85, 193, 5.1, 5.15, random)
    yield* bed(k, 199, 330, 5.2, 6.45, random)
  },
} satisfies Place
