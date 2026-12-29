import type { Kit } from '../kit'
import { archBand, type Hole, pierced } from '../regional/libraryParts'
import { type P3, sheet } from '../regional/placeParts'
import { panel, windowGlass } from '../wallPanel'
import { drain, iron } from './garretWindows'
import type { BuildingDetail } from './types'

const ashlar = 'stone:#dbcab3'

// The museum's visual guide, p. 2, shows the recessed Tudor arch, paired
// oak leaves, two narrow lights and the old laboratory inscription.
// https://www.museums.cam.ac.uk/sites/default/files/2026-07/Whipple%20Museum%20Visual%20Story%202026.pdf#page=2
function whippleEntrance(k: Kit) {
  k.box(0, 0.056, 0.28, 2.84, 0.112, 0.59, 'stone:#8d897f')
  k.box(0, 0.157, 0.18, 1.85, 0.097, 0.41, 'stone:#baaf9c')
  k.box(0, 1.605, 0.048, 1.91, 2.81, 0.112, ashlar)
  k.box(0, 1.312, 0.116, 1.46, 2.216, 0.032, '#241814')
  for (const side of [-1, 1]) {
    const x = 1.117 * side
    k.box(x, 2.165, 0.046, 0.591, 1.76, 0.108, ashlar)
    k.box(x, 1.985, 0.115, 0.346, 1.191, 0.058, 'leaded:#373732')
    k.box(x, 2.115, 0.15, 0.02, 1.438, 0.028, iron)
    for (let i = 0; i < 4; i++) k.box(x, 1.66 + i * 0.271, 0.15, 0.354, 0.025, 0.03, iron)
    k.box(x, 1.304, 0.103, 0.604, 0.078, 0.162, ashlar)
    k.box(0.772 * side, 1.31, 0.131, 0.087, 2.21, 0.107, ashlar)
    k.box(0.861 * side, 1.31, 0.113, 0.064, 2.21, 0.076, 'stone:#b4a28a')
    for (let i = 0; i < 6; i++) {
      const u = (0.079 + i * 0.101) * side
      k.box(u, 1.322, 0.141, 0.098, 2.235, 0.035, i % 2 ? '#70442d' : '#7c4d30')
    }
    for (const u of [0.045, 0.635]) k.box(u * side, 1.328, 0.167, 0.075, 2.24, 0.052, '#53331f')
    for (const y of [0.326, 1.33, 2.24]) k.box(0.341 * side, y, 0.165, 0.577, 0.117, 0.059, '#5f3b24')
    k.box(0.341 * side, 0.342, 0.205, 0.5, 0.193, 0.018, 'metal:#6b5944')
    k.box(0.341 * side, 1.347, 0.244, 0.503, 0.061, 0.108, iron)
    for (const u of [0.133, 0.55]) k.box(u * side, 1.347, 0.216, 0.064, 0.135, 0.092, iron)
    for (const half of [-1, 1]) arch(x, 2.58, half * 0.175, 0.253, 'leaded:#373732', 0.025)
    arch(0, 2.41, side * 0.721, 0.334, '#50311e', 0.062)
    k.box(side * 0.818, 3.486, 0.144, 0.105, 0.928, 0.161, ashlar)
    k.cyl(side * 0.818, 4.108, 0.144, 0.011, 0.103, 0.351, ashlar, 4)
  }
  k.ball(0.059, 1.653, 0.204, 0.034, 0.042, 0.045, 'metal:#d3aa5d')
  k.box(0, 3.051, 0.102, 2.909, 0.103, 0.275, 'stone:#ab9e88')
  for (let i = -2; i <= 2; i++) k.ball(i * 0.591, 3.005, 0.205, 0.096, 0.117, 0.097, ashlar)
  k.box(0, 3.49, 0.071, 1.726, 0.688, 0.17, ashlar)
  const style = { border: false, tracking: 0.1, raised: true, pixelsPerMetre: 450 }
  k.sign(0, 3.622, 0.161, 1.506, 0.267, 'LABORATORY', '#ded4c4', '#342e29', 0, style)
  k.sign(0, 3.48, 0.162, 1.506, 0.093, 'OF', '#ded4c4', '#342e29', 0, style)
  k.sign(0, 3.333, 0.161, 1.506, 0.206, 'PHYSICAL CHEMISTRY', '#ded4c4', '#342e29', 0, style)
  k.box(0, 3.821, 0.126, 1.789, 0.083, 0.228, 'stone:#bca88f')
  k.box(0, 4.107, 0.064, 0.711, 0.519, 0.136, ashlar)
  k.box(0, 4.112, 0.142, 0.465, 0.363, 0.039, '#863428')
  k.box(0, 4.112, 0.171, 0.456, 0.075, 0.031, '#e7debf')
  k.box(0, 4.112, 0.17, 0.089, 0.36, 0.033, '#e7debf')
  for (const x of [-0.142, 0.142])
    for (const y of [4.005, 4.213]) k.ball(x, y, 0.17, 0.063, 0.044, 0.022, '#e3b662')

  function arch(x: number, y: number, span: number, rise: number, tint: string, trim: number) {
    const crown = (t: number) => y + rise * (1 - t * t * 0.69 - t * 0.31)
    for (let i = 0; i < 6; i++) {
      const a = i / 6,
        b = (i + 1) / 6
      const u = x + span * a,
        v = x + span * b
      k.tri([x, y - 0.01, 0.146], [u, crown(a), 0.146], [v, crown(b), 0.146], tint)
      k.rod(u, crown(a), 0.163, v, crown(b), 0.163, trim, ashlar)
    }
  }
}

// The long range north of the entrance, looking south in 2007 and 2016.
// The low sun in the earlier view makes the red brick look quite buff.
// https://www.geograph.org.uk/photo/631829
// https://www.geograph.org.uk/photo/5217186
const fired = 'brick:#e0f3ff:#bea892:0.68'
const dress = 'honedStone:#ebddc0'
const sill = 'honedStone:#baad96'
const bars = 'enamel:#bcb49d'
const face = 0.13

// The two open top lights in RichTea's view catch the sky. Keep the dark
// gap behind each and hinge the frame from the head of the opening.
function topLight(k: Kit, x: number, head: number) {
  const glass = 'glass:#b9c7c2',
    frame = 'enamel:#857e70'
  const a: P3 = [x - 0.339, head - 0.49, 0.206],
    b: P3 = [x + 0.339, head - 0.49, 0.206],
    c: P3 = [x + 0.339, head - 0.03, 0.057],
    d: P3 = [x - 0.339, head - 0.03, 0.057]
  sheet(k, [a, b, c, d], glass)
  for (const offset of [-0.338, 0, 0.338])
    k.box(x + offset, head - 0.26, 0.132, 0.028, 0.486, 0.033, frame, -0.313)
  k.box(x, head - 0.49, 0.206, 0.698, 0.031, 0.04, frame)
}

const sky = ['glass:#aec0cc', 'glass:#a5b5bc', 'glass:#bbc7ca', 'glass:#99aab4']
const room = ['glass:#a39d88', 'glass:#868170', 'glass:#a9a18d', 'glass:#979485', 'glass:#847e72']

// Three stone lights, each split by a fine central bar. Only the upper
// group has a substantial transom. The pane depth leaves a visible reveal
// even on the acute approach from the Phoenix Building.
function lights(k: Kit, holes: Hole[], x: number, bay: number, upper: boolean) {
  const bottom = upper ? 3.86 : 1.24,
    h = upper ? 2.31 : 1.53,
    y = bottom + h / 2,
    pitch = 0.836
  holes.push([x - 1.25, x + 1.25, bottom, bottom + h])
  panel(k, x, y, 0.019, 2.56, h + 0.07, 'enamel:#403e36')
  for (let i = 0; i < 3; i++) {
    const u = x + (i - 1) * pitch,
      seed = 3 * bay + i,
      open = !upper && i === 1 && (bay === 1 || bay === 3),
      height = open ? (2 * h) / 3 : h,
      tint = upper ? sky[seed % sky.length] : room[seed % room.length],
      paint = upper ? 'enamel:#514f47' : bars
    windowGlass(k, u, bottom + height / 2, 0.032, 0.713, height - 0.045, seed, !upper, tint)
    k.box(u, bottom + height / 2, 0.052, 0.033, height, 0.029, paint)
    const rows = upper ? 4 : 3
    for (let j = 1; j < rows; j++) panel(k, u, bottom + (j * h) / rows, 0.071, 0.72, 0.028, paint)
    if (open) topLight(k, u, bottom + h)
    k.box(u, bottom + 0.001, 0.127, 0.727, 0.045, 0.182, dress, 0.226)
  }
  for (let i = 0; i <= 3; i++) {
    const u = x + (i - 1.5) * pitch
    k.box(u, y, 0.086, i === 0 || i === 3 ? 0.16 : 0.114, h, 0.156, dress)
    k.box(u, y, 0.167, 0.071, h, 0.042, dress)
  }
  if (upper) {
    k.box(x, y, 0.108, 2.5, 0.088, 0.143, dress)
    k.box(x, y + 0.023, 0.172, 2.53, 0.037, 0.069, sill)
  }
  k.box(x, bottom - 0.06, 0.106, 2.703, 0.12, 0.204, sill)
  k.box(x, bottom + h + 0.099, 0.088, 2.692, 0.198, 0.146, dress)
}

function arch(k: Kit, x: number) {
  const curve = { x, spring: 6.38, w: 3.15, rise: 0.292 }
  archBand(k, curve, 0.178, 0.228, face, fired, { n: 10, plane: face })
  // Dark iron wall ties, with a flared foot below the horizontal strap.
  k.box(x, 7.28, 0.166, 0.602, 0.066, 0.08, iron)
  k.box(x, 7.073, 0.166, 0.067, 0.382, 0.079, iron)
  for (const side of [-1, 1])
    k.box(x + side * 0.082, 7.178, 0.163, 0.048, 0.211, 0.055, iron, 0, 0, -side * 0.62)
  k.box(x, 6.892, 0.173, 0.114, 0.076, 0.091, iron)
}

// Raised pale dormers under shallow segmental caps. Keep the survey
// ridge behind them. Their backs disappear into the steep street slope.
// https://www.geograph.org.uk/photo/7725427
function dormer(k: Kit, x: number, seed: number) {
  const white = 'enamel:#e8e6dc',
    lead = 'metal:#868e94'
  k.box(x, 8.88, -1.57, 1.86, 2.02, 1.64, lead)
  k.box(x, 8.98, -0.726, 1.86, 1.84, 0.109, white)
  windowGlass(k, x, 8.944, -0.662, 1.42, 1.432, seed, false, 'glass:#77848d')
  k.box(x, 8.944, -0.635, 0.071, 1.45, 0.072, white)
  panel(k, x, 9.014, -0.635, 1.42, 0.045, white)
  for (const s of [-1, 1]) k.box(x + s * 0.813, 8.98, -0.657, 0.136, 1.84, 0.124, white)
  k.box(x, 9.83, -1.52, 2.064, 0.106, 1.909, white)
  k.box(x, 9.744, -0.605, 1.972, 0.065, 0.152, 'honedStone:#bfbcb2')
  // The penultimate head appears to have a straight cornice. The last
  // has a rounded hood with a raised pale moulding below the lead edge.
  if (seed === 4) {
    k.box(x, 9.971, -1.51, 2.132, 0.183, 1.989, white)
    k.box(x, 10.078, -1.51, 2.194, 0.048, 2.029, lead)
    return
  }
  const at = (t: number, z: number): P3 => [x + 0.97 * t, 9.88 + 0.316 * (1 - t * t), z]
  for (let i = -4; i < 4; i++) {
    const u = i / 4,
      v = (i + 1) / 4
    k.tri([x, 9.88, -0.621], at(v, -0.621), at(u, -0.621), white)
    sheet(k, [at(u, -0.59), at(v, -0.59), at(v, -2.36), at(u, -2.36)], lead)
  }
  archBand(k, { x, spring: 9.869, w: 1.826, rise: 0.254 }, 0.063, -0.551, -0.623, white, {
    n: 8,
    plane: -0.623,
  })
}

// The wall lamp above the cycle stands appears in both later views.
function lamp(k: Kit) {
  const silver = 'metal:#b2b2ad'
  k.box(0, 3.665, 0.277, 0.211, 0.224, 0.123, iron)
  k.box(0, 3.682, 0.692, 0.062, 0.063, 0.738, silver)
  k.box(0, 3.705, 1.14, 0.245, 0.089, 0.554, silver)
  k.box(0, 3.648, 1.14, 0.208, 0.044, 0.466, '#e8e6db')
}

function longRange(k: Kit, w: number) {
  const holes: Hole[] = [],
    pitch = w / 6
  for (let i = 0; i < 6; i++) {
    const x = (i - 2.5) * pitch
    lights(k, holes, x, i, false)
    lights(k, holes, x, i, true)
    arch(k, x)
    dormer(k, x, i)
    if (i < 5) {
      const u = x + pitch / 2
      k.box(u, 5.75, 0.178, 0.528, 4.022, 0.266, fired)
      k.box(u, 3.693, 0.153, 0.5, 0.113, 0.227, fired)
      k.box(u, 7.852, 0.142, 0.605, 0.115, 0.397, sill)
      // Small pale inserts above the heads, flush with the brick courses.
      k.box(u, 3.096, 0.127, 0.177, 0.15, 0.024, sill)
      panel(k, u, 3.096, 0.145, 0.176, 0.009, 'matte:#887565')
    }
  }
  pierced(k, [-w / 2, w / 2], [1.123, 7.773], holes, fired, face)
  k.box(0, 0.494, 0.059, w, 1.226, 0.203, 'brick:#917d77:#806d61:0.68')
  k.box(0, 1.108, 0.107, w, 0.085, 0.217, sill)
  k.box(0, 1.015, 0.094, w, 0.084, 0.202, 'brick:#8c827f')
  k.box(0, 7.293, -0.096, w, 1.026, 0.377, fired)
  k.box(0, 7.79, 0.041, w, 0.108, 0.336, dress)
  k.box(0, 7.863, 0.051, w, 0.043, 0.374, sill)
  for (const s of [-1, 1]) {
    const edge = s * (w / 2 - 0.117)
    k.box(edge, 5.755, 0.15, 0.235, 4.023, 0.21, fired)
    k.box(edge, 7.935, 0.097, 0.342, 0.183, 0.395, dress)
  }
  lamp(k)
  k.at(0, 0, 0.071, 0, () => drain(k, -w / 2 + 0.162, 7.73))
}

// Red-brick laboratory frontage from the southern end of Free School Lane.
// https://www.geograph.org.uk/photo/3895492
export default {
  id: 'w131111124',
  name: 'Old Physical Chemistry · Free School Lane',
  view: [117.866, 149.03, 119.23, 146.117, 3.421],
  wall: 'brick:#be9882',
  roof: 'slate:#606573',
  facade(k, { w, h, x, z, yaw }) {
    if (Math.sin(yaw) > -0.516 || x > 131) return false
    if (Math.hypot(x - 115.885, z - 130.265) < 0.1) {
      longRange(k, w)
      return true
    }
    const entry = Math.hypot(x - 119.31, z - 142.49) < 0.1
    const plaque = Math.hypot(x - 119.23, z - 146.115) < 0.1
    const n = Math.ceil(w / 4.04)
    const count = h > 8 ? 3 : 2
    if (entry) whippleEntrance(k)
    else k.box(0, 0.354, 0.096, w, 0.725, 0.206, 'brick:#93725d')
    k.box(0, h - 0.127, 0.123, w, 0.139, 0.287, 'metal:#453e33')
    for (let i = 0; i < n; i++) {
      const u = w * ((i + 0.5) / n - 0.5)
      const span = Math.min(plaque ? 1.97 : 2.258, (w / n) * 0.731)
      for (let j = 0; j < count; j++) {
        if (entry && j === 0) continue
        const y = (h * (j + 0.63)) / count
        k.box(u, y, 0.062, span + 0.201, 1.984, 0.148, 'stone:#d1baa0')
        k.box(u, y, 0.153, span, 1.791, 0.117, 'glass:#6a6c63')
        for (let m = -1; m <= 1; m++) k.box(u + m * span * 0.243, y, 0.208, 0.052, 1.805, 0.082, '#d4c8af')
        k.box(u, y + 0.344, 0.215, span, 0.082, 0.083, '#dbd0b6')
        k.box(u, y - 0.968, 0.176, span + 0.354, 0.121, 0.215, 'stone:#ccbda6')
      }
    }
    if (!plaque) drain(k, -w / 2 + 0.143, h)
    return true
  },
} satisfies BuildingDetail
