import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { glazed, sheet } from '../regional/placeParts'
import { yawOf } from '../streetPlan'
import { panel } from '../wallPanel'
import { hairStation } from './luisBarbershop'
import type { BuildingDetail } from './types'

// D10 B291. The angled corner and projecting flat roof at No. 209
// are marked on the existing outline beside the 2016 proposal.
// https://democracy.cambridge.gov.uk/documents/s36990/Agenda%20Drawing%20Pack%2030%20Nov%202016.pdf#page=36
// https://democracy.cambridge.gov.uk/Data/North%20Area%20Committee/20080110/Agenda/Agenda.pdf#page=81
// https://www.dinos-barbers.com/
const paint = 'render:#e3ded2',
  lead = 'matte:#6e6a69'
const blue = '#26354c',
  navy = 'enamel:' + blue
const metal = 'metal:#a9adb2',
  glass = 'plateGlass:#9da9b3'
const top = 6.064,
  base = 2.737
const front = 3.689
const corner: Vec2 = [front, 0],
  turn: Vec2 = [4.792, -2.263]
const a: Vec2 = [-0.201, -5.699],
  b: Vec2 = [4.601, -5.699]
const shop: Vec2[] = [[0, 0], corner, turn, b, a]
const store: Vec2[] = [a, b, [3.841, -19.419], [-0.678, -19.24]]

// A back room follows the narrower, much lower roof in the survey.
// https://environment.data.gov.uk/dataset/9ba4d5ac-d596-445a-9056-dae3ddec0178
function shell(k: Kit, ring: Vec2[], height: number) {
  const shopfront = ring === shop
  sheet(
    k,
    ring.map(([x, z]) => [x, height, z]),
    lead
  )
  for (let i = 0; i < ring.length; i++) {
    const p = ring[i],
      q = ring[(i + 1) % ring.length],
      w = Math.hypot(q[0] - p[0], q[1] - p[1])
    k.at(p[0], 0, p[1], yawOf(p, q), () => {
      const from = shopfront && i < 2 ? base : -0.243
      k.box(w / 2, (height + from) / 2, -0.073, w + 0.012, height - from, 0.146, paint)
      k.box(w / 2, height - 0.034, -0.072, w + 0.061, 0.082, 0.214, lead)
      if (!shopfront) {
        if (i === 2) {
          k.box(1.011, 1.007, 0.039, 0.943, 2.058, 0.081, 'enamel:#665c53')
          glazed(k, w - 0.975, 1.161, 1.013, 0.817)
        }
        return
      }
      if (i === 0) {
        glazed(k, w / 2, 3.842, 2.358, 1.281, { lights: 3, transom: 0.663 })
        k.box(w / 2, 3.761, 0.053, 2.557, 0.084, 0.167, 'stone:#c8c2b3')
      }
      if (i === 1) entrance(k, w)
      if (i === 3) for (const x of [1.186, 3.592]) glazed(k, x, 3.871, 1.326, 1.29)
    })
  }
}

function entrance(k: Kit, w: number) {
  const x = w / 2
  for (const s of [-1, 1]) k.box(x + s * (x - 0.066), 1.277, -0.074, 0.128, 2.946, 0.18, navy)
  k.box(x, 2.487, -0.02, w, 0.534, 0.173, navy)
  panel(k, x, 1.148, -0.065, w - 0.169, 2.289, glass)
  for (const s of [-1, 1]) k.box(x + s * 0.517, 1.116, -0.029, 0.049, 2.243, 0.081, navy)
  for (const y of [0.129, 2.173]) k.box(x, y, -0.047, w, 0.118, 0.13, navy)
  k.box(x + 0.421, 1.083, 0.038, 0.037, 0.531, 0.079, metal)
  k.box(x, 0.005, 0.069, w, 0.128, 0.204, 'stone:#848383')
}

// The exact layout is estimated. Keep the furnishings behind the glass
// and leave the private flat above the shop closed.
function chairs(k: Kit) {
  sheet(
    k,
    shop.map(([x, z]) => [x, 0.044, z]),
    'matte:#918274'
  )
  sheet(k, shop.map(([x, z]): [number, number, number] => [x, 2.419, z]).reverse(), 'matte:#e6e0d7')
  for (const [i, z] of [-1.227, -3.092, -4.797].entries()) {
    k.at(0.168 + z * 0.031, 0.041, z, Math.PI / 2, () => hairStation(k, (i - 1) * 0.185))
    k.box(1.862, 2.384, z, 0.673, 0.051, 0.611, 'light:#f9f2de')
  }
  k.box(4.197, 0.284, -4.084, 0.581, 0.486, 2.473, 'matte:#4a423c')
  k.box(4.393, 0.727, -4.084, 0.124, 0.557, 2.446, 'matte:#4e4946')
  for (const z of [-4.892, -4.068, -3.244]) k.box(4.129, 0.531, z, 0.476, 0.115, 0.783, 'matte:#34302c')
}

function window(k: Kit) {
  const x = front / 2
  k.box(x, 0.134, -0.079, front, 0.681, 0.16, navy)
  k.box(x, 2.507, -0.011, front, 0.588, 0.186, navy)
  panel(k, x, 1.349, -0.039, front - 0.081, 1.802, glass)
  for (const c of [0.053, x, front - 0.053]) k.box(c, 1.341, -0.016, 0.083, 1.877, 0.105, navy)
  k.box(x, 0.444, 0.02, front, 0.08, 0.192, metal)
  k.sign(x, 2.497, 0.092, 3.262, 0.346, "Dino's Barbers", blue, '#efece4', 0, { border: false })
}

export default {
  id: 'w135932550',
  name: "Dino's Barbers",
  view: [1999.887, -1718.19, 1991.956, -1721.885, 2.341],
  wall: paint,
  roof: lead,
  eaves: top,
  roofRise: 0.041,
  mass(k, site) {
    if (site.points.length !== 5) return false
    const [x, z] = site.points[0]
    k.at(x, 0, z, yawOf(site.points[0], site.points[1]), () => {
      shell(k, store, 2.794)
      shell(k, shop, top)
      chairs(k)
      window(k)
    })
    return true
  },
} satisfies BuildingDetail
