import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { length } from '../roadPlan'
import {
  along,
  bulstrodeDeck,
  bulstrodeDoor,
  bulstrodeHip,
  bulstrodeLight,
  bulstrodeWall,
  type Opening,
} from './bulstrodeGardens'
import type { BuildingDetail } from './types'

const wall = 'brick:#ce9879',
  joinery = '#f1ebdb',
  tile = 'slate:#986959',
  lead = 'metal:#56534d'
const eave = 4.6,
  low = 2.51

// Existing form described in the June 2022 planning report. The hip
// continues down to a single-storey eave facing the mouth of the lane.
function catslide(k: Kit, n: Vec2, a: Vec2, t: Vec2, l: Vec2) {
  type P = [number, number, number]
  const point = ([x, z]: Vec2, y: number): P => [x, y, z]
  const rise = eave - low,
    width = length(n, l),
    run = length(n, a)
  const h = Math.hypot(run, rise)
  k.tri(point(n, low), point(a, eave), point(t, eave), tile, [
    [0, 0],
    [0, h],
    [width, h],
  ])
  k.tri(point(n, low), point(t, eave), point(l, low), tile, [
    [0, 0],
    [width, h],
    [width, 0],
  ])
  k.tri(point(n, low), point(a, low), point(a, eave), wall, [
    [0, 0],
    [run, 0],
    [run, rise],
  ])
  k.tri(point(l, low), point(t, eave), point(t, low), wall, [
    [0, 0],
    [run, rise],
    [run, 0],
  ])
}

function bay(k: Kit, cut: Opening, x: number, w: number) {
  // Shallow canted returns keep the glass inside the walker's clearance.
  cut(x, 0.724, w, 1.468)
  k.box(x, 1.447, -0.088, w + 0.01, 1.54, 0.12, '#554739')
  k.box(x, 0.236, 0.063, w - 0.6, 0.991, 0.253, wall)
  for (const i of [-1, 0, 1]) {
    const span = i ? 0.347 : w - 0.6
    k.at(x + i * (w / 2 - 0.15), 0, i ? 0.086 : 0.173, i * 0.525, () => {
      k.box(0, 1.457, 0, span + 0.023, 1.503, 0.081, joinery)
      k.box(0, 1.457, 0.039, span - 0.066, 1.357, 0.026, 'glass:#485867')
      if (!i) for (const dx of [-1, 1]) k.box((dx * span) / 6, 1.455, 0.05, 0.057, 1.391, 0.045, joinery)
      k.box(0, 1.828, 0.057, span, 0.061, 0.032, joinery)
    })
  }
  k.box(x, 0.712, 0.107, w + 0.066, 0.083, 0.281, 'stone:#dbcdb7')
  k.box(x, 2.26, 0.13, w + 0.143, 0.124, 0.457, lead, 0.196)
}

export default {
  id: 'w169850245',
  name: 'Catslide roof beyond the Bulstrode Gardens junction',
  partOf: 'w169843785',
  view: [-1251, -878.5, -1246.55, -819.95, 3],
  eaves: eave,
  roofRise: 2.2,
  wall,
  roof: tile,
  mass(k, b) {
    const [south, elbow, rear, ne, north, sw] = b.points,
      level = foundationLevel(b)
    // Divide the L at its inside corner, then partition the garden range
    // between the single-storey, hipped and flat-roofed extensions.
    const m = along(north, sw, 0.669),
      l = along(north, ne, 0.522)
    const a = along(north, m, 0.226),
      t = along(l, elbow, 0.226)
    const end = along(ne, rear, 0.226),
      split = along(ne, rear, 0.647),
      seam = along(l, elbow, 0.647)
    bulstrodeHip(k, [a, m, elbow, t], eave, 6.8, 0.315, tile)
    catslide(k, north, a, t, l)
    bulstrodeDeck(k, [m, sw, south, elbow], eave)
    bulstrodeDeck(k, [l, t, end, ne], low)
    bulstrodeHip(k, [t, seam, split, end], eave, 6.14, 0.39, tile)
    bulstrodeDeck(k, [seam, elbow, rear, split], eave)

    function face(
      start: Vec2,
      finish: Vec2,
      h: number,
      detail: (cut: Opening, w: number) => void,
      base?: number
    ) {
      bulstrodeWall(
        k,
        [start, finish],
        0,
        h,
        wall,
        (cut, w) => {
          k.box(0, h - 0.062, 0.026, w + 0.076, 0.144, 0.191, joinery)
          k.box(0, h - 0.01, 0.131, w + 0.111, 0.098, 0.091, lead)
          detail(cut, w)
        },
        base
      )
    }
    function windowAt(cut: Opening, x: number, width: number, upper = false) {
      const sill = upper ? 3.037 : 0.938,
        height = upper ? 1.208 : 1.269
      bulstrodeLight(k, cut, x, sill, width, height, joinery, width > 1.5 ? 3 : 2, height - 0.327)
      k.box(x, sill + height + 0.078, 0.018, width + 0.082, 0.14, 0.056, 'brick:#b17557')
    }

    face(north, a, low, (cut) => windowAt(cut, 0, 1.254))
    face(a, m, eave, (cut, w) => {
      const y = k.ground(0.894, 0.135) - level + 0.08
      bay(k, cut, -1.84, 2.636)
      bulstrodeDoor(k, cut, 0.894, y, 'enamel:#36505a')
      k.box(0.894, y + 2.274, 0.242, 1.89, 0.127, 0.681, lead)
      windowAt(cut, 2.778, 1.408)
      windowAt(cut, -1.84, 2.005, true)
      windowAt(cut, 0.894, 1.076, true)
      windowAt(cut, 2.778, 1.418, true)
      k.box(-w / 2 + 0.16, 2.128, 0.068, 0.093, 4.77, 0.113, lead)
    })
    face(m, sw, eave, (cut, w) => {
      bay(k, cut, 0.275, 2.838)
      windowAt(cut, 0.275, 2.133, true)
      k.box(w / 2 - 0.164, 2.116, 0.068, 0.096, 4.78, 0.124, lead)
    })
    // The narrow gap to the south neighbour remains open.
    face(sw, south, eave, () => {})
    face(south, elbow, eave, (cut) => {
      windowAt(cut, 0.31, 2.088)
      windowAt(cut, -0.33, 1.397, true)
    })
    face(elbow, rear, eave, (cut) => windowAt(cut, -0.213, 1.54))
    face(rear, split, eave, (cut) => {
      windowAt(cut, 0, 2.27)
      windowAt(cut, 0, 1.865, true)
    })
    face(split, end, eave, (cut) => {
      const y = k.ground(0, 0.149) - level + 0.066
      bulstrodeLight(k, cut, 0, y, 3.479, 2.206, joinery, 4, 1.76)
      k.box(0, y - 0.064, 0.012, 3.52, 0.144, 0.369, 'stone:#cfbfa8')
      windowAt(cut, 0, 2.167, true)
    })
    face(end, t, eave, () => {}, low - 0.062)
    face(end, ne, low, (cut) => windowAt(cut, 0, 1.238))
    face(ne, north, low, (cut, w) => {
      windowAt(cut, -2.511, 1.87)
      windowAt(cut, 1.944, 1.171)
      k.box(-w / 2 + 0.164, 1.066, 0.057, 0.085, 2.703, 0.12, lead)
    })
    return true
  },
} satisfies BuildingDetail
