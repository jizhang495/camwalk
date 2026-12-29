import type { Kit } from './kit'
import { ashlarCourse } from './ashlarCourse'
import { corinthianCapital } from './corinthian'
import { limestone } from './limestone'
import { panel, windowGlass } from './wallPanel'

// James Gibbs' Senate House, OSM w5094870. The two main elevations have
// nine and three bays. The survey gives a 12.25 m cornice and 14.4 m ridge.
const ashlar = limestone('#c7c2b7')
const carved = limestone('#cfcbc1')
const reveal = limestone('#bdb5a5', 0.24)
const plinth = limestone('#aaa69f', 0.23)
const sheltered = limestone('#948775', 0.58)
const rebate = limestone('#685d51', 0.62)
const coping = limestone('#958f86', 0.46)
const urn = limestone('#777570', 0.48)
const paint = '#faf9f5'
const capital = 'honedStone:#cfcbc1'
// The George Rex south view supplies only the main pediment relief.
const photograph = 'senate:#ffffff'
const uv = (x: number, y: number): [number, number] => [x / 1600, 1 - y / 1060]
type V = [number, number, number]

// The cylinders previously swallowed most of the rods on the shafts.
// Sweep the visible two thirds of a tapered, 24-flute column instead.
// The lower third of each groove is shallower, as in the Old Schools view.
function shaft(k: Kit, x: number) {
  const flute = [0, 0.146, 0.5, 0.854, 1]
  const levels = [1.254, 4.105, 9.708]
  for (let i = -8; i < 8; i++) {
    const edge = (j: number, tier: number): V => {
      const y = levels[tier]
      const a = ((i + flute[j]) * Math.PI) / 12
      const cut = j === 2 ? [0.012, 0.022, 0.031][tier] : 0
      const r = 0.51 - 0.01 * (y - levels[0]) - cut
      return [x + r * Math.sin(a), y, 0.148 + r * Math.cos(a)]
    }
    const shade = (j: number, tier: number) => (j === 2 ? [0.78, 0.55, 0.42][tier] : 1)
    const tex = (j: number, tier: number): [number, number] => [x + 0.123 * (i + flute[j]), levels[tier]]
    for (let j = 0; j < flute.length - 1; j++) {
      for (let t = 0; t < levels.length - 1; t++) {
        const a = edge(j, t),
          b = edge(j + 1, t),
          c = edge(j + 1, t + 1),
          d = edge(j, t + 1)
        const p = tex(j, t),
          q = tex(j + 1, t),
          r = tex(j + 1, t + 1),
          s = tex(j, t + 1)
        k.tri(a, b, c, carved, [p, q, r], [shade(j, t), shade(j + 1, t), shade(j + 1, t + 1)])
        k.tri(a, c, d, carved, [p, r, s], [shade(j, t), shade(j + 1, t + 1), shade(j, t + 1)])
      }
    }
  }
  k.cyl(x, 1.327, 0.148, 0.515, 0.55, 0.076, reveal, 16)
}

// The frieze projects over the three middle windows. Carry contact shade
// across the sheltered stone down to the springing of the arches, keeping
// the wall behind the glass and between the returns of adjoining columns.
function recess(k: Kit, bay: number) {
  const xs = [-bay / 2, -0.82, 0.82, bay / 2]
  const rows = [
    [1.204, 1],
    [8.98, 1],
    [9.78, 0.78],
    [10.542, 0.39],
    [10.921, 0.19],
  ]
  for (let i = 1; i < xs.length; i++)
    for (let j = 1; j < rows.length; j++) {
      const l = xs[i - 1],
        r = xs[i],
        [y, light] = rows[j - 1],
        [top, shade] = rows[j]
      const a: V = [l, y, 0.001],
        b: V = [r, y, 0.001],
        c: V = [r, top, 0.001],
        d: V = [l, top, 0.001]
      const left = i === 1 ? 0.36 : 1,
        right = i === 3 ? 0.36 : 1
      k.tri(a, b, c, ashlar, undefined, [light * left, light * right, shade * right])
      k.tri(a, c, d, ashlar, undefined, [light * left, shade * right, shade * left])
    }
}

// Sweep a stepped profile from glazing to reveal and outer stone lip.
// Adjacent sections meet exactly, with no hidden backs or end faces.
function fanlight(k: Kit, y: number, glass: string, underPortico: boolean) {
  const step = Math.PI / 16
  const point = (a: number, r: number, z: number): V => [r * Math.cos(a), y + r * Math.sin(a), z]
  for (let i = 0; i < 16; i++) {
    const a = i * step
    const b = a + step
    k.tri([0, y, 0.009], point(a, 0.558, 0.009), point(b, 0.558, 0.009), glass)
    const arc = (r: number, z: number, R: number, Z: number, tint: string) => {
      const p = point(a, r, z),
        q = point(b, R, Z)
      if (r === R) {
        // Along the semicircle and through the reveal, both in metres.
        k.tri(p, point(a, R, Z), q, tint, [
          [a * r, z],
          [a * r, Z],
          [b * r, Z],
        ])
        k.tri(p, q, point(b, r, z), tint, [
          [a * r, z],
          [b * r, Z],
          [b * r, z],
        ])
      } else {
        k.tri(p, point(a, R, Z), q, tint)
        k.tri(p, q, point(b, r, z), tint)
      }
    }
    arc(0.175, 0.052, 0.213, 0.052, paint)
    arc(0.558, 0.009, 0.558, 0.069, paint)
    arc(0.558, 0.069, 0.616, 0.069, paint)
    arc(0.616, 0.069, 0.616, 0.139, reveal)
    arc(0.616, 0.139, 0.711, 0.139, underPortico ? coping : ashlar)
    arc(0.711, 0.139, 0.751, 0.139, underPortico ? rebate : sheltered)
    arc(0.751, 0.139, 0.751, 0.184, reveal)
    arc(0.751, 0.184, 0.807, 0.184, underPortico ? reveal : carved)
    arc(0.807, 0.184, 0.807, -0.024, ashlar)
  }
  for (const n of [3, 6, 10, 13]) {
    const a = n * step
    k.box(0.38 * Math.cos(a), y + 0.38 * Math.sin(a), 0.041, 0.365, 0.038, 0.032, paint, 0, 0, a)
  }
  k.box(0, y + 0.803, 0.146, 0.198, 0.274, 0.17, underPortico ? sheltered : carved)
  k.box(0, y + 0.944, 0.151, 0.253, 0.058, 0.203, underPortico ? coping : ashlar)
}

// The three lights across continue up through six rows downstairs and
// five below the semicircular fan upstairs. Fine bars share the glass
// plane's orientation. The thicker meeting rail stands proud of them.
function sash(k: Kit, upper: boolean, seed: number, underPortico = false) {
  const bottom = upper ? 6.81 : 1.86
  const top = upper ? 9.25 : 4.57
  const h = top - bottom
  const y = (top + bottom) / 2
  const glass = upper ? ['glass:#1c2a3e', 'glass:#223249', 'glass:#1d253b'][seed % 3] : 'glass:#141925'
  windowGlass(k, 0, y, 0.009, 1.2, h, 0, !upper, glass)
  const rows = upper ? 5 : 6
  for (let i = 1; i < rows; i++)
    panel(k, 0, bottom + (i * h) / rows, 0.046, 1.15, i === 3 ? 0.064 : 0.035, paint)
  for (const s of [-1, 1]) {
    panel(k, 0.189 * s, y, 0.037, 0.038, h, paint)
    k.box(s * 0.59, y, 0.036, 0.064, h, 0.067, paint)
    k.box(s * 0.711, y, 0.062, 0.19, h, 0.153, ashlar)
    k.box(s * 0.779, y, 0.155, 0.056, h, 0.058, carved)
    k.box(s * 0.727, bottom - 0.362, 0.077, 0.199, 0.383, 0.203, coping)
    k.box(s * 0.727, bottom - 0.264, 0.121, 0.263, 0.173, 0.232, carved)
    k.box(0, y + s * (h / 2 - 0.026), 0.037, 1.134, 0.052, 0.061, paint)
  }
  k.box(0, bottom - 0.108, 0.119, 1.925, 0.134, 0.295, sheltered)
  panel(k, 0, bottom - 0.135, 0.269, 1.924, 0.059, rebate)
  k.box(0, bottom - 0.028, 0.14, 2.013, 0.056, 0.322, carved)
  if (upper) fanlight(k, top, glass, underPortico)
}

function doorway(k: Kit) {
  // The panelled double leaves meet the top of the six existing steps.
  const oak = 'matte:#77574b'
  panel(k, 0, 2.74, 0.01, 1.55, 3.66, 'matte:#392a24')
  for (const s of [-1, 1]) {
    k.box(0.88 * s, 2.74, 0.075, 0.222, 3.66, 0.203, ashlar)
    k.box(0.969 * s, 2.74, 0.192, 0.061, 3.66, 0.08, carved)
    for (const x of [0.061, 0.39, 0.732]) k.box(s * x, 2.76, 0.058, 0.081, 3.6, 0.08, oak)
    for (let i = 0; i <= 9; i++) {
      k.box(0.395 * s, 1.009 + i * 0.388, 0.054, 0.74, 0.086, 0.079, oak)
      if (i < 9)
        for (const x of [0.219, 0.56])
          k.box(
            x * s,
            1.203 + i * 0.388,
            0.034,
            0.208,
            0.241,
            0.067,
            i === 8 ? 'matte:#503931' : 'matte:#684937'
          )
    }
  }
}

// The low pediments alternate between a circular segment and two
// straight rakes. Model the shaded field separately from its projecting lip.
function hood(k: Kit, curved: boolean, door: boolean) {
  const half = door ? 1.117 : 1.055
  const rise = curved ? 0.435 : 0.5
  const radius = (half * half + rise * rise) / (2 * rise)
  const height = (x: number) =>
    5.131 + rise - (curved ? radius - Math.sqrt(radius * radius - x * x) : (Math.abs(x) * rise) / half)
  const n = curved ? 8 : 2
  for (let i = 0; i < n; i++) {
    const a = half * ((2 * i) / n - 1)
    const b = half * ((2 * (i + 1)) / n - 1)
    const l = height(a),
      r = height(b)
    k.tri([0, 5.08, 0.095], [b, r, 0.095], [a, l, 0.095], reveal, undefined, [1, 0.5, 0.5])
    // A second, receding bead on the underside of the projecting cap.
    for (const [drop, depth, tint] of [
      [0.116, 0.189, rebate],
      [0.063, 0.256, reveal],
    ] as const) {
      const a0: V = [a, l - drop, depth],
        b0: V = [b, r - drop, depth]
      const a1: V = [a, l - drop + 0.056, depth + 0.046],
        b1: V = [b, r - drop + 0.056, depth + 0.046]
      k.tri(a0, b0, b1, tint)
      k.tri(a0, b1, a1, tint)
    }
    const angle = Math.atan2(r - l, b - a)
    const length = Math.hypot(r - l, b - a)
    k.box((a + b) / 2, (l + r) / 2, 0.141, length + 0.036, 0.129, 0.299, sheltered, 0, 0, angle)
    k.box((a + b) / 2, (l + r) / 2 + 0.077, 0.154, length + 0.025, 0.052, 0.344, carved, 0, 0, angle)
  }
  k.box(0, 4.756, 0.089, 2 * half - 0.361, 0.372, 0.209, ashlar)
  panel(k, 0, 4.591, 0.198, 2 * half - 0.36, 0.043, sheltered)
  k.box(0, 4.745, 0.194, 2 * half - 0.311, 0.064, 0.071, carved)
  panel(k, 0, 4.88, 0.198, 2 * half - 0.36, 0.082, rebate)
  k.box(0, 4.987, 0.126, 2 * half - 0.125, 0.124, 0.266, sheltered)
  k.box(0, 5.084, 0.163, 2 * half, 0.088, 0.371, carved)
  if (door) {
    // Small fan relief immediately above the double door.
    const edge = (n: number): V => [
      0.254 * Math.cos((n * Math.PI) / 16),
      5.122 + 0.188 * Math.sin((n * Math.PI) / 16),
      n % 2 ? 0.186 : 0.114,
    ]
    for (let i = 0; i < 16; i++) k.tri([0, 5.124, 0.173], edge(i), edge(i + 1), i % 2 ? reveal : carved)
  }
}

// Short runs of ironwork in front of the north windows. The bars clear
// the sills (0.301 m) and sit behind the shallowest plinth face (0.393 m).
// Txllxt TxllxT, 12 Sep 2010. https://commons.wikimedia.org/?curid=71351217
function passageGuard(k: Kit) {
  const iron = 'metal:#242324'
  k.box(0, 0.378, 0.167, 2.095, 1.006, 0.352, plinth)
  k.box(0, 0.871, 0.185, 2.095, 0.084, 0.396, coping)
  for (const y of [0.965, 2.238]) k.box(0, y, 0.347, 1.982, 0.046, 0.054, iron)
  for (const s of [-1, 1]) {
    const x = s * 0.969
    k.box(x, 1.613, 0.347, 0.058, 1.413, 0.058, iron)
    k.box(x, 2.316, 0.347, 0.085, 0.056, 0.085, iron)
    k.cyl(x, 2.422, 0.347, 0.005, 0.044, 0.162, iron, 4)
  }
  // Two facets per bar keep a silhouette along the passage as well
  // as from the opposite wall. The back faces the masonry.
  for (let i = -6; i <= 6; i++) {
    const x = i * 0.138
    const low: V = [x, 0.907, 0.366],
      high: V = [x, 2.256, 0.366]
    for (const s of [-1, 1]) {
      const u = x + s * 0.017
      const a: V = [u, 0.907, 0.332],
        b: V = [u, 2.256, 0.332]
      const p: V = [x + s * 0.037, 2.255, 0.328]
      const q: V = [x, 2.255, 0.38]
      const tip: V = [x, 2.412, 0.347]
      if (s < 0) {
        k.tri(a, low, high, iron)
        k.tri(a, high, b, iron)
        k.tri(p, q, tip, iron)
      } else {
        k.tri(low, a, b, iron)
        k.tri(low, b, high, iron)
        k.tri(q, p, tip, iron)
      }
    }
  }
}

// In George Rex's south view the outer pilasters stand on two continuous
// courses. Warm replacements near the steps and a few grey patches cross
// the rhythm of the bays. Keep the central projection behind the steps.
function southPlinth(k: Kit, bay: number) {
  const inner = 1.5 * bay + 1.193 / 2,
    outer = 17.48,
    z = 0.3925
  const grey = 'honedStone:#817f7c',
    buff = 'honedStone:#9e917f',
    pale = 'honedStone:#9e9a94',
    bed = 'honedStone:#8e8981'
  const shade = (x: number, y: number) => {
    const damp = Math.max(0, 1 - y / 0.48)
    const streak = Math.max(0, 1 - Math.abs(x - 9.64 - 0.56 * y), 1 - Math.abs(x + 11.98 + 0.29 * y))
    const splash = Math.max(0, 1 - Math.abs(x - 13.3) / 1.48, 1 - Math.abs(x - 16.65))
    return 1 - 0.19 * damp - 0.27 * streak - 0.18 * splash * (1.1 - y)
  }
  k.box(0, 0.449, 0.024, 2 * inner, 0.923, 0.122, plinth)
  // Estimate the main breaks from the 3.28 m bays and space the smaller
  // joints evenly between them. The lower buff repair sits under a pier.
  function course(left: number, low: number, high: number, spans: [number, string, ...string[]][]) {
    const blocks: [number, string][] = []
    let start = left
    for (const [end, ...stones] of spans) {
      const length = (end - start) / stones.length
      stones.forEach((tint, i) => blocks.push([start + length * (i + 1), tint]))
      start = end
    }
    ashlarCourse(k, left, low, high, z, blocks, shade)
  }
  course(-outer, -0.06, 0.48, [
    [-14.04, bed, pale, buff],
    [-11.76, bed, grey],
    [-inner, bed, pale, bed, grey, bed, grey],
  ])
  course(-outer, 0.48, 0.91, [
    [-12.17, pale, bed, buff, bed],
    [-8.97, pale, bed, grey],
    [-inner, bed, pale, bed],
  ])
  course(inner, -0.06, 0.48, [
    [8.95, bed, grey, bed, pale],
    [10.69, bed, grey],
    [11.95, buff],
    [outer, bed, grey, bed, grey, bed],
  ])
  course(inner, 0.48, 0.91, [
    [8.1, bed, buff, grey],
    [10.74, pale, bed, grey],
    [13.26, pale, bed, grey],
    [outer, bed, pale, bed, grey],
  ])
  for (const s of [-1, 1]) {
    k.at(s * outer, 0, 0, (s * Math.PI) / 2, () => {
      const l = s > 0 ? -z : -0.07,
        r = s > 0 ? 0.07 : z
      ashlarCourse(k, l, -0.06, 0.48, 0, [[r, bed]], shade)
      ashlarCourse(k, l, 0.48, 0.91, 0, [[r, s > 0 ? grey : pale]], shade)
    })
    // Only the exposed ledges between the pier bases need a top.
    for (let i = 0; i < 4; i++) {
      const l = s * ((1.5 + i) * bay + 1.193 / 2),
        r = s * (i === 3 ? 16.4 : (2.5 + i) * bay - 1.193 / 2)
      const a: V = [Math.min(l, r), 0.91, z],
        c: V = [Math.max(l, r), 0.91, -0.026]
      k.tri(a, [c[0], 0.91, z], c, bed)
      k.tri(a, c, [a[0], 0.91, c[2]], bed)
    }
  }
}

function front(k: Kit, wide: boolean, entry: boolean) {
  const count = wide ? 9 : 3,
    bay = wide ? 3.28 : 3.43
  const end = wide ? 17.38 : 6.92
  const start = (-count * bay) / 2
  const ped = wide ? 6.05 : 6.35
  const south = wide && entry
  if (south) southPlinth(k, bay)
  else k.box(0, 0.449, 0.024, 2 * end, 0.923, 0.122, plinth)
  for (let i = 0; i < count; i++) {
    const offset = i - (count - 1) / 2
    k.at(offset * bay, 0, 0, 0, () => {
      const door = entry && offset === 0
      const underPortico = entry && Math.abs(offset) <= 1
      if (underPortico) recess(k, bay)
      if (door) doorway(k)
      else sash(k, false, i)
      hood(k, offset % 2 !== 0, door)
      sash(k, true, i, underPortico)
      if (wide && !entry) passageGuard(k)
    })
  }
  for (const s of [-1, 1]) {
    k.box(s * (end - 0.44), 6, 0.116, 0.84, 11.94, 0.24, ashlar)
    const foot = south ? 0.91 : 0.006
    k.box(s * (end - 0.44), (1.186 + foot) / 2, 0.16, 1.08, 1.186 - foot, 0.46, plinth)
    // The narrower end pilasters meet at right angles at the corner.
    corinthianCapital(k, s * (end - 0.44), 9.641, 0.236, false, capital, 1.052)
  }
  for (let i = 0; i <= count; i++) {
    const x = start + i * bay,
      center = Math.abs(x) < bay * 2
    const z = center ? 0.42 : 0.165
    if (center) shaft(k, x)
    else k.box(x, 5.59, 0.115, 1.01, 8.81, 0.167, ashlar)
    const foot = south && !center ? 0.91 : 0
    k.box(x, (1.06 + foot) / 2, 0.15, 1.193, 1.06 - foot, z + 0.32, plinth)
    k.box(x, 1.103, 0.144, 1.31, 0.144, z + 0.43, carved)
    k.box(x, 1.236, 0.136, 1.14, 0.132, z + 0.4, ashlar)
    corinthianCapital(k, x, 9.641, center ? 0.148 : 0.199, center, capital)
  }
  // The portico stands forward over the central three arches.
  if (entry) k.box(0, 11.481, 0.235, 2 * ped - 0.59, 1.29, 0.518, ashlar)
  // The soffit behind the dentils and the two narrow rebates continue
  // round the break in the frieze. Keep them behind the front edges.
  for (const [y, h, z] of [
    [11.294, 0.069, 0.25],
    [11.705, 0.083, 0.293],
    [12.02, 0.278, 0.319],
  ]) {
    k.box(0, y, z / 2, 2 * end, h, z, rebate)
    if (entry) k.box(0, y, z + 0.129, 2 * ped - 0.46, h, 0.36, rebate)
  }
  if (entry) k.box(0, 10.895, 0.286, 2 * ped - 0.58, 0.126, 0.53, sheltered)
  for (const [y, h, d] of [
    [11.017, 0.113, 0.452],
    [11.371, 0.081, 0.418],
    [11.824, 0.129, 0.541],
    [12.24, 0.183, 0.808],
    [12.407, 0.084, 0.958],
  ]) {
    k.box(0, y, 0.147, 2 * end + 0.155, h, d, carved)
    if (entry) k.box(0, y, 0.456, 2 * ped - 0.423, h + 0.018, d, carved)
  }
  for (let x = -end + 0.18; x < end; x += 0.429)
    k.box(x, 12.029, entry && Math.abs(x) < ped - 0.21 ? 0.699 : 0.39, 0.19, 0.195, 0.31, ashlar)
  if (entry) {
    k.tri([-ped, 12.43, 0.55], [ped, 12.43, 0.55], [0, 15.36, 0.55], photograph, [
      uv(501, 335),
      uv(933, 289),
      uv(708, 217),
    ])
    for (const s of [-1, 1]) {
      k.box(
        s * ped * 0.5,
        13.944,
        0.421,
        Math.hypot(ped, 2.934) + 0.33,
        0.195,
        0.775,
        carved,
        0,
        0,
        Math.atan2(-s * 2.934, ped)
      )
      k.box(
        s * ped * 0.5,
        14.078,
        0.422,
        Math.hypot(ped, 2.934) + 0.458,
        0.089,
        0.864,
        ashlar,
        0,
        0,
        Math.atan2(-s * 2.934, ped)
      )
    }
    for (let t = 0; t < 6; t++) {
      const width = 10.85 - t * 0.12,
        depth = 1.92 - t * 0.292
      k.box(0, 0.052 + t * 0.159, 0.94 - t * 0.151, width, 0.106, depth, coping)
      k.box(0, 0.132 + t * 0.159, 0.94 - t * 0.151, width + 0.04, 0.054, depth + 0.04, reveal)
    }
  }
  for (const s of [-1, 1]) {
    const left = entry ? ped : 0,
      right = end - 0.22
    const span = right - left,
      sections = Math.ceil(span / 3.14)
    for (const y of [12.53, 13.632]) k.box(s * (left + right) * 0.5, y, -0.032, span, 0.167, 0.448, coping)
    for (let j = 0; j <= sections; j++) {
      const x = s * (left + (span * j) / sections)
      k.box(x, 13.072, -0.052, 0.512, 1.24, 0.418, ashlar)
      if (j === sections) break
      for (let m = 1; m <= 5; m++) {
        const u = x + (((s * span) / sections) * m) / 6
        k.cyl(u, 13.058, -0.021, 0.068, 0.093, 0.939, carved, 8)
        k.cyl(u, 12.924, -0.021, 0.142, 0.085, 0.35, ashlar, 8)
        k.cyl(u, 13.215, -0.021, 0.081, 0.146, 0.227, carved, 8)
      }
    }
  }
  if (entry)
    for (const [x, y] of [
      [0, 15.35],
      [-ped + 0.44, 13.57],
      [ped - 0.44, 13.57],
    ]) {
      k.box(x, y + 0.206, 0.161, 0.753, 0.435, 0.69, ashlar)
      k.cyl(x, y + 0.506, 0.161, 0.119, 0.226, 0.176, coping, 12)
      k.cyl(x, y + 0.817, 0.161, 0.34, 0.119, 0.458, urn, 16)
      k.cyl(x, y + 1.071, 0.161, 0.381, 0.381, 0.064, coping, 16)
      k.cyl(x, y + 1.189, 0.161, 0.143, 0.344, 0.18, urn, 16)
      k.ball(x, y + 1.391, 0.161, 0.11, 0.158, 0.11, urn)
    }
}

export function senateHouse(k: Kit) {
  k.at(-7.154, 0, -170.77, 0.069, () => {
    k.box(0, 6, -0.005, 34.735, 12.05, 13.8, ashlar)
    for (const s of [-1, 1]) {
      k.at(0, 0, s * 6.915, s > 0 ? 0 : Math.PI, () => front(k, true, s === 1))
      k.at(s * 17.372, 0, 0, (s * Math.PI) / 2, () => front(k, false, s === 1))
      k.box(0, 13.272, s * 3.296, 34.42, 0.159, 6.99, 'slate:#e1e1e0', s * 0.31)
    }
  })
}
