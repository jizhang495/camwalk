import { terrain, type Kit } from '../kit'
import { archLine, plate, ribbon, tileSlope, type Arch, type Pt } from './bodleyMasonry'
import { coat } from './homeFinish'
import { apse, arcade, aisle, curve, lobby, pews, porch } from './stMarksPlan'

// St Mark’s, Newnham. REACH Ely case study pp. 5, 7 and 8, especially
// the reverse view from the choir. The church is open daily for prayer.
// https://stmarksnewnham.org/ and https://stmarksnewnham.org/history/
const pale = 'portland:#ebdfc7'
const stone = 'portland:#d3c3ac'
const brick = coat('brick:#c28a6e:#d6bca2:0.46').tint
const red = coat('brick:#ac6047:#cca78f:0.52').tint
const oak = 'weatheredOak:#aa6d42'
const dark = 'weatheredOak:#673e2b'
const light = 'weatheredOak:#e6ba80'
const brass = 'metal:#dbb366'
const iron = 'metal:#51433a'
const west = Math.PI / 2

// Two orders of brick step around a deep open arch, returning round the
// soffit. The chancel arch spans the full nave and rises into the gable.
function arch(k: Kit, a: Arch, width: number, h: number, depth: number, peak = h) {
  const half = width / 2
  const outline: Pt[] = [
    [a.x - half, a.spring],
    [a.x - half, h],
  ]
  if (peak > h) outline.push([a.x, peak])
  outline.push([a.x + half, h], [a.x + half, a.spring], ...archLine(a))
  plate(k, outline, [], 0, brick)
  plate(k, outline, [], -depth, brick)
  ribbon(k, archLine(a, 0.062), 0.128, -depth, 0.009, red)
  for (const [start, end] of [
    [-0.039, 0.044],
    [0.039 - depth, -0.044 - depth],
  ])
    ribbon(k, archLine(a, 0.198), 0.103, start, end, red)
}

function nave(k: Kit) {
  for (const s of [-1, 1]) {
    const z = s * aisle
    k.at(0, 0, z + 0.207, 0, () => {
      for (let i = 1; i < arcade.length; i++) {
        const span = arcade[i] - arcade[i - 1]
        arch(
          k,
          { x: arcade[i] - 0.5 * span, w: span - 0.535, sill: 0, spring: 3.374, apex: 5.77 },
          span,
          6.612,
          0.414
        )
      }
    })
    for (const x of arcade) {
      k.cyl(x, 1.612, z, 0.269, 0.302, 3.38, pale, 12)
      k.cyl(x, 3.239, z, 0.382, 0.274, 0.166, pale, 12)
      k.cyl(x, 3.359, z, 0.396, 0.398, 0.078, stone, 12)
      terrain(k, () => k.cyl(x, 0.187, z, 0.302, 0.383, 0.298, stone, 12))
    }
    // Aisle timbers span to the side walls. Small rafters sit just under
    // the tile courses of the exterior shell.
    tileSlope(
      k,
      [4.27, 4.543, s * 4.987],
      [23.724, 4.543, s * 4.987],
      [23.724, 6.4, s * 3.58],
      [4.27, 6.4, s * 3.58],
      dark
    )
    tileSlope(k, [4.26, 9.207, s * 3.58], [23.73, 9.207, s * 3.58], [23.73, 14.513, 0], [4.26, 14.513, 0], dark)
    for (let i = 0; i <= 27; i++) {
      const x = 4.409 + 0.708 * i
      k.rod(x, 4.382, s * 5.02, x, 6.372, s * 3.525, 0.065, oak, 4)
      if (i % 2 === 0) k.rod(x, 9.171, s * 3.539, x, 14.473, 0, 0.084, oak, 4)
    }
    for (const x of arcade) {
      k.box(x, 9.102, z, 0.217, 0.941, 0.153, dark)
      k.rod(x, 8.791, z, x, 11.218, s * 1.976, 0.124, dark, 4)
      if (s > 0) k.box(x, 11.177, 0, 0.212, 0.19, 4.309, dark)
    }
  }
  k.at(4.692, 0, 0, west, () =>
    arch(k, { x: 0, w: 6.08, sill: 0, spring: 4.12, apex: 10.31 }, 7.26, 9.363, 0.406, 14.61)
  )
  // Taller, uninterrupted shoulders carry the arch above the capitals.
  for (const s of [-1, 1]) k.box(4.49, 3.725, s * 3.333, 0.407, 0.809, 0.581, red)
  const edges: Pt[] = [[4.27, -3.629], [4.27, -5.176], ...apse, [4.27, 5.02], [4.27, 3.629]]
  for (let i = 1; i < edges.length; i++) {
    const [x, z] = edges[i - 1],
      [u, v] = edges[i]
    k.tri([x, 8.978, z], [u, 8.978, v], [4.263, 12.41, 0], dark)
    if (i < 2 || i === edges.length - 1) continue
    k.rod(x, 8.922, z, 4.267, 12.352, 0, 0.091, oak, 4)
  }
  // Crucifix on the column beside the pulpit and a memorial on the
  // south return. Leave lettering and individual names out.
  k.box(8.963, 2.981, 3.334, 0.047, 0.502, 0.041, dark)
  k.box(8.963, 3.102, 3.334, 0.047, 0.041, 0.319, dark)
  k.box(5.681, 2.397, -4.979, 0.752, 1.026, 0.083, dark)
  k.box(5.681, 2.397, -4.926, 0.667, 0.921, 0.027, stone)
  k.box(5.681, 2.764, -4.901, 0.527, 0.049, 0.035, brass)
}

// Ground-relative paving keeps both thresholds flush. The pale runner and
// inlaid floor continue between opposed choir stalls to the low sanctuary.
function floor(k: Kit) {
  const patch = (ring: Pt[], h: number, tint: string) => {
    for (let i = 2; i < ring.length; i++) {
      const uv = [ring[0], ring[i - 1], ring[i]]
      const [a, b, c] = uv.map(([x, z]): [number, number, number] => [x, h, z])
      k.tri(a, b, c, tint, uv)
    }
  }
  const slab = (a: number, b: number, l: number, r: number, h: number, tint: string) =>
    patch(
      [
        [a, l],
        [a, r],
        [b, r],
        [b, l],
      ],
      h,
      tint
    )
  patch(apse, 0.129, 'flags:#d7c5b0')
  slab(3.45, 8.31, -4.981, 4.981, 0.053, 'herringbone:#ad6145')
  slab(8.3, lobby, -4.968, 4.968, 0.053, 'herringbone:#b7835b')
  slab(3.48, pews[0] - 0.58, -1.209, 1.209, 0.076, 'matte:#eee1c9')
  slab(pews[0] - 0.58, lobby, -0.814, 0.814, 0.072, 'matte:#e2d6be')
  slab(lobby, 24.235, -4.31, porch, 0.047, 'flags:#d6cdc0')
  patch(curve, 0.053, 'flags:#d6cdc0')
  slab(21.997, 24.036, porch - 0.996, porch, 0.058, 'matte:#53473d')
  for (const s of [-1, 1]) {
    slab(8.31, lobby, s * 3.322, s * 4.834, 0.063, 'herringbone:#db9e65')
    slab(3.51, 8.292, s * 1.133, s * 1.218, 0.086, '#49393a')
  }
  for (let i = 0; i < 3; i++) k.box(8.646 - 0.222 * i, 0.085 + 0.028 * i, 0, 0.232, 0.064, 1.803, stone)
}

function entrance(k: Kit) {
  // Gallery with a light oak parapet and a stair rising behind the south
  // return. The old nave door is directly opposite the altar.
  for (const s of [-1, 1]) {
    k.box(lobby - 0.11, 1.457, s * 3.091, 0.263, 3.628, 3.853, brick)
    k.box(lobby - 0.11, 1.331, s * 1.161, 0.31, 3.03, 0.079, iron)
    k.box(lobby - 0.11, 2.389, s * 0.566, 0.165, 0.096, 1.172, iron)
  }
  k.box(lobby - 0.11, 2.901, 0, 0.28, 0.669, 2.34, brick)
  k.box(20.915, 2.96, 0, 1.848, 0.224, 5.561, light)
  k.box(20.083, 3.644, 0, 0.154, 1.24, 5.563, light)
  for (const y of [3.068, 4.237]) k.box(20.082, y, 0, 0.187, 0.079, 5.621, oak)
  for (let i = -3; i <= 3; i++) k.box(19.996, 3.644, 0.727 * i, 0.027, 1.132, 0.018, oak)
  k.box(19.971, 3.704, 0, 0.046, 0.466, 0.058, brass)
  k.box(19.971, 3.776, 0, 0.046, 0.065, 0.306, brass)
  for (let i = 0; i < 11; i++) k.box(20.943, 0.139 + i * 0.246, -1.449 - i * 0.186, 1.103, 0.198, 0.207, oak)
  k.rod(20.348, 0.995, -1.412, 20.348, 3.71, -3.411, 0.034, iron, 6)
  for (let i = 0; i < 6; i++) k.box(20.341, 0.527 + i * 0.502, -1.443 - i * 0.377, 0.032, 0.897, 0.032, iron)
  // A notice board and table in the rounded bay, visible through the glass.
  k.box(21.556, 1.664, -2.44, 0.039, 1.03, 1.761, dark)
  for (let i = 0; i < 8; i++)
    k.box(
      21.583,
      1.452 + (i % 2) * 0.42,
      -3.038 + Math.floor(i / 2) * 0.409,
      0.018,
      0.326,
      0.263,
      i % 5 ? '#e4dcc6' : '#f2bf7a'
    )
  k.box(22, 0.8, -2.33, 0.719, 0.062, 1.818, oak)
  for (const u of [-0.29, 0.29])
    for (const z of [-0.841, 0.841]) k.box(22 + u, 0.409, -2.33 + z, 0.059, 0.769, 0.059, dark)
  for (let i = 0; i < 3; i++)
    k.box(
      22,
      0.855,
      -2.893 + 0.548 * i,
      0.226,
      0.047,
      0.292,
      ['#efe6d8', '#87514c', '#e8cd91'][i],
      0,
      i * 0.143
    )
}

function seating(k: Kit) {
  for (const s of [-1, 1]) {
    const z = 1.89 * s
    for (const x of pews) {
      k.box(x, 0.475, z, 0.421, 0.075, 2.167, oak)
      k.box(x + 0.185, 0.611, z, 0.072, 0.674, 2.106, dark, 0, 0, -0.126)
      k.box(x + 0.229, 0.952, z, 0.091, 0.079, 2.193, oak)
      for (const e of [-1.057, 1.057]) {
        k.box(x, 0.395, z + e, 0.514, 0.694, 0.083, dark)
        k.box(x + 0.184, 0.782, z + e, 0.183, 0.341, 0.083, oak)
        k.box(x - 0.06, 0.733, z + e, 0.353, 0.076, 0.083, oak)
      }
      for (const j of [-1, 0, 1]) k.box(x + 0.238, 0.768, z + j * 0.669, 0.042, 0.227, 0.15, '#913737')
    }
    // Short choir desks, turned to face one another on the sanctuary side.
    k.box(6.65, 0.507, s * 1.292, 3.164, 0.918, 0.108, light)
    k.box(6.65, 0.969, s * 1.327, 3.183, 0.071, 0.373, oak, -s * 0.211)
    for (let n = 0; n < 5; n++) {
      const x = 5.39 + n * 0.629
      k.box(x, 0.489, s * 2.227, 0.517, 0.073, 0.433, '#983c34')
      k.box(x, 0.677, s * 2.416, 0.497, 0.644, 0.052, oak)
      k.box(x, 0.805, s * 2.378, 0.443, 0.266, 0.033, '#a44138')
      for (const dx of [-0.221, 0.221]) k.box(x + dx, 0.272, s * 2.167, 0.042, 0.448, 0.335, oak)
      k.box(x, 0.979, s * 1.276, 0.303, 0.043, 0.208, n % 2 ? '#72302a' : '#d4c9ac')
    }
  }
  // Octagonal bowl under the west gallery.
  k.cyl(20.81, 0.489, 2.44, 0.193, 0.267, 0.872, pale, 8)
  k.cyl(20.81, 0.92, 2.44, 0.422, 0.19, 0.281, pale, 8)
  k.cyl(20.81, 1.08, 2.44, 0.423, 0.423, 0.091, stone, 8)
  k.cyl(20.81, 1.131, 2.44, 0.339, 0.339, 0.021, '#70685c', 8)
}

function organ(k: Kit) {
  // As seen from the chancel. Gold pipes in an asymmetric natural oak
  // case occupy the first opening in the north arcade.
  k.box(6.521, 1.175, 4.152, 3.621, 2.371, 1.541, oak)
  k.box(6.521, 3.654, 3.799, 3.632, 2.724, 0.584, '#342920')
  k.box(6.521, 5.007, 3.803, 1.277, 1.027, 0.579, '#342920')
  for (let i = -11; i <= 11; i++) {
    const x = 6.52 + i * 0.139
    const top = 5.489 - Math.abs(i) * 0.143 - (i % 5 === 0 ? 0.027 : 0.232)
    const a = 2.633
    k.cyl(x, (a + top) / 2, 3.454, 0.055, 0.055, top - a, brass, 7)
    k.cyl(x, 2.497, 3.454, 0.055, 0.014, 0.272, brass, 7)
  }
  for (const y of [2.276, 3.311]) k.box(6.52, y, 3.364, 3.526, 0.114, 0.087, dark)
  k.box(6.517, 1.718, 3.343, 1.573, 1.051, 0.091, dark)
  k.box(6.51, 1.212, 3.192, 1.324, 0.055, 0.246, '#eee5ce')
  for (const x of [5.295, 7.755]) k.box(x, 1.27, 3.341, 0.657, 1.771, 0.092, light)
}

// Low carved stone rails, mosaic bands at the east end and a green frontal.
// Leave the central route clear where the parish omitted a rood screen.
function sanctuary(k: Kit) {
  for (const s of [-1, 1]) {
    k.box(8.41, 0.511, s * 1.956, 0.219, 1.063, 2.191, pale)
    k.box(8.41, 1.053, s * 1.956, 0.308, 0.106, 2.218, stone)
    for (let i = 0; i < 6; i++) {
      const z = s * (1.049 + 0.349 * i)
      k.box(8.535, 0.64, z, 0.032, 0.354, 0.223, stone)
      k.box(8.535, 0.819, z, 0.032, 0.155, 0.155, stone, Math.PI / 4)
    }
  }
  k.cyl(8.68, 0.89, 2.44, 0.559, 0.503, 1.616, pale, 8)
  k.cyl(8.68, 1.691, 2.44, 0.633, 0.573, 0.119, stone, 8)
  k.cyl(8.68, 1.792, 2.44, 0.62, 0.623, 0.087, dark, 8)
  k.box(8.842, 1.961, 2.44, 0.294, 0.39, 0.373, '#385a3c')
  k.box(8.994, 1.966, 2.44, 0.027, 0.258, 0.031, brass)
  k.box(8.994, 2.046, 2.44, 0.027, 0.033, 0.206, brass)
  // Short altar platform and folded green frontal.
  k.box(1.931, 0.242, 0, 1.712, 0.283, 2.382, pale)
  k.box(1.983, 0.903, 0, 1.219, 1.09, 1.741, light)
  k.box(1.983, 1.499, 0, 1.254, 0.128, 1.783, '#ffefdc')
  k.box(2.612, 0.998, 0, 0.045, 1.038, 1.684, '#2b603e')
  for (const z of [-0.758, 0.758]) k.box(2.644, 0.995, z, 0.021, 1.025, 0.023, brass)
  for (let i = -4; i <= 4; i++) k.box(2.636, 0.989, i * 0.155, 0.026, 0.963, 0.022, '#386945')
  k.box(2.314, 1.617, -0.26, 0.261, 0.067, 0.471, '#e8dbbc', 0, 0, -0.271)
  for (let i = 1; i < apse.length; i++) {
    const [a, b] = apse[i - 1],
      [u, v] = apse[i]
    const span = Math.hypot(a - u, b - v)
    // Face towards the centre of the chancel.
    k.at((a + u) / 2, 0, (b + v) / 2, Math.atan2(b - v, u - a), () => {
      const y = i === 3 ? 3.324 : i % 2 ? 1.938 : 3.094
      k.box(0, y * 0.5, -0.391, span - 0.053, y, 0.187, pale)
      const n = Math.floor((span - 0.075) / 0.274)
      for (const h of [1.507, y - 0.337]) {
        k.box(0, h, -0.504, span - 0.059, 0.206, 0.048, '#6c6653')
        for (let j = 0; j < n; j++)
          k.box((j - (n - 1) * 0.5) * 0.271, h, -0.539, 0.123, 0.123, 0.026, '#e5dcc0', 0, 0, Math.PI / 4)
      }
    })
  }
  k.box(1.043, 1.847, 0, 0.297, 2.752, 1.736, stone)
  for (const z of [-0.764, 0.764]) k.box(1.244, 1.897, z, 0.148, 2.948, 0.133, pale)
  k.box(1.233, 2.211, 0, 0.071, 1.643, 0.117, '#836649')
  k.box(1.233, 2.608, 0, 0.071, 0.104, 0.953, '#836649')
  k.cyl(1.296, 2.611, 0, 0.137, 0.137, 0.051, brass, 8, Math.PI / 2)
  for (const s of [-1, 1]) {
    k.cyl(1.871, 1.728, s * 0.659, 0.042, 0.098, 0.336, brass, 6)
    k.cyl(1.871, 2.105, s * 0.659, 0.032, 0.032, 0.42, '#fff3da', 6)
  }
}

function chandeliers(k: Kit) {
  for (const x of [5.51, 9.38, 12.24, 17.19]) {
    for (const s of [-1, 1]) {
      const z = s * 1.94
      const h = x < 6 ? 3.34 : x < 10 ? 3.965 : 4.193
      k.cyl(x, (h + 11.42) * 0.5, z, 0.018, 0.018, 11.42 - h, iron, 4)
      k.cyl(x, h, z, 0.113, 0.111, 0.369, brass, 6)
      for (let i = 0; i < 6; i++) {
        const theta = (i * Math.PI) / 3,
          dx = 0.792 * Math.sin(theta),
          dz = 0.792 * Math.cos(theta)
        k.rod(x, h, z, x + dx, h + 0.048, z + dz, 0.041, iron, 4)
        k.cyl(x + dx, h + 0.007, z + dz, 0.04, 0.051, 0.125, brass, 5)
        k.cyl(x + dx, h - 0.101, z + dz, 0.039, 0.069, 0.131, 'light:#ffefcf', 6)
      }
    }
  }
}

export function stMarksNave(k: Kit) {
  nave(k)
  chandeliers(k)
  entrance(k)
  terrain(k, () => {
    floor(k)
    seating(k)
    sanctuary(k)
    organ(k)
  })
}
