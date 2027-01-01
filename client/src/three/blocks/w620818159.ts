import type { Kit } from '../kit'
import { entrance } from '../regional/chieftainJoinery'
import { panel } from './botolphMasonry'
import { buff, coping, edge, flatWindow, loggia, parapet, plinth, stackedPair } from './kestrelRiseFlats'
import { localFront, localReturn } from './kestrelRiseStore'
import { flatRoof } from './sidneyCourts'
import type { BuildingDetail } from './types'

const top = 10.122

function square(k: Kit, w: number) {
  localFront(k, w)
  panel(k, w / 2, (top + 4.667) / 2, 0, w, top - 4.667, buff)
  for (const [i, x] of [0.981, 3.605, 6.994, 11.151, 14.477, 17.612].entries()) {
    const width = [0.836, 1.142, 1.336, 1.123, 0.91, 0.72][i]
    for (const sill of [5.633, 8.082]) flatWindow(k, x, sill, width, 1.421, i + (sill > 8 ? 1 : 0))
  }
}

function osprey(k: Kit, w: number) {
  localReturn(k)
  k.box((w + 11.665) / 2, 1.681, -0.196, w - 11.665, 4.107, 0.392, plinth)
  // Each pair of balconies sits back into the brickwork.
  let start = 0
  for (const centre of [5.354, 14.056, 22.754]) {
    const end = centre - 1.271
    panel(k, (start + end) / 2, (top + 3.734) / 2, 0, end - start, top - 3.734, buff)
    loggia(k, centre, 2.542)
    start = centre + 1.271
  }
  panel(k, (start + w) / 2, (top + 3.734) / 2, 0, w - start, top - 3.734, buff)
  for (const [i, x] of [1.302, 8.457, 10.313, 17.226, 19.026, 25.987, 27.721].entries()) {
    stackedPair(k, x, i % 2 ? 0.873 : 1.144, i + 2)
  }
  for (const x of [13.961, 15.244, 21.32, 25.984, 27.702]) flatWindow(k, x, 0.881, 1.13, 1.489, Math.round(x))
  entrance(k, 18.163)
  k.box(18.163, 2.452, 0.377, 2.696, 0.162, 0.923, coping)
}

// The shorter back walls meet the loading court and the path towards
// Dove Drive. Keep the loading shutters and service gates shut.
function rear(k: Kit, w: number, side: number) {
  panel(k, w / 2, 1.655, 0, w, 4.158, plinth)
  panel(k, w / 2, (top + 3.734) / 2, 0, w, top - 3.734, buff)
  const n = side === 0 ? 5 : 3
  for (let i = 0; i < n; i++) {
    const x = (w * (i + 0.5)) / n
    for (const sill of [4.523, 7.252]) flatWindow(k, x, sill, i % 2 ? 1.029 : 1.492, 1.514, i + side)
    if (side !== 5 && i === 0) {
      k.box(x, 1.381, 0.026, 2.714, 2.941, 0.141, coping)
      panel(k, x, 1.391, 0.103, 2.505, 2.738, 'ribbedMetal:#777675')
    } else if (side === 5 || (side === 0 && i > 2)) flatWindow(k, x, 0.859, 1.229, 1.512, i)
  }
  if (side === 1) entrance(k, w - 1.929)
}

// The primary corner and the two-level shops beyond share the wall
// between points 2 and 3. The return turns to face Piper Green.
const model: BuildingDetail = {
  id: 'w620818159',
  name: 'Sainsbury’s Local, Trumpington Meadows',
  aliases: ["Sainsbury's Local, Kestrel Rise"],
  view: [-884.857, 3843.626, -896.9, 3848.187, 2.19],
  wall: buff,
  roof: coping,
  roofRise: 0,
  eaves: top,
  mass(k, { points }) {
    if (points.length !== 6) return false
    flatRoof(k, points, top - 0.174, 'metal:#85817b')
    for (const [i, a] of points.entries()) {
      edge(k, a, points[(i + 1) % points.length], (w) => {
        parapet(k, w, top)
        if (i === 3) square(k, w)
        else if (i === 4) osprey(k, w)
        else if (i === 2) panel(k, w / 2, top / 2, 0, w, top, buff)
        else rear(k, w, i)
      })
    }
    return true
  },
}
export default model
