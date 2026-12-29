import type { Kit } from './kit'

// N Chadwick, 30 April 2017, looking towards 4 and 5 Market Hill.
// https://www.geograph.org.uk/photo/5509403
// https://historicengland.org.uk/listing/the-list/list-entry/1101735
// Estimate the profiles between the existing planted bed and the 2.379 m crown.
// Use the mottled colour of the same scan that supplies honed stone's
// relief. Cool tints compensate for the warm grain. Only the rolled rims
// are nearly white in the photograph.
const stone = 'plaster:#d5d6de',
  pale = 'plaster:#e1e4ec',
  lip = 'plaster:#f8faff',
  worn = 'plaster:#c6c8cc',
  stain = 'plaster:#aeafae',
  recess = 'plaster:#777677'
type Point = [number, number, number]
// Radius, height, finish of the strip ending here. Alternate vertices can
// stand proud of the ring or drop to form the valleys of the eight gables.
type Ring = [number, number, string?, number?, number?]

// Broad pale patches on the exposed slopes and a broken dark wash below
// the bowls. Work in stone coordinates so the marks cross the ring joins.
function wear([x, y, z]: Point, phase: number) {
  const patches = Math.sin(17 * x + 11 * y + phase) * Math.cos(19 * z - 13 * y + 7 * x)
  const damp = Math.max(0, 1 - Math.abs(y - 1.055) / 0.117)
  const soil = Math.max(0, (0.83 - y) / 0.084)
  return 1 + 0.13 * patches - damp * (0.18 - 0.12 * patches) - 0.38 * soil
}

// One continuous outer profile, returning down inside each dry basin.
// Use whole repeats around the widest ring, about 2 m each. Keep U fixed
// along each meridian and scale V to the local circumference on the taper.
function turn(k: Kit, sides: number, profile: Ring[], spout = false, phase?: number) {
  const step = (2 * Math.PI) / sides
  const repeats = Math.max(1, Math.round(Math.PI * Math.max(...profile.map(([r]) => r))))
  const w = repeats / sides
  const ring = ([r, y, , dr = 0, dy = 0]: Ring) =>
    Array.from({ length: sides }, (_, i): Point => {
      const radius = i % 2 ? r + dr : r
      const x = radius * Math.sin(i * step),
        z = radius * Math.cos(i * step),
        h = i % 2 ? y + dy : y
      // The worn outlets are broad at the brow, with a short, blunt lower lip.
      if (spout) return [x * (1.02 + 1.5 * z), 1.288 - z, h + Math.abs(x) * 0.12]
      return [x, h, z]
    })
  let lower = ring(profile[0])
  let low = phase == null ? undefined : lower.map((p) => wear(p, phase))
  let v = (phase ?? 0) / (2 * Math.PI)
  for (let j = 1; j < profile.length; j++) {
    const [r, y, tint = stone] = profile[j]
    const [base, foot] = profile[j - 1]
    const upper = ring(profile[j])
    const high = phase == null ? undefined : upper.map((p) => wear(p, phase))
    const circumference = Math.PI * (base + r)
    const top = v + (Math.hypot(r - base, y - foot) * repeats) / Math.max(0.72, circumference)
    for (let i = 0; i < sides; i++) {
      const next = (i + 1) % sides,
        u = i * w
      if (base)
        k.tri(
          lower[i],
          lower[next],
          upper[next],
          tint,
          [
            [u, v],
            [u + w, v],
            [u + w, top],
          ],
          low && high ? [low[i], low[next], high[next]] : undefined
        )
      if (r)
        k.tri(
          lower[i],
          upper[next],
          upper[i],
          tint,
          [
            [u, v],
            [u + w, top],
            [u, top],
          ],
          low && high ? [low[i], high[next], high[i]] : undefined
        )
    }
    v = top
    lower = upper
    low = high
  }
}

function bowl(k: Kit, index: number) {
  // Each rolled lip projects separately. A narrow gap remains between
  // neighbouring rims and the dark floor of the hollow meets the shaft.
  k.at(0, 0, 0.356, 0, () => {
    const basin: Ring[] = [
      [0, 1.006],
      [0.107, 1.022, stain],
      [0.179, 1.057, worn],
      [0.218, 1.108, stone],
      [0.224, 1.131, stain],
      [0.249, 1.144, stone],
      [0.241, 1.165, lip],
      [0.22, 1.177, lip],
      [0.199, 1.172, stone],
      [0.181, 1.148, worn],
      [0.15, 1.1, stain],
      [0, 1.076, recess],
    ]
    turn(k, 20, basin, false, index * 2.4)
  })
  // The outlet is worn into the rounded boss with hardly any lip left.
  turn(
    k,
    12,
    [
      [0.083, 0.277],
      [0.086, 0.305, worn, -0.008],
      [0.078, 0.33, worn, -0.005],
      [0.064, 0.345, stone, -0.012, -0.006],
      [0.042, 0.352, stone, -0.004],
      [0.019, 0.359, worn],
      [0.012, 0.349, stain],
      [0, 0.344, recess],
    ],
    true
  )
}

export function conduitHead(k: Kit) {
  // The side bowls and the nearest one are visible. Assume a matching
  // fourth behind the drum. The foot narrows under the overhangs.
  const head: Ring[] = [
    [0.438, 0.746],
    [0.426, 0.83, worn],
    [0.303, 0.994, stone],
    [0.293, 1.044, stain],
    [0.293, 1.159, worn],
    [0.306, 1.184, stain, 0.019],
    [0.295, 1.205, worn, 0.023],
    [0.295, 1.467, stone, 0.023, -0.131],
    [0.321, 1.48, stain, 0.026, -0.131],
    [0.321, 1.502, worn, 0.026, -0.131],
    [0.306, 1.523, worn, 0.024, -0.131],
    [0.306, 1.65, stone, 0.024],
    [0.321, 1.66, worn, 0.011],
    [0.326, 1.674, pale],
    [0.317, 1.683, stain],
    [0.317, 1.716, worn],
    [0.353, 1.729, worn],
    [0.341, 1.744, pale],
    [0.215, 1.902, stone],
    [0.196, 1.915, worn],
    [0.219, 1.928, stain],
    [0.211, 1.946, pale],
    [0.114, 2.086, stone, -0.008],
    [0.104, 2.109, worn],
    [0.124, 2.122, stone],
    [0.121, 2.14, pale],
    [0.105, 2.149, stain],
    [0.126, 2.164, stone],
    [0.117, 2.184, pale],
    [0.105, 2.193, worn],
    [0.13, 2.218, stone, -0.021, -0.012],
    [0.126, 2.25, worn, -0.023, -0.01],
    [0.101, 2.265, stain, -0.012],
    [0.112, 2.292, pale, -0.023, 0.012],
    [0.099, 2.345, stone, -0.022, -0.006],
    [0.066, 2.369, worn, -0.017],
    [0, 2.379, pale],
  ]
  turn(k, 16, head, false, 0)
  for (let i = 0; i < 4; i++) k.at(0, 0, 0, (i * Math.PI) / 2, () => bowl(k, i))

  // Small raised points in the shadow of the flared cap, two per facet.
  for (let i = 0; i < 16; i++)
    k.at(0, 1.7, 0, ((i + 0.5) * Math.PI) / 8, () => {
      for (const x of [-0.031, 0.031]) {
        const peak: Point = [x, 0, 0.326]
        for (const s of [-1, 1]) {
          const side: Point = [x + s * 0.015, 0, 0.31]
          k.tri(peak, side, [x, s * 0.02, 0.31], stone)
          k.tri(peak, [x, -s * 0.02, 0.31], side, worn)
        }
      }
    })
}

// A wide granite coping with a chamfered face. Return the inner edge into
// the soil so the bed sits within the lip even at grazing angles.
export function conduitBed(k: Kit) {
  turn(k, 16, [
    [1.559, 0.681],
    [1.567, 0.688, 'plaster:#b5bcca'],
    [1.49, 0.762, 'plaster:#d2d9e7'],
    [1.48, 0.77, 'plaster:#f6faff'],
    [1.238, 0.77, 'plaster:#eceff9'],
    [1.229, 0.763, 'plaster:#c7cddc'],
    [1.229, 0.72, 'plaster:#a1a5af'],
  ])
  k.cyl(0, 0.742, 0, 1.244, 1.244, 0.049, 'looseGravel:#a69472', 24)
}

const flowers = ['#62428d', '#e2bd31', '#513389', '#ede4d4']

// Keep the original centres. Vary the spread and let a few patches bloom.
export function conduitPlant(k: Kit, x: number, z: number, i: number, a: number) {
  const root: Point = [x, 0.764, z]
  const spread = Math.sin(13 * a)
  for (let j = 0; j < 3 + (i % 3); j++) {
    const angle = a * 3 + j * 2.4,
      length = 0.079 + 0.022 * spread + 0.026 * Math.sin(a * 11 + j),
      dx = length * Math.sin(angle),
      dz = length * Math.cos(angle),
      u = x + 0.6 * dx,
      v = z + 0.6 * dz
    const h = 0.785 + 0.015 * Math.cos(a + j)
    const tip: Point = [x + dx, h + length / 8, z + dz]
    k.tri(root, [u - 0.19 * dz, h, v + 0.19 * dx], tip, '#465630')
    k.tri(root, tip, [u + 0.19 * dz, h, v - 0.19 * dx], '#677342')
  }
  if (Math.sin(7 * a) < 0.09) return
  const y = 0.825 + 0.013 * Math.cos(i * 0.35),
    radius = 0.029 + 0.006 * spread
  k.rod(x, 0.765, z, x + 0.025, y, z, 0.003, '#526633', 4)
  // Fold each petal up from the stem. The joins sit below the tips.
  const eye: Point = [x + 0.025, y, z]
  const colour = flowers[Math.floor(4 + 3.6 * Math.cos(4 * a)) % flowers.length]
  const petal = (j: number, r: number): Point => {
    const angle = a + (j * Math.PI) / 5
    const tilt = Math.cos(angle - 3 * a)
    return [eye[0] + r * Math.sin(angle), y + r * (0.38 + 0.63 * tilt), z + r * Math.cos(angle)]
  }
  let edge = petal(0, radius * 0.55)
  for (let j = 1; j < 10; j += 2) {
    const tip = petal(j, radius)
    const end = petal(j + 1, radius * 0.55)
    k.tri(eye, edge, tip, colour)
    k.tri(eye, tip, end, colour)
    edge = end
  }
}
