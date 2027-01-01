import type { Feature } from '../../../geo'
import { rigid, type Kit } from '../../kit'
import { flatRoof } from '../bakerWindows'
import { rect } from '../judgeParts'
import { coat, panel } from '../homeFinish'
import { dish } from '../matthewsVillaParts'
import { casement, frame } from '../orchardAsterParts'
import { garageDoor, gardenRails, pipe } from '../orchardFacades'
import { bow, entry, mansard, square, stair, steel } from '../orchardSweetpeaFlats'
import { chalk, red, slate, verge } from '../orchardSweetpeaParts'
import type { Place } from '../placePainters'
import { along, cycleStand, lampColumn, pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  divider,
  garden,
  hoops,
  lamps,
  railing,
  standOrigin,
  standYaw,
  westYaw,
} from './plans/orchardSweetpeaCourt'

const pale = coat('gault:#d5b892')
const cream = coat('render:#eedfbe')
const dark = 'matte:#524135'
const roofEdge = 'metal:#959694'
const levels = [1.423, 4.219, 7.048, 9.888]

function stackLights(k: Kit, x: number, w = 1.367, count = 4, n = 2) {
  for (const y of levels.slice(0, count)) casement(k, x, y, w, 1.137, n, 'none')
}

function railBay(k: Kit, x: number, round = false, top = 3) {
  casement(k, x, 1.244, 1.451, 2.083, 2, 'none')
  for (let j = 1; j <= top; j++) {
    if (round) bow(k, x, j * 2.828)
    else square(k, x, j * 2.828)
  }
  if (round) return
  for (const s of [-1, 1]) {
    k.box(x + s * 1.181, top * 1.414 + 0.514, 0.971, 0.061, top * 2.828 + 1.064, 0.072, steel)
  }
}

// The diagonal end faces the white crescent. A hip meets the longer
// ridge at the angle. The colours change again at the first stair.
function end(k: Kit, site: Feature) {
  const h = 11.357,
    high = 14.352
  const a: [number, number] = [92.656, -3176.051]
  const b: [number, number] = [88.712, -3171.231]
  const c: [number, number] = [89.096, -3164.425]
  const crests = [c, c, c, b, a, a, b]
  const at = ([x, z]: [number, number], y: number): P3 => [x, y, z]
  walls(k, site, h, ({ w }, base, i) => {
    panel(k, -w / 2, w / 2, base, h, 0, pale)
    k.box(0, h - 0.086, 0.111, w, 0.112, 0.213, frame)
    if (i === 5) {
      for (const x of [-2.462, 0, 2.462]) stackLights(k, x)
      verge(k, -w / 2 + 0.145, 6.75, h, high)
    } else if (i === 6) {
      railBay(k, 0.225)
      stackLights(k, -2.902, 0.875, 4, 1)
    } else if (i === 2 || i === 4) {
      stackLights(k, -1.603, 1.242)
      stackLights(k, 1.361, 0.752, 4, 1)
    }
  })
  for (let i = 0; i < site.points.length; i++) {
    const j = (i + 1) % site.points.length,
      p = site.points[i],
      q = site.points[j]
    if (i === 1) {
      sheet(k, [at(p, h), at(q, h), at(c, high)], pale.tint)
      continue
    }
    const roof = [at(p, h), at(q, h), at(crests[j], high)]
    if (crests[j] !== crests[i]) roof.push(at(crests[i], high))
    sheet(k, roof, i === 4 ? pale.tint : slate)
  }
  for (const [u, v] of [
    [a, b],
    [b, c],
  ])
    k.rod(...at(u, high), ...at(v, high), 0.071, frame, 6)
}

function balconyStack(k: Kit, x: number, wide = 2.786) {
  k.box(x, 5.747, -0.458, wide, 11.612, 1.311, chalk.tint)
  k.box(x, 11.553, -0.511, wide + 0.182, 0.075, 1.472, roofEdge)
  k.at(x, 0, 0.201, 0, () => railBay(k, 0))
}

// The west elevation changes from four floors with dormers to a set
// back roof apartment. Carry its canopy across the adjoining footprint.
function upper(k: Kit, l: number, r: number, d: number) {
  const x = (l + r) / 2,
    w = r - l
  // A short exposed strip around the timber setback.
  k.box(x, 11.971, -d / 2, w, 0.127, d, '#92816b')
  k.box(x, 13.48, -d / 2, w, 2.986, d - 0.491, dark)
  k.box(x, 15.046, -d / 2, w + 0.047, 0.211, d + 1.346, roofEdge)
  k.box(x, 12.167, 0.041, w, 0.482, 0.193, cream.tint)
  k.box(x, 12.414, 0.018, w + 0.029, 0.083, 0.271, '#9b8b73')
  for (let j = 1; j < 16; j++) rect(k, l, r, 12.264 + j * 0.164, 12.278 + j * 0.164, -0.233, '#49352a')
  for (const s of [-1, 1])
    k.at(x + s * w * 0.262, 0, -0.218, 0, () => casement(k, 0, 13.547, 1.945, 1.392, 3, 'none'))
}

function front(k: Kit) {
  stair(k, 1.577, 3.028, 11.102)
  pipe(k, 3.328, 10.122)
  for (const y of [2.844, 5.675]) bow(k, 5.838, y, 2.169)
  k.box(5.838, 3.29, 1.077, 0.053, 6.781, 0.053, steel)
  mansard(k, 5.838, 1.357)
  k.box(9.051, 5.624, -0.184, 1.989, 11.379, 0.882, cream.tint)
  k.at(9.051, 0, 0.262, 0, () => stackLights(k, 0, 0.968, 4, 1))
  stackLights(k, 11.466, 1.164, 3)
  mansard(k, 11.466, 1.231)
  stair(k, 14.253, 2.436, 11.16)
  for (const x of [16.424, 18.36, 23.442]) stackLights(k, x, 1.125)
  for (const y of levels.slice(1)) casement(k, 22.114, y, 0.49, 0.526, 1, 'none')
  for (const y of [2.834, 5.662, 8.49]) bow(k, 20.464, y, 1.854)
  casement(k, 20.464, 1.199, 1.373, 2.029)
  pipe(k, 22.842, 11.53)
}

function court(k: Kit) {
  stackLights(k, 1.814)
  stackLights(k, 5.166, 0.831, 4, 1)
  stackLights(k, 8.101)
  entry(k, 10.895)
  for (const y of [4.046, 6.831, 9.621]) casement(k, 10.895, y, 0.748, 0.625, 1, 'none')
  for (const x of [13.669, 16.391, 18.991, 21.183]) {
    const narrow = x > 20
    if (x < 14) {
      // The refuse store has a dark slatted inner door behind the lintel.
      k.box(x, 1.152, 0.021, 2.149, 2.389, 0.074, 'metal:#342f28')
      for (let j = 0; j < 19; j++) k.box(x, 0.125 + j * 0.119, 0.074, 2.057, 0.047, 0.073, 'metal:#514f45')
      k.box(x, 2.352, 0.047, 2.308, 0.133, 0.188, 'castConcrete:#ceba94')
      k.box(x + 0.887, 1.213, 0.128, 0.065, 0.322, 0.086, steel)
    } else if (x < 20) garageDoor(k, x, 2.197)
    else entry(k, x, 1.161)
    for (const y of [4.061, 6.933]) casement(k, x, y, narrow ? 0.958 : 1.155, 1.216, narrow ? 1 : 2)
    mansard(k, x, narrow ? 0.922 : 1.194, narrow ? 1 : 2)
  }
  k.box(23.538, 5.136, -0.125, 2.778, 10.669, 0.616, chalk.tint)
  k.at(23.538, 0, 0.185, 0, () => {
    entry(k, 0, 1.093)
    for (const y of [4.013, 6.858]) casement(k, 0, y, 0.598, 0.549, 1)
  })
  for (const x of [9.317, 12.186, 14.96, 17.764, 20.234, 22.102]) pipe(k, x, 10.049)
  for (const y of [4.537, 7.182]) dish(k, 22.463, y)
}

function westWing(k: Kit, site: Feature) {
  const h = 10.276
  walls(k, site, h, ({ w }, b, i) => {
    if (i === 0 || i === 2) return
    k.at(-w / 2, 0, 0, 0, () => {
      const west = i === 3
      panel(k, 0, west ? 15.441 : 9.854, b, h, 0, pale)
      if (west) panel(k, 15.441, w, b, 12.013, 0, cream)
      else {
        panel(k, 9.854, w, b, h, 0, pale)
        panel(k, 0, w - 15.397, h, 12.013, 0, pale)
      }
      if (west) {
        upper(k, 15.441, w, 7.448)
        front(k)
        k.at(7.737, 0, -3.716, 0, () =>
          pitched(k, {
            w: 7.732,
            d: 3.716,
            eaves: h,
            ridge: 14.352,
            finish: slate,
            wall: pale.tint,
            trim: frame,
            over: 0.119,
            verge: 0.028,
          })
        )
      } else court(k)
    })
  })
}

function southCorner(k: Kit, site: Feature) {
  const h = 12.013
  const p = site.points
  flatRoof(k, [p[0], p[1], p[2], [99.217, -3136.961], p[5], p[6], p[7]], h + 0.034, 0.06, '#978b73')
  walls(k, site, h, ({ w }, b, i) => {
    if (i === 6 || i === 3) return
    k.at(-w / 2, 0, 0, 0, () => {
      if (i === 7) {
        panel(k, 0, w, b, h, 0, cream)
        upper(k, 0, w, 7.432)
        for (const x of [1.499, 3.689, 6.364]) stackLights(k, x, 1.124)
        for (const y of levels) casement(k, 8.286, y, 0.593, 0.542, 1, 'none')
        pipe(k, 9.604, h)
      } else if (i === 0) {
        panel(k, 0, w, b, h, 0, cream)
        railBay(k, 2.791, true)
        stackLights(k, 5.704)
        stair(k, 9.232, 3.104, 14.623)
        k.box(8.794, 13.511, -2.061, 4.637, 2.974, 4.146, dark)
        k.box(9.269, 14.984, -1.753, 4.404, 0.204, 4.871, roofEdge)
        k.at(0, 0, 0.194, 0, () => casement(k, 9.271, 13.393, 2.055, 1.187, 3, 'none'))
        k.box(3.847, 12.454, 0.072, 7.608, 0.893, 0.209, cream.tint)
        k.box(3.845, 12.916, 0.081, 7.634, 0.095, 0.271, roofEdge)
        pipe(k, 7.19, 12.431)
      } else if (i === 2) {
        panel(k, 0, w, b, 10.239, 0, pale)
        for (const x of [1.315, 3.658]) {
          stackLights(k, x, 1.262, 3)
          mansard(k, x, 1.301)
        }
        k.box(-0.036, 11.151, -3.107, 0.097, 1.941, 6.357, pale.tint)
        balconyStack(k, w - 2.341, 2.979)
        pipe(k, w - 0.413, 10.181)
        k.at(w / 2, 0, -3.21, 0, () =>
          pitched(k, {
            w: w / 2,
            d: 3.21,
            eaves: 10.239,
            ridge: 13.529,
            finish: slate,
            wall: pale.tint,
            over: 0.13,
            verge: 0.044,
          })
        )
      } else {
        panel(k, 0, w, b, i === 4 ? 10.239 : h, 0, pale)
        if (i === 4 || i === 5)
          for (let j = 0; j < Math.round(w / 3.147); j++)
            stackLights(k, ((j + 0.5) * w) / Math.round(w / 3.147), 1.277, 3)
      }
    })
  })
}

// At the east end the ridge drops a full storey. The two parts share
// a party wall above the entrance but have different lines of dormers.
function southWing(k: Kit, site: Feature) {
  const end = 19.078
  walls(k, site, 10.239, ({ w }, b, i) => {
    if (i === 3) return
    if (i === 1) {
      panel(k, -w / 2, w / 2, b, 8.68, 0, pale)
      return
    }
    k.at(-w / 2, 0, 0, 0, () => {
      const u = i === 0 ? end : w - end
      panel(k, 0, u, b, i === 0 ? 10.239 : 8.68, 0, pale)
      panel(k, u, w, b, i === 0 ? 8.68 : 10.239, 0, pale)
      if (i === 0) {
        k.at(u / 2, 0, -3.251, 0, () =>
          pitched(k, {
            w: u / 2,
            d: 3.251,
            eaves: 10.239,
            ridge: 13.529,
            finish: slate,
            wall: pale.tint,
            over: 0.123,
            verge: 0.036,
          })
        )
        k.at((w + u) / 2, 0, -3.251, 0, () =>
          pitched(k, {
            w: (w - u) / 2,
            d: 3.251,
            eaves: 8.68,
            ridge: 11.158,
            finish: slate,
            wall: pale.tint,
            over: 0.118,
            verge: 0.022,
          })
        )
        verge(k, 0.128, 6.503, 10.239, 13.529)
        verge(k, u - 0.154, 6.503, 10.239, 13.529)
        verge(k, w - 0.142, 6.503, 8.68, 11.158)
        balconyStack(k, 3.711, 3.272)
        for (const x of [7.733, 13.571]) {
          stackLights(k, x, 1.198, 3)
          mansard(k, x, 1.283)
        }
        k.box(10.614, 5.516, -0.122, 2.134, 11.339, 0.537, cream.tint)
        k.at(0, 0, 0.148, 0, () => stackLights(k, 10.614, 1.194))
        stair(k, 17.115, 3.312, 11.106)
        stackLights(k, 20.447, 1.112, 3)
        stackLights(k, 23.012, 1.116, 3)
        k.box(26.342, 4.139, 0.113, 3.334, 8.714, 0.294, cream.tint)
        k.at(26.342, 0, 0.27, 0, () => {
          casement(k, 0, 1.274, 1.461, 2.052)
          bow(k, 0, 2.887)
          bow(k, 0, 5.727)
        })
        for (const x of [1.352, 11.956, 15.267]) pipe(k, x, 10.261)
        pipe(k, w - 0.382, 8.68)
      } else {
        for (const x of [2.031, 5.282]) stackLights(k, x, 1.429, 3)
        stackLights(k, 8.288, 0.616, 3, 1)
        for (const x of [12.813, 16.451, 20.091, 24.343, 27.917]) {
          stackLights(k, x, 1.331, 3)
          mansard(k, x, 1.131)
        }
        pipe(k, 0.489, 8.647)
      }
    })
  })
}

// Two low separate front doors below the red gable and the curved rail.
function redWing(k: Kit, site: Feature) {
  walls(k, site, 5.478, ({ w }, b, i) => {
    if (i !== 1) panel(k, -w / 2, w / 2, b, 5.478, 0, red)
    if (i === 3) {
      for (let x = -6; x < 6; x += 2.765) {
        casement(k, x, 1.388, 1.123)
        casement(k, x, 4.199, 1.272)
      }
    }
    if (i !== 1) return
    k.at(0, 0, -3.144, 0, () =>
      pitched(k, {
        w: w / 2,
        d: 3.144,
        eaves: 5.478,
        ridge: 7.914,
        finish: slate,
        wall: red.tint,
        over: 0.144,
        verge: 0.045,
      })
    )
    k.at(-w / 2, 0, 0, 0, () => {
      panel(k, 0, w, b, 3.214, 0, red)
      panel(k, 8.351, w, 3.214, 5.478, 0, red)
      panel(k, 0, 8.351, 3.214, 5.478, 0, cream)
      for (const x of [1.346, 5.069]) {
        k.box(x, 1.181, 0.043, 1.444, 2.497, 0.108, '#342f2a')
        for (let j = -3; j <= 3; j++) k.box(x + j * 0.176, 1.173, 0.11, 0.165, 2.382, 0.068, 'matte:#4c3f33')
        k.box(x + 0.069, 1.123, 0.167, 0.055, 0.477, 0.082, steel)
        k.box(x + 0.928, 1.879, 0.134, 0.179, 0.291, 0.252, '#ffe4a3')
      }
      for (const x of [1.852, 5.491]) {
        k.box(x, 4.838, -0.54, 1.596, 1.988, 1.301, cream.tint)
        k.box(x, 5.885, -0.659, 1.881, 0.111, 1.614, frame)
        k.at(0, 0, 0.117, 0, () => casement(k, x, 4.379, 1.186, 1.713))
      }
      k.box(10.659, 2.722, -0.295, 3.849, 5.95, 1.291, cream.tint)
      k.at(10.659, 0, 0.361, 0, () => {
        bow(k, 0, 2.83, 2.974)
        k.box(0, 1.392, 1.077, 0.053, 2.853, 0.053, steel)
        for (const s of [-1, 1]) casement(k, s * 1.11, 1.526, 0.706, 0.69, 1)
      })
      for (const x of [0.116, 3.793, w - 0.483]) pipe(k, x, 5.498)
      k.box(w - 0.126, 5.806, 0.021, 0.289, 0.916, 0.35, red.tint)
    })
  })
}

function shelter(k: Kit) {
  k.at(standOrigin[0], 0, standOrigin[1], standYaw, () => {
    k.box(6, 2.655, 1.099, 12.283, 0.087, 2.472, 'metal:#273033', 0.054)
    k.box(6, 2.598, 2.299, 12.296, 0.118, 0.091, 'metal:#386072')
    for (let j = 0; j <= 8; j++) {
      const x = j * 1.5
      k.box(x, 1.266, 0, 0.088, 2.862, 0.089, steel)
      k.box(x, 2.586, 1.075, 0.051, 0.069, 2.35, steel, 0.054)
      k.box(x, 2.709, 1.095, 0.054, 0.052, 2.428, 'metal:#939995', 0.054)
      k.rod(x, 2.063, 0, x, 2.561, 0.546, 0.047, steel, 5)
      if (j > 0) {
        k.box(x - 0.75, 1.419, 0, 1.398, 2.212, 0.035, 'glass:#798976')
        k.box(x - 0.75, 1.372, 0.027, 1.406, 0.054, 0.027, '#7cadc1')
      }
    }
    for (const x of hoops) cycleStand(k, x, 1.255)
  })
}

export default {
  homes: {
    w262298758: end,
    w262298759: westWing,
    w262298760: southCorner,
    w262427077: southWing,
    w886314985: redWing,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    yield* gardenRails(k, railing)
    along(k, divider, 2.137, (w, _, last) => {
      k.box(0, 0.545, 0, w + 0.013, 0.092, 0.077, '#80705b')
      k.box(-w / 2, 0.23, 0, 0.082, 0.729, 0.082, steel)
      if (last) k.box(w / 2, 0.23, 0, 0.082, 0.729, 0.082, steel)
    })
    yield
    for (const [i, p] of lamps.entries())
      lampColumn(k, ...p, i ? standYaw : westYaw, i ? 5.758 : 6.526, i ? 'metal:#808680' : 'metal:#304464')
    rigid(k, k.ground(...standOrigin), () => shelter(k))
  },
} satisfies Place
