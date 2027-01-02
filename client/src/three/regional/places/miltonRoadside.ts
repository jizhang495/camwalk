import { rng } from '../../../art/pixel'
import { absolute, rigid, type Kit } from '../../kit'
import { clump, foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { blockPlans, type Opening } from '../homeBlockPlan'
import { coat, panel, sheet } from '../homeFinish'
import { toWorld } from '../homePlan'
import type { Place } from '../placePainters'
import { along, glazed, hedge, pave } from '../placeParts'
import { border, corner, gardens } from './plans/miltonRoadside'

const green = '#154338'
const dark = '#122628'
const zinc = 'metal:#697075'

// Deep green mullions turn around the inside corner, up under the hip.
// Align the glazing with each of the two short runs of brickwork.
function stair(k: Kit, w: number) {
  const top = 7.612
  sheet(k, 0, w, 0.32, top, 0.027, 'glass:#2e4847')
  for (let i = 0; i < 3; i++) {
    const x = (w * i) / 3
    if (i === 1) sheet(k, x, x + w / 3, 0.32, top, 0.036, 'glass:#3b5553')
    k.box(x, 3.946, 0.079, 0.079, 7.379, 0.108, green)
  }
  k.box(w, 3.946, 0.079, 0.079, 7.379, 0.108, green)
  for (let i = 0; i <= 18; i++) {
    const y = 0.334 + i * 0.402
    sheet(k, 0, w, y - 0.028, y + 0.028, 0.09, i % 6 ? green : dark)
  }
  k.box(w / 2, 0.255, 0.083, w, 0.109, 0.205, 'concrete:#b9ac90')
  k.box(w / 2, top, 0.149, w + 0.05, 0.131, 0.313, dark)
}

// The two Milton Road windows sit on slate-hung skirts. The taller
// ones on Woodhead Drive have a projecting slab and a low guard.
function oriel(k: Kit, { x, w, top }: Opening, skirt: boolean, blind: boolean) {
  const half = w / 2 + 0.091
  const out = skirt ? 0.692 : 0.836
  const foot = skirt ? 3.728 : 3.015
  const glass = blind ? 'glass:#8b9893' : 'glass:#587473'
  const joinery = { frame: green, glass, sill: green }
  k.at(x, 0, 0, 0, () => {
    const base = skirt ? top + 0.025 : foot - 0.115
    k.box(0, base, out / 2, 2 * half + 0.084, 0.145, out + 0.134, dark)
    k.at(0, 0, out, 0, () => {
      glazed(k, 0, foot, 2 * half, 5.378 - foot, { ...joinery, lights: 4 })
      if (skirt) panel(k, -half, half, base, foot, 0.008, coat('slate:#535960'))
      if (blind)
        for (let i = 1; i < 32; i++)
          if (i % 8) {
            const u = half * (i / 16 - 1)
            sheet(k, u - 0.016, u + 0.016, foot + 0.071, 5.287, 0.035, '#a5aca1')
          }
      if (!skirt) {
        k.box(0, 4.051, 0.145, 2 * half, 0.054, 0.05, dark)
        k.box(0, 3.16, 0.145, 2 * half, 0.039, 0.046, dark)
        for (const s of [-1, 1])
          for (const y of [3.16, 4.051]) k.box(s * half, y, 0.068, 0.043, 0.045, 0.189, dark)
        for (let i = 0; i <= 20; i++) {
          const u = half * (i / 10 - 1)
          sheet(k, u - 0.012, u + 0.012, 3.126, 4.06, 0.144, dark)
        }
      }
    })
    for (const s of [-1, 1])
      k.at(s * half, 0, out / 2, (s * Math.PI) / 2, () => {
        if (skirt) panel(k, -out / 2, out / 2, base, foot, 0.009, coat('slate:#51585c'))
        glazed(k, 0, foot, out, 5.378 - foot, { ...joinery, glass: 'glass:#395051', lights: 1 })
      })
    k.box(0, 5.454, out / 2, 2 * half + 0.131, 0.178, out + 0.174, dark)
  })
}

function dormer(k: Kit, x: number, w: number) {
  k.at(x, 0, -0.218, 0, () => {
    k.box(0, 6.711, -0.944, w, 1.268, 1.886, 'slate:#565e61')
    glazed(k, 0, 6.158, w - 0.093, 1.165, {
      frame: green,
      glass: 'glass:#809697',
      lights: 3,
      sill: zinc,
    })
    // Shallow lead top and light painted fascia below the drip.
    k.box(0, 7.447, -0.931, w + 0.254, 0.093, 2.315, zinc, 0.082)
    k.box(0, 7.319, 0.172, w + 0.234, 0.068, 0.105, '#d4d3c6')
  })
}

function roofLights(k: Kit) {
  // Between the dormers, on the 5.22 in 6.04 slope.
  const pitch = Math.atan2(5.218, 6.04)
  for (const x of [7.45, 10.81, 12.02, 22.45, 26.56, 27.81]) {
    k.box(x, 7.287, -1.567, 1.037, 0.128, 1.337, dark, pitch)
    k.box(x, 7.35, -1.507, 0.876, 0.054, 1.118, 'glass:#708493', pitch)
  }
  for (const x of [5.996, 7.165, 24.2, 25.37])
    k.box(x, 10.725, -5.467, 0.369, 0.169, 0.355, 'metal:#434849', pitch)
}

function citygate(k: Kit) {
  const { frame, datum, volumes } = blockPlans.get('w128504288')!
  rigid(k, datum, () => {
    for (const wall of volumes[0].walls) {
      const edge = wall.source[0]
      if (![2, 4, 5, 7].includes(edge)) continue
      const a = toWorld(frame, wall.p),
        b = toWorld(frame, wall.q)
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        if (edge === 4 || edge === 5) return stair(k, length(a, b))
        for (const o of wall.openings) {
          if (o.letter === 'W') oriel(k, o, edge === 2, edge === 2 ? o.x > 10 : o.x < 10)
          // The two side stair windows light a landing, above a
          // solid base. Match the close rails of the corner screen.
          if (o.letter === 'g') {
            const left = o.x - o.w / 2,
              right = o.x + o.w / 2
            sheet(k, left, right, o.low, o.top, 0.015 - o.deep, 'glass:#36534f')
            for (let y = o.low + 0.391; y < o.top; y += 0.391)
              sheet(k, left, right, y - 0.021, y + 0.021, 0.074 - o.deep, green)
            k.box(o.x, o.low - 0.052, 0.038, o.w + 0.145, 0.102, 0.281, green)
          }
        }
        if (edge !== 7) return
        for (const [x, w] of [
          [4.72, 2.628],
          [15.95, 2.33],
          [19.23, 2.136],
          [31.45, 2.511],
        ])
          dormer(k, x, w)
        roofLights(k)
      })
    }
  })
}

function planting(k: Kit) {
  const f = corner
  pave(
    k,
    [
      ...border,
      f(27.26, 39.67),
      f(26.18, 17.35),
      f(25.46, 6.68),
      f(22.24, -0.284),
      f(19.47, -1.45),
      f(0, -1.313),
    ],
    0.009,
    'soil:#66513e'
  )
  hedge(k, border, 0.352, 0.752, '#687044')
  // Blocks of yellow and bronze foliage below the sills.
  const colours = ['#b1b243', '#804c47', '#81893b', '#b7ad3e', '#714141']
  const runs = [
    [f(0.86, -2.279), f(18.86, -2.315)],
    [f(21.15, -1.637), f(23.86, 1.28)],
    [f(26.08, 6.1), f(27.02, 17.85)],
    [f(27.18, 18.618), f(28.23, 39.09)],
  ]
  const random = rng(823260)
  for (const [a, b] of runs) {
    const n = Math.ceil(length(a, b) / 1.368)
    for (let j = 0; j < n; j++) {
      const t = (j + 0.5) / n
      const x = a[0] + t * (b[0] - a[0]),
        z = a[1] + t * (b[1] - a[1])
      const h = 0.98 + random(0.432)
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, -0.024, z], 1.918, h, foliage(colours[Math.floor(j / 2.4) % colours.length]), {
          seed: random(6),
          cards: 48,
        })
      )
    }
  }
}

// New rain gardens flanking Woodhead Drive. The earlier photograph
// predates the cycle crossing and the planted verges.
function rainGardens(k: Kit) {
  const random = rng(53019940)
  for (const line of gardens) {
    along(k, line, 3.1, (w) => {
      k.box(0, -0.02, 0, w, 0.084, 1.187, 'soil:#5d5341')
      for (const s of [-1, 1]) k.box(0, 0.014, s * 0.619, w, 0.119, 0.087, 'concrete:#aba89a')
    })
    const [a, b] = line
    const d = length(a, b)
    absolute(k, () => {
      for (let i = 0; i < d * 5; i++) {
        const t = random()
        const x = a[0] + (b[0] - a[0]) * t + random(0.7) - 0.35,
          z = a[1] + (b[1] - a[1]) * t + random(0.7) - 0.35
        const h = 0.206 + random(0.193),
          y = k.ground(x, z)
        clump(k, [x, y, z], h, 0.424, i % 3 ? '#7e984d' : '#9f9d51', { seed: random(6), cards: 5 })
        const tint = i % 4 ? '#edeace' : '#deb347'
        k.tri([x - 0.012, y, z], [x + 0.012, y, z], [x, y + h + 0.016, z + 0.015], '#818c45')
        k.tri([x - 0.043, y + h, z], [x + 0.04, y + h, z], [x, y + h + 0.064, z + 0.059], tint)
      }
    })
  }
}

export default {
  *paint(k) {
    citygate(k)
    yield
    planting(k)
    yield
    rainGardens(k)
  },
} satisfies Place
