import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { pitched } from '../regional/placeParts'
import { boardedDoor, run } from './grantchesterCottages'
import type { BuildingDetail } from './types'

// The boarded gable looks directly onto the gravel fork. Three short
// rooflights interrupt the slope above the low garden on the right.
// https://www.geograph.org.uk/photo/6829493
const wall = '#252627'
const roof = 'agedClay:#876e58'
const eaves = 3.99
const ridge = 6.397
const d = 8.291

function streetEnd(k: Kit, w: number) {
  const cut = 0.421
  const n = 30
  const rise = (ridge - cut) / n
  for (let i = 0; i < n; i++) {
    const y = cut + (i + 0.5) * rise
    const span = w * Math.min(1, (ridge - y) / (ridge - eaves))
    k.box(w / 2, y, 0.021, span, rise + 0.022, 0.038, i % 4 === 1 ? '#30302f' : '#292929', -0.112)
  }
  for (const x of [0.043, w - 0.043]) k.box(x, (cut + eaves) / 2, 0.039, 0.109, eaves - cut, 0.079, wall)
  k.box(w - 1.203, eaves - 0.137, 0.046, 0.694, 0.681, 0.064, '#18191c')
  k.box(w - 1.203, eaves - 0.137, 0.082, 0.574, 0.534, 0.035, 'glass:#263038')
  for (const x of [w - 1.494, w - 0.917]) k.box(x, eaves - 0.137, 0.118, 0.047, 0.608, 0.047, wall)
  k.box(w - 1.203, eaves - 0.447, 0.122, 0.702, 0.054, 0.149, wall)
}

function skylights(k: Kit, w: number) {
  const slope = (ridge - eaves) / w
  const pitch = Math.atan(slope)
  const side = w - 1.052
  const y = ridge - side * slope
  for (const x of [-2.518, -0.138, 2.284]) {
    k.box(x, y + 0.046, side, 1.048, 0.095, 1.286, 'metal:#494447', pitch)
    k.box(x, y + 0.122, side, 0.916, 0.049, 1.143, 'glass:#839499', pitch)
    k.box(x, y + 0.158, side, 0.041, 0.037, 1.185, 'metal:#564d48', pitch)
  }
}

export default {
  id: 'w108883388',
  name: 'Boarded barn, Mill Way',
  view: [-1495.902, 3008.57, -1524.35, 3020.15, 3.54],
  wall,
  roof,
  eaves,
  roofRise: ridge - eaves,
  mass(k, site) {
    const p = site.points
    const base = k.scope === 'district' ? k.ground(-1525.447, 3019.812) - foundationLevel(site) : 0
    k.at(0, base, 0, 0, () =>
      run(k, p[0], p[1], (w) => {
        k.box(w / 2, -0.039, -d / 2, w + 0.043, 0.942, d + 0.069, 'gault:#a38d6f')
        k.box(w / 2, (eaves + 0.413) / 2, -d / 2, w, eaves - 0.413, d, wall)
        k.at(w / 2, 0, -d / 2, Math.PI / 2, () => {
          pitched(k, {
            w: d / 2,
            d: w / 2,
            eaves,
            ridge,
            wall,
            finish: roof,
            trim: '#242425',
            over: 0.213,
            verge: 0.167,
          })
          skylights(k, w / 2)
        })
        streetEnd(k, w)
        for (const s of [-1, 1])
          k.at(s < 0 ? 0 : w, 0, -d / 2, (s * Math.PI) / 2, () => {
            for (let i = 0; i < 18; i++)
              k.box(0, 0.519 + i * 0.198, 0.016, d, 0.215, 0.038, i % 4 === 1 ? '#303030' : '#262728', -0.112)
            k.cyl(d / 2 - 0.135, 1.744, 0.076, 0.062, 0.062, 3.738, '#222322', 7)
          })
        k.at(w, 0, -d, Math.PI, () => boardedDoor(k, w / 2))
      })
    )
    return true
  },
} satisfies BuildingDetail
