import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { coat, panel } from '../homeFinish'
import { balustrade } from '../homeModern'
import { dish } from '../matthewsVillaParts'
import {
  band,
  blueFront,
  carport,
  door,
  dormer,
  doubleFront,
  garage,
  garageDoor,
  juliet,
  light,
  lintel,
  paired,
  pipe,
  rear,
  roof,
  sky,
  slate,
  stair,
  stock,
  terrace,
} from '../orchardFacades'
import type { Place } from '../placePainters'
import { lampColumn, pitched, walls } from '../placeParts'
import { frameAt } from '../solidSpans'
import { paintYard } from '../yardParts'
import { depth, garden, height, lamp, lampYaw, leftBay, rightBay } from './plans/orchardChambers'

// At the turn into Topper Street the blue finish wraps the entire
// corner. It projects through the lower hip on both sides.
function flats(k: Kit, site: Feature) {
  const at = frameAt(site.points[5], Math.atan2(-7.4, 18.6))
  const far = at(16.943, -3.149),
    valley = at(3.211, -3.149),
    wing = at(3.211, -8.719)
  roof(k, site.points, [far, far, valley, wing, wing, valley], 9.89)
  const [u, v] = at(2.232, -2.232)
  k.at(u, 4.611, v, Math.atan2(-7.4, 18.6), () => {
    k.box(0, 0, 0, 4.539, 9.547, 4.539, 'render:#436da0')
    k.box(0, 4.804, 0, 4.658, 0.115, 4.658, 'metal:#6e6d67')
  })
  walls(k, site, 8.317, ({ w }, b, i) => {
    const l = -w / 2,
      r = w / 2
    if (i === 5 || i === 4) {
      band(k, w, b)
      const x = i === 5 ? l + 2.229 : r - 2.229
      k.at(x, 0, 0.098, 0, () => {
        juliet(k, 0, 2.438, true)
        k.box(0, 6.056, 0.012, 4.527, 0.103, 0.115, '#b6a378')
      })
      if (i === 5) {
        k.box(l + 0.476, 1.812, 0.076, 0.516, 0.356, 0.043, 'metal:#ccaa70')
        stair(k, l + 7.536, 0.754)
        for (const y of [1.622, 4.377, 7.181]) light(k, l + 5.231, y, 0.526, 0.549, 1)
        for (const d of [11.376, 13.611]) {
          paired(k, l + d, stock)
          light(k, l + d, 7.089)
        }
        juliet(k, r - 2.409, 2.385, true)
        pipe(k, l + 5.671)
        pipe(k, r - 4.547)
      } else {
        for (const d of [6.421, 8.782]) {
          paired(k, r - d, stock)
          light(k, r - d, 7.094)
        }
        panel(k, l, l + 1.655, b, 6.046, 0.026, stock)
        pipe(k, l + 0.243)
      }
    } else {
      if (i !== 1) panel(k, l, r, b, 8.317, 0, stock)
      if (i === 1) {
        band(k, w, b, sky)
        panel(k, l, l + 2.106, b, 6.046, 0.027, stock)
        light(k, l + 1.434, 1.471, 1.463, 1.191)
        light(k, l + 1.434, 4.234, 1.442, 1.141)
        light(k, l + 1.434, 7.015, 1.354, 1.193)
        for (const d of [4.283, 7.014, 10.976]) {
          paired(k, l + d, stock)
          light(k, l + d, 7.027)
        }
        pipe(k, l + 0.162)
      } else if (i === 2 || i === 3) rear(k, w, 2)
    }
  })
}

function overGarages(k: Kit, site: Feature) {
  const hand = site.id === 'w869928262' ? 1 : -1
  terrace(k, site, 1, 5.271, 7.64, (w, b) => {
    const l = -w / 2,
      r = w / 2
    if (hand === 1) {
      panel(k, l, r, b, 5.271, 0, stock)
      for (const u of [1.754, 6.248, 9.153]) garageDoor(k, l + u, 2.302)
      door(k, l + 4.051, 'enamel:#332d2b', 'long')
    } else {
      panel(k, l, r, height, 5.271, 0, stock)
      panel(k, l, l + leftBay.l, b, height, 0, stock)
      panel(k, l + leftBay.r, l + rightBay.l, b, height, 0, stock)
      panel(k, l + rightBay.r, r, b, height, 0, stock)
      for (const bay of [leftBay, rightBay]) {
        carport(k, l + bay.l, l + bay.r, b, height, depth, coat('painted:#a8a49a'))
        k.box(l + (bay.l + bay.r) / 2, height + 0.034, 0.072, bay.r - bay.l + 0.085, 0.092, 0.164, '#e9e6da')
      }
      garageDoor(k, l + 4.662, 2.212)
      door(k, l + 6.854, 'enamel:#37956f', 'long')
    }
    for (const u of [1.827, 9.099]) light(k, l + u, 4.243, 1.314, 1.126)
    const x = l + (hand === 1 ? 6.213 : 4.662)
    light(k, x, 3.787, 1.468, 2.103)
    for (const s of [-1, 1]) {
      light(k, x + s * 1.051, 4.246, 0.632, 1.17, 1)
      k.box(x + s * 0.77, 3.261, 0.171, 0.048, 1.135, 0.281, 'metal:#353736')
    }
    balustrade(k, x - 0.806, x + 0.806, 2.687, 0.32, 'bars')
    for (const s of [-1, 1])
      k.rod(x + 0.421 * s, 2.783, 0.356, x - 0.421 * s, 3.782, 0.356, 0.019, 'metal:#393638', 4)
    pipe(k, hand * (r - 0.106), 5.27)
  })
}

// The left edge of the view of no. 7 shows no. 5 with a blue lower
// wall, a framed brick spandrel and the stock gable above it.
function five(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    1,
    8.277,
    9.534,
    (w, b) => {
      band(k, w, b)
      for (const s of [-1, 1]) {
        paired(k, s * 2.906, stock, false, true)
        light(k, s * 2.906, 7.117)
        pipe(k, s * (w / 2 - 0.144))
      }
      door(k, 0, 'enamel:#354251', 'long')
      light(k, 0, 4.323, 0.648, 0.552, 1)
      light(k, 0, 7.287, 0.629, 0.53, 1)
    },
    { colour: sky }
  )
  walls(k, site, 8.277, ({ w }, _, i) => {
    if (i === 2 || i === 0) panel(k, -w / 2, w / 2, 6.069, 8.277, 0.016, stock)
  })
}

// Lower companion to the dormer pair, just inside the Chambers turn.
// The exposed corner and clay roof are visible at no. 4.
function numberTwo(k: Kit, site: Feature) {
  terrace(
    k,
    site,
    3,
    5.312,
    7.547,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 5.312, 0, stock)
      const x = w / 2 - 1.287
      door(k, x, 'enamel:#344640', 'long')
      for (const d of [1.384, 4.026, 6.616]) {
        garageDoor(k, d - w / 2, 2.248)
        light(k, d - w / 2, 4.218)
      }
      light(k, x, 4.253, 0.615, 1.161, 1)
      pipe(k, w / 2 - 0.11, 5.264)
    },
    { finish: coat('plain:#795744').tint }
  )
}

function dormerPair(k: Kit, site: Feature) {
  const first = site.id === 'w869928251',
    hand = first ? -1 : 1
  const eave = 5.54,
    ridge = 9.676
  terrace(
    k,
    site,
    3,
    eave,
    ridge,
    (w, b, d) => {
      panel(k, -w / 2, w / 2, b, eave, 0, sky)
      const x = hand * (w / 2 - 1.601)
      door(k, x, first ? 'enamel:#aa363c' : 'enamel:#c56567', 'long')
      light(k, x, 4.298, 0.727, 0.568, 1)
      paired(k, -x, stock, false, true)
      dormer(k, 0, eave, ridge, d)
      pipe(k, hand * (w / 2 - 0.111), eave)
    },
    { finish: coat('plain:#816354').tint, hips: first ? [2.783, 0] : [0, 2.869] }
  )
}

function corner(k: Kit, site: Feature) {
  const at = frameAt(site.points[5], Math.atan2(-3.3, 8.3))
  const end = at(8.4, -2.819),
    left = at(2.79, -2.818)
  roof(k, site.points, [end, end, end, end, left, left], 10.582)
  const cream = coat('render:#b0c3cd')
  walls(k, site, 8.317, ({ w }, b, i) => {
    if (i === 5) {
      band(k, w, b, cream)
      door(k, 0, 'enamel:#e1dfd6', 'long')
      light(k, 0, 4.291, 0.638, 0.578, 1)
      for (const s of [-1, 1]) {
        paired(k, s * 2.936, stock, false, true)
        light(k, s * 2.92, 7.045, 1.141, 1.194)
        light(k, s * 0.729, 7.34, 0.626, 0.503, 1)
      }
      pipe(k, 0.193 - w / 2)
      dish(k, 0.479 - w / 2, 2.984)
    } else if (i === 4) {
      band(k, w, b, cream)
      paired(k, w / 2 - 1.567, stock, false, true)
      light(k, w / 2 - 1.568, 7.043)
    } else {
      panel(k, -w / 2, w / 2, b, 8.317, 0, stock)
      if (i === 3) rear(k, w, 2)
    }
  })
}

function busway(k: Kit, site: Feature) {
  const end = site.id === 'w869928235'
  blueFront(k, site, 0, end ? 1 : -1, stock, end ? 'enamel:#413833' : 'enamel:#a33231')
  walls(k, site, 8.317, ({ w }, _, i) => {
    if (i !== 0) return
    if (!end) dish(k, 0.655 - w / 2, 3.176)
    if (site.id === 'w869928234') dish(k, w / 2 - 0.357, 6.714)
  })
}

const russet = coat('brick:#a36548')

// Both entries face each other across Chadwick Court. The narrow
// two-storey length has a projecting gable at the court end.
function longHouse(k: Kit, site: Feature) {
  const even = site.id === 'w869928238',
    hand = even ? 1 : -1
  terrace(
    k,
    site,
    even ? 1 : 3,
    5.403,
    7.062,
    (w, b) => {
      panel(k, -w / 2, w / 2, b, 5.403, 0, russet)
      door(k, (w / 2 - 1.16) * hand, undefined, 'single')
      light(k, 2.774 * hand, 4.282, 0.671, 1.149, 1)
      light(k, 1.552 * hand, 1.465, 0.694, 1.223, 1)
      light(k, -1.099 * hand, 4.276, 0.663, 1.165, 1)
      for (const y of [1.453, 4.273]) {
        light(k, -2.514 * hand, y, 1.171, 1.164)
        lintel(k, -2.514 * hand, y + 0.611, 1.224)
      }
      pipe(k, (w / 2 - 0.119) * hand, 5.414)
      if (even) dish(k, w / 2 - 0.392, 3.597)
    },
    { colour: russet }
  )
}

function gableHouse(k: Kit, site: Feature) {
  const even = site.id === 'w869928237',
    front = even ? 1 : 3,
    hand = even ? 1 : -1
  const h = 5.364
  walls(k, site, h, ({ w }, b, i) => {
    panel(k, -w / 2, w / 2, b, h, 0, russet)
    if (i === front) {
      const depth = even ? 9.647 : 10.763
      k.at(0, 0, -depth / 2, Math.PI / 2, () =>
        pitched(k, {
          w: depth / 2,
          d: w / 2,
          eaves: h,
          ridge: even ? 7.091 : 7.586,
          finish: slate,
          wall: russet.tint,
          verge: 0.168,
          over: 0.183,
        })
      )
      door(k, -1.102 * hand, undefined, 'single')
      light(k, 0.796 * hand, 1.519, 1.184, 1.138)
      light(k, 0, 4.202, 1.683, 1.129, 3)
      lintel(k, 0, 4.822, 1.836)
      pipe(k, hand * (0.16 - w / 2), h)
    } else if (i % 2 === front % 2) {
      light(k, 0, 1.422, 1.567, 1.269)
      light(k, 0, 4.221)
    }
  })
}

// The two three-storey rows flank a short footpath to the busway.
// At the path the returns run deeper, with a shorter ridge at right
// angles to the main run. The narrow path has no front hedge.
function chadwickRow(k: Kit, site: Feature) {
  const west = site.id === 'w869928224',
    east = site.id === 'w869928227'
  const hand = west || site.id === 'w869928226' || site.id === 'w869928229' ? -1 : 1
  const frontage = (w: number, b: number) => {
    band(k, w, b, stock)
    const x = (w / 2 - 1.228) * hand
    door(k, x, 'enamel:#454644', 'long')
    light(k, x, 4.226, 0.589, 0.536, 1)
    paired(k, -x, sky, false, true)
    for (const s of [-1, 1]) light(k, s * w * 0.24, 7.064, 1.113, 1.185)
    if (hand === 1) pipe(k, w / 2 - 0.098)
  }
  if (!east && !west) {
    terrace(k, site, 0, 8.317, 10.116, frontage, { rearBays: 2 })
    return
  }
  const end = west ? 3 : 1
  walls(k, site, 8.317, ({ w }, b, i) => {
    if (i === 0) {
      frontage(w, b)
      return
    }
    panel(k, -w / 2, w / 2, b, 8.317, 0, stock)
    if (i === 2) rear(k, w, 2)
    if (i === end) {
      for (const y of [1.531, 4.337, 7.071]) light(k, 1.079, y, 0.708, 1.136, 1)
      const depth = west ? 6.414 : 6.533
      k.at(0, 0, -depth / 2, 0, () =>
        pitched(k, {
          w: w / 2,
          d: depth / 2,
          eaves: 8.317,
          ridge: 10.113,
          finish: slate,
          wall: stock.tint,
          over: 0.158,
          verge: 0.157,
        })
      )
    }
  })
}

export default {
  homes: {
    w869928261: flats,
    w869928262: overGarages,
    w869928263: overGarages,
    w206182696: five,
    w869928253: numberTwo,
    w206182707: (k, s) => doubleFront(k, s, 1, 'enamel:#435869'),
    w206882121: (k, s) => doubleFront(k, s, 1, 'enamel:#4a585e'),
    w206182698: (k, s) => garage(k, s, 0, 10),
    w206182702: (k, s) => garage(k, s, 3, 2, false),
    w206882120: (k, s) => garage(k, s, 1, 2),
    w206882122: (k, s) => garage(k, s, 1, 2),
    w869928251: dormerPair,
    w869928252: dormerPair,
    w869928236: corner,
    w869928233: busway,
    w869928234: busway,
    w869928235: busway,
    w869928237: gableHouse,
    w869928238: longHouse,
    w869928232: longHouse,
    w869928231: gableHouse,
    w869928224: chadwickRow,
    w869928225: chadwickRow,
    w869928226: chadwickRow,
    w869928227: chadwickRow,
    w869928228: chadwickRow,
    w869928229: chadwickRow,
    w869928230: chadwickRow,
  },
  *paint(k) {
    yield* paintYard(k, garden)
    lampColumn(k, ...lamp, lampYaw, 4.53)
  },
} satisfies Place
