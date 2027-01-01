import type { Feature, Vec2 } from '../../../geo'
import { opening, panel, type Opening } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { pave, sheet } from '../placeParts'
import { face, fronted, wall } from '../trumpingtonRowParts'
import { light, like } from '../unionRoadParts'
import { paintYard, stripe } from '../yardParts'
import { at, bays, court, lamp, yaw } from './plans/chestertonPavilion'

// Chesterton Community College playing field pavilion, D12 B245-S1.
// SEH French views from the car park and the northeast touchline.
// The EA TL4560 last returns give one plane falling towards the field,
// two roof lights near the low edge and a taller middle vent.
const frame = 'enamel:#29282a'
const silver = 'enamel:#aeb2ac'
const timber = ['#c28f57', '#ba814b', '#c68c50', '#cb995f', '#c18e59', '#ae7946', '#c89153']
const foot = like('brick:#795541')
const height = (z: number) => 5.31 + z * 0.159

// Use the boards' long dimension for the vertical oak grain.
// A thin backing shows through the joints and lines the reveals.
function cladding(k: Kit, w: number, left: number, right: number, holes: Opening[]) {
  const head = (x: number) => left + ((right - left) * x) / w
  const backing = (l: number, r: number, base = 0.18) => {
    if (r > l)
      sheet(
        k,
        [
          [l, base, 0],
          [r, base, 0],
          [r, head(r), 0],
          [l, head(l), 0],
        ],
        'matte:#815638'
      )
  }
  let start = 0
  for (const h of [...holes].sort((a, b) => a.x - b.x)) {
    const l = h.x - h.w / 2,
      r = h.x + h.w / 2
    backing(start, l)
    if (h.sill > 0.18) wall(k, [l, r], [0.18, h.sill], 'matte:#815638')
    backing(l, r, h.head)
    for (const x of [l, r])
      k.box(x, (h.head + h.sill) / 2, -h.depth / 2, 0.026, h.head - h.sill, h.depth, frame)
    k.box(h.x, h.head, -h.depth / 2, h.w, 0.039, h.depth, frame)
    start = r
  }
  backing(start, w)
  wall(k, [0, w], [-0.53, 0.18], foot)
  const n = Math.round(w / 0.156)
  for (let i = 0; i < n; i++) {
    const l = (i * w) / n,
      r = ((i + 1) * w) / n - 0.007
    const face = 'weatheredOak:' + timber[(i * 3 + (i >> 2)) % timber.length]
    const run = (base: number, a: number, b = a) => {
      if (Math.min(a, b) <= base) return
      // Keep the grain continuous across the elevation. Restarting
      // the same short patch on every board leaves a striped moiré.
      k.tri([l, base, 0.013], [r, base, 0.013], [r, b, 0.013], face, [
        [l, base],
        [r, base],
        [r, b],
      ])
      k.tri([l, base, 0.013], [r, b, 0.013], [l, a, 0.013], face, [
        [l, base],
        [r, b],
        [l, a],
      ])
    }
    const hole = holes.find((h) => r > h.x - h.w / 2 && l < h.x + h.w / 2)
    if (hole) run(0.18, hole.sill)
    run(hole?.head ?? 0.18, head(l), head(r))
  }
}

function lights(k: Kit, holes: Opening[]) {
  for (const h of holes) {
    const door = h.sill < 0.4
    light(k, h, {
      across: 1,
      frame,
      glass: 'glass:#343c42',
      bars: door ? [0.24, 0.81] : [],
      edge: 0.046,
      trim: frame,
    })
    if (door) {
      k.box(h.x + h.w / 2 - 0.14, 1.04, -0.075, 0.04, 0.374, 0.079, silver)
      k.box(h.x, 0.14, 0, h.w + 0.06, 0.12, 0.34, 'stone:#9f9c93')
    } else {
      k.box(h.x, h.sill - 0.027, -0.031, h.w + 0.12, 0.053, 0.278, frame)
      const x = h.x + (h.x < 2 ? -1 : 1) * (h.w / 2 - 0.23)
      panel(k, x, (h.head + h.sill) / 2, 0.017 - h.depth, 0.28, h.head - h.sill - 0.13, 'weatheredOak:#a76739')
      for (const side of [-1, 1])
        k.box(x + side * 0.154, (h.head + h.sill) / 2, 0.032 - h.depth, 0.041, h.head - h.sill, 0.05, frame)
    }
  }
}

function carPark(k: Kit, w: number) {
  const corner = (x: number) => opening(x, 1.85, 2.48, 3.94)
  const glass = [
    corner(0.981),
    opening(8.28, 1.81, 2.48, 3.94),
    opening(19.66, 1.81, 2.48, 3.94),
    corner(w - 0.981),
  ]
  const hatch = opening(14.01, 2.12, 2.48, 3.94)
  cladding(k, w, height(0), height(0), [...glass, hatch])
  lights(k, glass)
  panel(k, hatch.x, 3.21, -0.094, hatch.w, 1.46, 'weatheredOak:#a76a36')
  for (let i = 1; i < 9; i++) panel(k, hatch.x, hatch.sill + (1.46 * i) / 9, -0.085, hatch.w, 0.012, '#663d23')
  for (const y of [2.93, 3.49]) {
    k.box(hatch.x - 0.54, y, -0.061, 0.45, 0.372, 0.08, frame)
    panel(k, hatch.x - 0.54, y, -0.014, 0.41, 0.328, 'glass:#343639')
  }
  k.box(hatch.x, 2.441, 0.026, hatch.w + 0.09, 0.08, 0.28, frame)
  for (const dx of [-1.72, 1.72]) {
    k.box(hatch.x + dx, 4.23, 0.1, 0.055, 0.65, 0.054, silver)
    k.box(hatch.x + dx, 4.52, 0.125, 0.061, 0.047, 0.34, silver)
  }
}

function end(k: Kit, w: number, a: number, b: number) {
  const left = a > b
  const hole = opening(left ? 0.729 : w - 0.973, left ? 1.34 : 1.84, 2.48, 3.94)
  cladding(k, w, a, b, [hole])
  lights(k, [hole])
  const vent = left ? 4.62 : w - 4.62
  k.cyl(vent, 3.61, 0.059, 0.104, 0.104, 0.097, frame, 14, Math.PI / 2)
  const x = left ? w - 0.49 : 0.49
  k.box(x, 2.26, 0.11, 0.338, 0.31, 0.214, silver)
  k.box(x, 1.04, 0.124, 0.128, 2.44, 0.134, silver)
}

// Lanterns turn up towards the playing field behind the eaves.
function lantern(k: Kit, x: number) {
  k.at(x, 0, -9.72, Math.PI, () => {
    const a = 1.24,
      b = 1.35
    k.box(0, 3.91, 0, 2 * a, 1.27, 2 * b, 'enamel:#a1a19a')
    sheet(
      k,
      [
        [-a, 4.52, b],
        [a, 4.52, b],
        [a, 4.85, b],
        [-a, 4.85, b],
      ],
      silver
    )
    for (const u of [-a, a])
      sheet(
        k,
        [
          [u, 4.5, -b],
          [u, 4.5, b],
          [u, 4.85, b],
        ],
        silver
      )
    k.box(0, 4.73, 0, 2.74, 0.167, 3.12, 'enamel:#c7c4b7', -0.116)
    k.box(0, 4.085, b + 0.039, 2.17, 1.26, 0.14, frame)
    panel(k, 0, 4.085, b + 0.119, 2.02, 1.12, 'glass:#b2b9b7')
  })
}

function pavilion(k: Kit, site: Feature) {
  fronted(k, site, 0, (p) => {
    face(k, p[0], p[1], (w) => carPark(k, w))
    for (const i of [1, 2, 6, 7]) {
      const a = p[i],
        b = p[(i + 1) % p.length]
      face(k, a, b, (w) => {
        const near = height(a[1]),
          far = height(b[1])
        if (i === 1 || i === 7) end(k, w, near, far)
        else cladding(k, w, near, far, [])
      })
    }
    // The surveyed footprint follows the perimeter of the canopy.
    // Keep its doors recessed within the existing sports building.
    const l: Vec2 = [3.88, -11.59],
      r: Vec2 = [24.29, -11.55]
    for (const [a, b] of [
      [p[3], r],
      [l, p[6]],
    ])
      face(k, a, b, (w) => cladding(k, w, height(a[1]), height(b[1]), []))
    face(k, r, l, (w) => {
      const doors = [1.18, 8.09, 12.12, 18.89].map((x) => opening(x, 1.13, 0.18, 2.41))
      cladding(k, w, height(r[1]), height(l[1]), doors)
      lights(k, doors)
    })
    const ledge = ([x, z]: Vec2): [number, number, number] => [x, height(z), z]
    for (const part of [
      [p[0], p[1], p[2], p[3]],
      [p[0], p[3], p[6], p[7]],
      [p[6], p[3], p[4], p[5]],
    ])
      sheet(k, part.map(ledge), 'metal:#9b9d9b')
    for (let i = 0; i < p.length; i++) {
      const a = p[i],
        b = p[(i + 1) % p.length]
      k.rod(...ledge(a), ...ledge(b), 0.092, silver, 4)
    }
    for (const x of [4.46, 8.28, 12.09, 15.98, 19.78, 23.66]) {
      k.cyl(x, 1.48, -13.31, 0.044, 0.064, 3.23, silver, 7)
      k.box(x, 2.91, -12.48, 0.051, 0.123, 1.93, frame)
    }
    k.box(14.18, 3.065, -12.46, 19.82, 0.176, 1.92, 'enamel:#56534b')
    for (const x of [3.79, 26.92]) lantern(k, x)
    k.box(16.42, 5.11, -4.02, 3.76, 1.07, 2.92, 'enamel:#a8a8a3')
    for (const z of [-5.5, -2.54])
      for (let j = 0; j < 5; j++) k.box(16.42, 5.11 + 0.104 * j, z, 3.56, 0.041, 0.068, frame)
    k.box(16.42, 5.72, -4.02, 3.9, 0.27, 3.04, silver)
  })
}

function* grounds(k: Kit) {
  // Mark the bays on the one-way car park without changing its centre
  // lines. The path outside the field canopy stays separate from the cars.
  pave(
    k,
    [
      at(-24.25, 28.77),
      at(-20.1, 12),
      at(-16.85, 8.2),
      at(-16.85, 1.61),
      at(31.47, 1.61),
      at(31.47, 9.33),
      at(35.5, 14.7),
      at(35.4, 27.91),
      at(32.42, 30.19),
      at(-20.74, 31.13),
    ],
    -0.032,
    'asphalt:#868580'
  )
  for (const [left, n, z] of bays)
    for (let i = 0; i <= n; i++) {
      const x = left + i * 2.55
      stripe(k, [at(x, z - 2.44), at(x, z + 2.44)], [0, 4.88], 0, {
        wide: 0.078,
        finish: 'marking:#cdcabe',
        y: -0.017,
      })
    }
  yield
  pave(
    k,
    [
      at(0, 0),
      at(0, -11.53),
      at(29.14, -11.17),
      at(29.47, -11.18),
      at(29.2, -14.71),
      at(3.14, -14.73),
      at(-2.2, -13.06),
      at(-1.84, 2.96),
      at(1.03, 2.96),
      at(1.03, 0),
    ],
    -0.025,
    'flags:#9a948d'
  )
  pave(k, [at(-0.5, 0), at(29.15, 0), at(29.57, 1.86), at(-0.74, 1.85)], -0.021, 'flags:#aaa59e')
  yield
  const [x, z] = lamp
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      k.cyl(0, 1.89, 0, 0.043, 0.071, 4.29, 'metal:#8b9297', 9)
      k.box(0, 4.03, 0.158, 0.074, 0.106, 0.398, frame)
      k.cyl(0, 4.01, 0.39, 0.246, 0.247, 0.17, frame, 12)
      k.cyl(0, 3.919, 0.39, 0.216, 0.215, 0.024, '#e2dfce', 12)
    })
  )
  yield* paintYard(k, court)
}

export default { paint: grounds, homes: { w825874081: pavilion } } satisfies Place
