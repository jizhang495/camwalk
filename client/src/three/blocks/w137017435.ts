import type { BuildingDetail } from './types'
import type { Kit } from '../kit'
import type { Vec2 } from '../../geo'
import { terrain } from '../kit'
import { length } from '../roadPlan'
import { foundationLevel, wallFooting } from '../foundations'
import { panel } from '../wallPanel'
import { hopper, onEdge } from './caiusCourts'

// The December 2025 aerial shows the stepped inner face, two windows
// around the corner and a narrow screen projecting beyond the roof.
// https://docs.planning.org.uk/20251219/179/T748C1DXHIY00/o7i6y3hkuzio4j6d.pdf#page=1
// https://www.openstreetmap.org/node/1503096354
const stock = 'stock:#b39d84'
const kerb = 'stone:#998a77'
const cap = 'portland:#dbd3c4'
const iron = 'metal:#363a37'
const joinery = '#e5e1d6'
const felt = '#53575b'
const roof = 3.013

function between(a: Vec2, b: Vec2, t: number): Vec2 {
  return [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]
}

function window(k: Kit, x: number, sill: number, w: number, h: number, columns: number) {
  k.at(x, sill, 0, 0, () => {
    panel(k, 0, h / 2, 0.021, w + 0.177, h + 0.167, '#554a3b')
    panel(k, 0, h / 2, 0.038, w, h, 'glass:#49515d')
    for (let i = 0; i <= columns; i++) {
      k.box(w * (i / columns - 0.5), h / 2, 0.069, 0.049, h, 0.069, joinery)
    }
    for (const u of [0, 0.34, 0.676, 1]) k.box(0, u * h, 0.067, w + 0.061, 0.054, 0.092, joinery)
    k.box(0, -0.095, 0.063, w + 0.241, 0.126, 0.216, cap)
    k.box(0, h + 0.128, 0.026, w + 0.307, 0.137, 0.114, kerb)
  })
}

function entrance(k: Kit, x: number, bottom: number) {
  const paint = '#503b2e'
  k.at(x, 0, 0, 0, () => {
    k.box(0, 1.361, 0.016, 1.129, 2.074, 0.079, '#2e2824')
    panel(k, 0, 1.352, 0.069, 0.928, 1.973, paint)
    for (let i = -3; i <= 3; i++) panel(k, i * 0.122, 1.352, 0.078, 0.013, 1.968, '#37251f')
    for (const s of [-1, 1]) k.box(s * 0.499, 1.362, 0.083, 0.059, 2.019, 0.107, '#776353')
    k.box(0, 2.415, 0.049, 1.293, 0.167, 0.197, kerb)
    k.box(0.355, 1.348, 0.088, 0.067, 0.228, 0.074, iron)
    k.box(0.293, 1.394, 0.142, 0.154, 0.031, 0.064, 'metal:#a39c84')
    k.box(0, (0.203 + bottom) / 2, 0.092, 1.307, 0.203 - bottom, 0.303, kerb)
    k.box(0, 0.282, 0.032, 1.181, 0.159, 0.267, cap)
    k.box(0, 2.712, 0.087, 0.282, 0.161, 0.169, iron)
    panel(k, 0, 2.69, 0.182, 0.202, 0.082, '#e4deca')
  })
}

// The mapped footprint includes the hardstanding. A low removable chain
// marks the collision boundary and leaves the service wing visible.
function forecourt(k: Kit, width: number, bottom: number) {
  const span = (width - 0.356) / 3
  // Close the exposed edge of the raised flags where they meet the asphalt.
  terrain(k, () => {
    for (const i of [-1, 0, 1]) k.box((i * width) / 3, -0.03, -0.073, width / 3, 0.18, 0.186, kerb)
  })
  for (let i = 0; i <= 3; i++) {
    const u = (i - 1.5) * span
    k.cyl(u, (0.774 + bottom) / 2, -0.119, 0.055, 0.055, 0.774 - bottom, iron, 8)
    k.cyl(u, 0.759, -0.119, 0.067, 0.067, 0.053, kerb, 8)
    if (i === 3) break
    const height = (t: number) => 0.679 - 0.926 * t * (1 - t)
    for (let j = 0; j < 4; j++) {
      const a = j / 4,
        b = a + 0.25
      k.rod(u + a * span, height(a), -0.119, u + b * span, height(b), -0.119, 0.015, iron, 5)
    }
  }
}

export default {
  id: 'w137017435',
  name: 'Gonville & Caius · St Mary’s Court service building',
  view: [57.313, -192.214, 57.785, -196.608, 1.701],
  eaves: 3.16,
  mass(k, site) {
    const p = site.points
    const level = foundationLevel(site)
    const base = (a: Vec2, b: Vec2) => (k.scope === 'district' ? wallFooting(a, b, level, 0) : 0)
    const west = between(p[0], p[8], 0.417)
    const rear = between(p[0], p[1], 0.531)
    const step: Vec2 = [rear[0] + 0.275, rear[1] + 3.755]
    const inner = between(rear, step, 0.876)
    const elbow = between(p[1], p[5], 0.548)
    terrain(k, () => {
      k.convexGround([p[7], p[6], p[5], p[8]], 0.043, 'flags:#a7a196')
      k.convexGround([p[8], p[5], p[1], p[0]], 0.043, 'flags:#a7a196')
    })
    // The church-side strip and two unequal returns share a flat felt
    // roof below a broad, pale parapet.
    k.convexGround([west, step, rear, p[0]], roof, felt)
    k.convexGround([inner, elbow, p[1], rear], roof, felt)
    k.convexGround([p[5], p[4], p[3], p[1]], roof, felt)
    function wall(a: Vec2, b: Vec2, details?: (width: number, bottom: number) => void) {
      onEdge(k, a, b, (w) => {
        const low = base(a, b)
        k.box(0, (3.121 + low) / 2, -0.113, w + 0.029, 3.121 - low, 0.226, stock)
        k.box(0, (0.232 + low) / 2, -0.062, w + 0.041, 0.232 - low, 0.182, kerb)
        k.box(0, 3.126, -0.131, w + 0.084, 0.103, 0.363, cap)
        details?.(w, low)
      })
    }
    wall(p[3], p[0], (w, low) => {
      // CAI/MICHAEL014-A at the head of the churchyard steps.
      entrance(k, length(p[3], p[2]) - w / 2, low)
      for (const u of [-0.387, 2.903]) {
        panel(k, u, 2.207, 0.04, 1.069, 0.473, '#353735')
        for (let i = -2; i <= 2; i++) k.box(u, 2.205 + i * 0.089, 0.067, 1.106, 0.05, 0.083, iron, 0.39)
        k.box(u, 1.941, 0.046, 1.276, 0.091, 0.144, cap)
      }
    })
    wall(p[4], p[3], (w, low) => {
      window(k, -0.621, 1.123, 1.392, 1.145, 3)
      hopper(k, 0.465, 3.051, low)
      k.box(w / 2 - 0.221, 2.691, 0.079, 0.228, 0.136, 0.196, iron)
    })
    wall(p[5], p[4], (w) => {
      window(k, 0.466, 1.136, 1.012, 1.08, 3)
      for (let i = 0; i < 7; i++) {
        const width = i % 2 ? 0.216 : 0.308
        panel(k, (w - width) / 2, 0.23 + i * 0.436, 0.041, width, 0.428, cap)
      }
    })
    wall(elbow, p[5])
    wall(inner, elbow, (w, low) => {
      window(k, -0.198, 1.253, 0.967, 0.938, 2)
      hopper(k, 0.604 - w / 2, 3.034, low)
    })
    wall(step, inner)
    wall(west, step, (_, low) => entrance(k, 0.53, low))
    wall(p[0], west)
    // Short brick screen with a square stone inset beside the east return.
    onEdge(k, p[6], p[5], (w) => {
      const low = base(p[6], p[5])
      k.box(0, (1.978 + low) / 2, -0.111, w + 0.073, 1.978 - low, 0.233, stock)
      k.box(0, 1.992, -0.117, w + 0.103, 0.113, 0.281, kerb)
      k.box(0.166 - w / 2, (2.061 + low) / 2, -0.116, 0.338, 2.061 - low, 0.354, cap)
      k.box(-1.084, 1.439, -0.11, 0.657, 0.615, 0.303, cap)
      for (const s of [-1, 1]) k.box(-1.084, 1.439, -0.11 + 0.15 * s, 0.462, 0.451, 0.031, '#524b42')
    })
    onEdge(k, west, p[7], (w) => {
      for (const y of [0.19, 0.853]) k.box(0, y, -0.278, w, 0.069, 0.059, iron)
      const low = base(west, p[7])
      for (let i = 0; i <= 36; i++) {
        const post = i % 9 === 0,
          bottom = post ? low : 0.196
        k.box(
          w * (i / 36 - 0.5),
          (0.868 + bottom) / 2,
          -0.278,
          post ? 0.052 : 0.027,
          0.868 - bottom,
          0.051,
          iron
        )
      }
    })
    onEdge(k, p[7], p[6], (w) => forecourt(k, w, base(p[7], p[6])))
    return true
  },
} satisfies BuildingDetail
