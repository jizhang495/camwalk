import type { Kit } from '../kit'
import { beam } from '../regional/conduitShell'
import { panel } from '../wallPanel'
import { revolving } from './scienceParkGatewayParts'
import { lounge } from './scienceParkNorthParts'
import { clear, silver } from './scienceParkOfficeParts'
import { along, glazing } from './trinityCentreParts'

const white = 'render:#e3e0d7',
  metal = 'metal:#919194',
  slate = 'matte:#393739'
const centre = [1.241, -3.284] as const
type Point = [number, number, number]

// The 2026 letting shows open treads winding over the chairs. Each end
// of a tread meets its own stringer, leaving a clear opening in the middle.
function stair(k: Kit) {
  const step = (2 * Math.PI) / 29,
    rise = 5.073 / 28
  let a = -1.176
  for (let i = 0; i < 28; i++) {
    const y = 0.118 + (i + 1) * rise,
      b = a + (i === 11 ? -2 : -1) * step
    const at = (r: number, t: number): Point => [r * Math.cos(t), y, r * Math.sin(t)]
    const inner = 0.918,
      outer = 1.779
    k.tri(at(inner, a), at(outer, a), at(outer, b), silver)
    k.tri(at(inner, a), at(outer, b), at(inner, b), silver)
    beam(k, at(inner, a), at(outer, a), 0.054, 0.048, silver)
    for (const r of [inner, outer]) {
      const [x, , z] = at(r, a),
        [u, , v] = at(r, b)
      beam(k, [x, y - 0.125, z], [u, y + rise - 0.125, v], 0.184, 0.056, silver)
      if (i % 3 === 0 || i === 11) k.rod(x, y - 0.105, z, x, y + 1.04, z, 0.019, metal, 5)
      for (const h of [0.331, 0.677, 1.028])
        k.rod(x, y + h, z, u, y + h + rise, v, h > 1 ? 0.024 : 0.013, silver, 5)
    }
    a = b
  }
}

// Red lining wraps around a tall band of glass blocks. The tower is
// visible above the roof, but only the entrance hall is furnished.
function tower(k: Kit) {
  const red = 'render:#d52f2d',
    light = 'light:#fff2d6'
  for (let i = 0; i < 14; i++) {
    const at = (j: number): [number, number] => [
      2.917 * Math.cos(1.128 + 0.19 * j),
      2.917 * Math.sin(1.128 + 0.19 * j),
    ]
    along(k, at(i), at(i + 1), (w) => {
      if (i >= 3 && i < 7) {
        panel(k, w / 2, 4.207, 0, w, 8.412, 'glass:#bbc6c2')
        for (let j = 0; j < 3; j++) k.box((w * j) / 3, 4.21, 0.021, 0.012, 8.418, 0.037, silver)
        for (let j = 1; j < 44; j++) panel(k, w / 2, 0.192 * j, 0.018, w, 0.014, silver)
      } else {
        k.box(w / 2, 4.119, -0.095, w + 0.026, 8.561, 0.198, red)
        if (i === 2 || i === 7 || i === 10)
          k.cyl(w / 2, 4.662, 0.086, 0.183, 0.183, 0.137, light, 12, Math.PI / 2)
      }
    })
  }
  k.cyl(0, 10.438, 0, 3.002, 3.002, 4.329, 'stock:#c99e6b', 24)
  k.cyl(0, 12.624, 0, 3.067, 3.067, 0.123, metal, 24)
  k.cyl(0, 0.111, 0, 2.731, 2.731, 0.014, 'matte:#c6ad97', 28)
  k.cyl(0, 0.121, 0, 2.471, 2.471, 0.012, slate, 28)
  for (const [x, z] of [
    [1.395, 0.232],
    [0.924, 1.092],
    [0.064, 1.406],
    [-0.957, 0.795],
  ]) {
    k.at(x, 0.126, z, Math.atan2(-x, -z), () => lounge(k, 0.796, 'matte:#263969'))
  }
  k.cyl(0.153, 0.378, -0.305, 0.063, 0.084, 0.507, metal, 8)
  k.cyl(0.153, 0.628, -0.305, 0.487, 0.487, 0.033, 'matte:#cdbaaa', 18)
  stair(k)
}

function desk(k: Kit) {
  // A curved glazed counter screens the private offices.
  const point = (i: number): [number, number] => [
    3.214 * Math.sin(0.947 + i * 0.159),
    -7.908 + 3.214 * Math.cos(0.947 + i * 0.159),
  ]
  for (let i = 0; i < 7; i++) {
    along(k, point(i), point(i + 1), (w) => {
      k.box(w / 2, 0.633, -0.079, w + 0.029, 1.113, 0.172, white)
      k.box(w / 2, 0.941, 0.119, w + 0.06, 0.064, 0.341, 'matte:#d5cdc2')
      panel(k, w / 2, 2.083, -0.036, w, 1.803, clear)
      k.box(w / 2, 3.643, -0.066, w + 0.042, 1.346, 0.159, white)
      if (i === 1 || i === 4) {
        k.box(w / 2, 0.981, 0.171, 0.317, 0.019, 0.215, 'matte:#526789')
        k.box(w / 2, 0.995, 0.175, 0.282, 0.012, 0.198, 'matte:#eeeae1')
      }
      if (i % 3 === 0) k.box(0, 2.084, 0.018, 0.041, 1.867, 0.078, silver)
    })
  }
  // Light lining seen behind the curved reception screen.
  k.box(1.922, 2.128, -7.522, 0.147, 4.076, 3.641, 'matte:#decdb8')
  k.at(2.908, 0, -6.54, 1.125, () => {
    k.box(0, 1.069, 0.074, 1.068, 0.184, 0.046, 'metal:#d6d5cd')
    k.sign(0, 1.072, 0.104, 1.037, 0.097, '418 Cambridge Science Park', 'transparent', '#373836')
  })
}

function entranceFittings(k: Kit) {
  // Two extinguishers in a red stand beside the door to the stairs.
  k.at(3.541, 0.128, -3.062, 2.591, () => {
    const red = 'enamel:#b91e27'
    k.box(0, 0.053, 0, 0.464, 0.108, 0.254, red)
    k.box(0, 0.375, -0.094, 0.439, 0.622, 0.042, red)
    for (const x of [-0.105, 0.105]) {
      k.cyl(x, 0.324, 0.027, 0.085, 0.085, 0.477, red, 8)
      k.cyl(x, 0.586, 0.027, 0.038, 0.078, 0.043, red, 8)
      k.box(x, 0.636, 0.029, 0.118, 0.027, 0.058, 'matte:#272625')
      k.box(x, 0.335, 0.112, 0.082, 0.184, 0.009, 'enamel:#f4f1db')
    }
  })
  k.box(5.152, 0.587, -2.128, 0.084, 1.013, 0.091, silver)
  k.box(5.152, 1.174, -2.128, 0.261, 0.207, 0.074, 'matte:#e2dad0', 0.266)
  k.box(4.33, 2.562, -0.833, 0.134, 0.083, 0.011, 'light:#eaf4e5')
}

export function reception(k: Kit, w: number) {
  k.box(3.701, -0.026, -4.708, 11.614, 0.258, 9.439, slate)
  k.box(3.7, 8.417, -4.508, 11.682, 0.211, 9.976, white)
  k.box(3.69, 4.162, -9.39, 11.657, 8.536, 0.126, white)
  k.box(w, 4.162, -4.651, 0.193, 8.532, 9.519, white)
  k.box(-1.916, 4.164, -6.312, 0.164, 8.507, 6.178, white)
  k.box(4.443, 10.012, -3.436, 10.198, 3.253, 8.321, 'stock:#c99e6b')
  k.box(4.431, 11.713, -3.603, 11.531, 0.171, 10.522, silver)
  k.at(2.526, 0, -0.724, 0, () => {
    glazing(k, w - 2.526, 8.304, 6, clear, silver)
    for (let j = 0; j < 8; j++) k.box((w - 2.526) / 2, 2.493 + j * 0.793, 0.006, w - 2.526, 0.069, 0.154, metal)
    k.box(1.812, 2.364, -0.038, 1.237, 0.138, 0.164, metal)
    k.box(1.827, 2.569, -0.046, 0.382, 0.142, 0.081, 'metal:#76a883')
    k.box(1.812, 0.119, -0.813, 1.473, 0.025, 1.486, 'matte:#292a27')
  })
  k.at(6.67, -0.068, 0, 0, () => revolving(k, 0))
  k.box(6.674, 0.117, -4.385, 2.559, 0.026, 2.402, 'matte:#292724')
  k.box(1.232, 5.083, -7.086, 6.124, 0.221, 4.514, white)
  k.box(2.802, 5.083, -4.468, 2.861, 0.221, 0.751, white)
  k.at(centre[0], 0, centre[1], 0, () => tower(k))
  entranceFittings(k)
  desk(k)
}
