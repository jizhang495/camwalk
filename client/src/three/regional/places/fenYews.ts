import { entrance } from '../../blocks/grantchesterCottages'
import { sashWindow } from '../../blocks/sashWindow'
import { rigid, type Kit } from '../../kit'
import { gauged } from '../bridgeLaneParts'
import type { Place } from '../placePainters'
import { glazed, pitched } from '../placeParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { pair, pairYaw, yard } from './plans/fenYews'

// Nos. 7 and 9 shelter behind the hedge. The high ridge continues over
// the party wall and drops on the eastern side beside Ancient Shepherds.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=10
const slate = 'slate:#62625f'
const stock = 'stock:#d5c19c'
const gault = 'mixedStock:#decca8:#baa67e:0.154'
const milk = '#f1ebda'
const iron = 'metal:#3f3a33'

function lights(k: Kit, x: number, low: boolean) {
  const w = low ? 1.111 : 0.977
  const h = low ? 1.292 : 1.051
  const sill = low ? 0.799 : 2.935
  k.box(x, sill + h / 2, 0.014, w + 0.091, h + 0.061, 0.053, '#60584a')
  sashWindow(k, x, sill + h / 2, 0.054, w, h, 3, milk)
  k.box(x, sill - 0.064, 0.068, w + 0.126, 0.097, 0.204, 'stone:#c3b494')
  gauged(k, { x, sill, w: w + 0.087, h: h + 0.053, arch: 0.047 }, stock, 0.179)
}

// The kitchen ranges fall away on the garden side.
function kitchen(k: Kit, x: number, z: number, w: number, d: number) {
  k.box(x, 1.072, z, w, 2.812, d, stock)
  k.at(x, 0, z, Math.PI / 2, () =>
    pitched(k, {
      w: d / 2,
      d: w / 2,
      eaves: 2.478,
      ridge: 3.207,
      wall: stock,
      finish: slate,
      over: 0.107,
      verge: 0.097,
    })
  )
  k.at(x, 0, z - d / 2, Math.PI, () => glazed(k, 0, 0.853, 1.538, 1.208, { transom: 0.743 }))
}

// Split the pitched roof at the shared wall so an isolated house keeps
// its own span in the catalogue.
function upperRoof(k: Kit, x: number, w: number, wall: string) {
  k.at(x, 0, -3.869, 0, () =>
    pitched(k, {
      w: w / 2,
      d: 3.869,
      eaves: 4.44,
      ridge: 6.721,
      wall,
      finish: slate,
      over: 0.117,
      verge: 0,
      trim: slate,
    })
  )
}

function seven(k: Kit) {
  k.box(2.873, 1.862, -5.136, 5.746, 4.408, 10.272, stock)
  k.at(2.873, 0, -5.136, 0, () =>
    pitched(k, {
      w: 2.873,
      d: 5.136,
      eaves: 4.066,
      ridge: 5.931,
      wall: stock,
      finish: 'slate:#716f68',
      over: 0.111,
      verge: 0.083,
    })
  )
  k.box(7.343, 2.037, -3.869, 3.194, 4.806, 7.738, stock)
  upperRoof(k, 7.343, 3.194, stock)
  k.box(7.343, 1.08, -9.008, 3.194, 2.847, 2.54, stock)
  k.box(7.343, 2.58, -9.008, 3.194, 0.162, 2.54, '#706961')
  kitchen(k, 6.782, -11.961, 4.457, 3.474)
  downpipe(k, 0.123, 0.091, 3.938, iron)
  for (const u of [1.653, 4.298]) {
    glazed(k, u, 0.813, 1.328, 1.29, { frame: milk, lights: 2, transom: 0.669 })
    glazed(k, u, 2.744, 1.134, 1.014, { frame: milk, lights: 2 })
  }
  entrance(k, 7.239, 0.103, '#565e59')
  lights(k, 7.239, false)
}

function nine(k: Kit) {
  k.box(13.167, 2.037, -3.869, 8.454, 4.806, 7.738, gault)
  upperRoof(k, 13.167, 8.454, gault)
  downpipe(k, 17.274, 0.106, 4.299, iron)
  k.box(13.167, 1.112, -8.675, 8.454, 2.822, 1.874, gault)
  k.box(13.167, 2.574, -8.675, 8.491, 0.157, 2.011, '#756b5c')
  kitchen(k, 15.343, -12.299, 4.134, 5.556)
  for (const u of [10.497, 15.826]) {
    lights(k, u, true)
    lights(k, u, false)
  }
  entrance(k, 12.975, 0.098, '#423d35')
  k.at(11.247, 0, -9.612, Math.PI, () => glazed(k, 0, 0.896, 1.449, 1.151, { lights: 2 }))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
  },
  homes: {
    w677150655: (k) => rigid(k, 7.788, () => k.at(pair[0], 0, pair[1], pairYaw, () => seven(k))),
    w677150654: (k) => rigid(k, 7.788, () => k.at(pair[0], 0, pair[1], pairYaw, () => nine(k))),
  },
} satisfies Place
