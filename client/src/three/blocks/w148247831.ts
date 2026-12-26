import type { Kit } from '../kit'
import { concrete, lights, shell, within, type Grid, type Wall } from '../regional/churchillCollegeParts'
import { quad } from '../regional/churchillGlass'
import type { P3 } from '../regional/placeParts'
import type { BuildingDetail } from './types'

// Richard Sheppard's chapel, 1967. The narrow porch takes the path from
// the north, alongside the glazed west narthex. See the listing, NHLE 1331925,
// and the Twentieth Century Society's account in tools/buildings/sites/w148247831.json.
// Grid from the 20 mapped corners, heights from the EA regional fit (4.7 / 7.9 m).
const grid: Grid = { at: [-1408.2, -1145], yaw: -0.395 }
const stock = 'stock:#958475',
  copper = 'metal:#7c998c',
  seam = 'metal:#4f645e',
  oak = 'matte:#785439',
  top = 4.7

// The four sloping lights drain towards the middle of the crossing.
// Each face of the square upstand is trapezoidal and clad in copper.
function lantern(k: Kit) {
  const ring: P3[] = [
    [0.17, 5.6, 0.17],
    [0.17, 6.75, 2.82],
    [2.82, 7.9, 2.82],
    [2.82, 6.75, 0.17],
  ]
  const foot = ([x, , z]: P3): P3 => [x, top - 0.14, z]
  for (let i = 0; i < 4; i++) {
    const p = ring[i],
      q = ring[(i + 1) % 4]
    k.tri(foot(p), foot(q), q, copper)
    k.tri(foot(p), q, p, copper)
    k.rod(...p, ...q, 0.058, seam, 5)
    for (let j = 0; j < 4; j++) {
      const s = j / 4,
        x = p[0] + s * (q[0] - p[0]),
        z = p[2] + s * (q[2] - p[2])
      k.rod(x, top - 0.12, z, x, p[1] + s * (q[1] - p[1]), z, 0.019, seam, 4)
    }
  }
  k.tri(ring[0], ring[1], ring[2], 'glass:#52707b')
  k.tri(ring[0], ring[2], ring[3], 'glass:#52707b')
  k.rod(...ring[0], ...ring[2], 0.045, seam, 5)
}

function elevation(k: Kit, { w, side, look, top: head }: Wall, base: number) {
  const cap = head - 0.19
  k.box(w / 2, head - 0.09, -0.03, w + 0.04, 0.18, 0.23, copper)
  if (look === 'porch' || look === 'narthex') {
    const door = look === 'porch' && side === 'n'
    quad(k, 0, w, base, 0.02, 0, concrete)
    lights(k, 0, w, 0.02, cap, { pitch: door ? 0.96 : 1.13, frame: oak, glass: 'glass:#394345' })
    k.box(w / 2, 2.29, 0.05, w, 0.09, 0.125, oak)
    if (door) {
      quad(k, 0, w, 0.03, 0.33, 0.02, oak)
      for (const u of [-0.14, 0.14]) k.box(w / 2 + u, 1.08, 0.13, 0.035, 0.55, 0.055, 'metal:#c9b781')
    }
    return
  }
  if (look !== 'arm' || w < 5) {
    quad(k, 0, w, base, cap, 0, stock)
    return
  }
  // Two deeply set coloured slits per arm. Tints suggest the daylight
  // colours recorded by the Society without attempting the glass design.
  quad(k, 0, w, base, 0.22, 0, stock)
  const slots = [0.32, w - 0.32]
  for (const [a, b] of [
    [0, 0.18],
    [0.46, w - 0.46],
    [w - 0.18, w],
  ])
    quad(k, a, b, 0.22, cap, 0, stock)
  const tints = ['#384e78', '#786383', '#b49047', '#476457']
  for (const [i, x] of slots.entries()) {
    for (const j of [-1, 1]) k.box(x + j * 0.15, (cap + 0.22) / 2, -0.12, 0.03, cap - 0.22, 0.24, stock)
    for (let j = 0; j < 5; j++) {
      const h = (cap - 0.22) / 5
      quad(k, x - 0.14, x + 0.14, 0.22 + h * j, 0.22 + h * (j + 1), -0.22, 'glass:' + tints[(2 * i + j) % 4])
      k.box(x, 0.22 + h * j, -0.18, 0.27, 0.043, 0.065, seam)
    }
  }
  k.box(w / 2, cap - 0.38, 0.12, w + 0.44, 0.76, 0.48, concrete)
}

const model: BuildingDetail = {
  id: 'w148247831',
  name: 'The Chapel at Churchill College',
  // w148248070 is a private college path. Keep this as a review view
  // and share the visitor approach at the Porters’ Lodge.
  partOf: 'w148247738',
  view: [-1394.6, -1162.5, -1401.9, -1146.1, 3.5],
  wall: stock,
  roof: copper,
  eaves: top,
  roofRise: 0,
  mass(k, site) {
    if (site.points.length !== 20) return false
    shell(
      k,
      site,
      grid,
      [
        { at: [3.5, 0, 17.25, 13.75], top, roof: copper },
        { at: [7.55, -1.1, 13.5, 0], top, look: 'arm', roof: copper },
        { at: [7.55, 13.75, 13.5, 14.65], top, look: 'arm', roof: copper },
        { at: [17.25, 3.7, 19.3, 9.65], top, look: 'arm', roof: copper },
        { at: [3.4, 3.7, 3.5, 9.65], top, look: 'arm', roof: copper },
        { at: [0, 0, 3.4, 13.75], top: 2.95, look: 'narthex', roof: copper },
        { at: [3.4, 0, 3.5, 3.7], top: 2.95, look: 'narthex', roof: copper },
        { at: [3.4, 9.65, 3.5, 13.75], top: 2.95, look: 'narthex', roof: copper },
        { at: [4.4, -3.5, 6.35, 0], top: 2.95, look: 'porch', roof: copper },
      ],
      (wall, base) => elevation(k, wall, base)
    )
    within(k, grid, () => {
      for (const z of [3.7, 9.65]) k.box(10.5, top + 0.08, z, 18.6, 0.56, 0.38, concrete)
      for (const x of [7.55, 13.5]) k.box(x, top + 0.074, 6.7, 0.37, 0.56, 16.8, concrete)
      for (let i = 0; i < 4; i++) k.at(10.525, 0, 6.675, (i * Math.PI) / 2, () => lantern(k))
    })
    return true
  },
}
export default model
