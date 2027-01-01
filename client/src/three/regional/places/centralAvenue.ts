import type { Feature, Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { onGround } from '../brickWalls'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pitched, sheet, walls, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  entry,
  entryYaw,
  flatsFront,
  flatsYaw,
  garden,
  nameBoard,
  pass,
  turn,
  turnYaw,
} from './plans/centralAvenue'

const buff = coat('gault:#d9be8b')
const iron = 'metal:#292a28'
const stone = 'castConcrete:#e9e1d2'
const tiles = 'slate:#494950'
const eave = 8.274
const ridge = 11.336

function light(k: Kit, x: number, y: number, w: number, h: number) {
  k.box(x, y, 0.043, w + 0.132, h + 0.129, 0.143, iron)
  windowGlass(k, x, y, 0.119, w, h, Math.round(11 * x + y))
  if (w > 0.91) k.box(x, y, 0.125, 0.036, h, 0.038, iron)
}

function guard(k: Kit, x: number, y: number) {
  k.box(x, y, 0.237, 1.632, 0.056, 0.055, iron)
  k.box(x, y + 1.03, 0.237, 1.632, 0.054, 0.052, iron)
  for (let i = -6; i <= 6; i++) k.box(x + i * 0.132, y + 0.514, 0.237, 0.022, 1.014, 0.024, iron)
  for (const s of [-1, 1]) k.box(x + 0.79 * s, y + 1.03, 0.111, 0.031, 0.042, 0.239, iron)
}

function bay(k: Kit) {
  k.box(0, 5.671, 0.117, 2.143, 5.647, 0.318, stone)
  k.box(0, 2.784, 0.214, 2.256, 0.179, 0.515, stone)
  k.box(0, 2.683, 0.138, 2.189, 0.072, 0.425, iron)
  light(k, 0.07, 1.45, 1.103, 1.259)
  k.at(0, 0, 0.276, 0, () => {
    for (const y of [2.941, 5.63]) {
      light(k, 0, y + 1.051, 1.156, 2.006)
      guard(k, 0, y + 0.132)
    }
  })
}

function stack(k: Kit, x: number, y: number, z: number) {
  k.box(x, y + 0.373, z, 0.649, 0.931, 0.91, buff.tint)
  k.box(x, y + 0.803, z, 0.733, 0.157, 0.992, '#b5986c')
  k.box(x, y + 0.923, z, 0.782, 0.079, 1.048, '#847560')
  for (const v of [-0.191, 0.191]) k.cyl(x, y + 1.085, z + v, 0.119, 0.119, 0.31, '#915943', 8)
}

function cornerHouse(k: Kit, site: Feature) {
  walls(k, site, eave, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, eave, 0, buff)
    if (i === 2)
      for (const x of [-1.262, 1.273]) for (const y of [1.46, 4.045, 6.861]) light(k, x, y, 1.186, 1.291)
  })
  const [x, z] = turn(0, 0)
  k.at(x, 0, z, turnYaw, () => {
    // The rainwater channel is tucked behind the raised brickwork.
    k.at(2.729, 0, -4.695, 0, () =>
      pitched(k, {
        w: 2.74,
        d: 4.606,
        eaves: eave,
        ridge,
        finish: tiles,
        wall: buff.tint,
        over: 0,
        verge: 0.024,
        trim: '#82796b',
      })
    )
    // The corner parapet rises over the little horizontal lights and
    // turns across the gable to the ridge stack.
    const a: P3 = [0, 8.86, 0.124],
      b: P3 = [5.536, 10.052, 0.124],
      c: P3 = [5.536, 10.052, -2.677]
    sheet(k, [[0, 8.026, 0.124], [5.536, 8.026, 0.124], b, a], buff.tint)
    sheet(k, [[5.536, 8.026, 0.124], [5.536, 8.026, -2.677], c, b], buff.tint)
    const d: P3 = [0, 8.86, -2.677]
    sheet(k, [[0, 8.026, -2.677], [0, 8.026, 0.124], a, d], buff.tint)
    sheet(k, [[5.536, 8.026, -2.677], [0, 8.026, -2.677], d, c], buff.tint)
    sheet(k, [a, b, c, d], tiles)
    k.rod(...a, ...b, 0.074, '#7e705f', 5)
    k.rod(...b, ...c, 0.074, '#7e705f', 5)
    stack(k, 5.209, ridge - 0.08, -4.631)
    stack(k, 5.19, 9.764, -0.429)
    for (const y of [4.595, 7.309]) light(k, 1.097, y, 0.758, 0.302)
    k.box(1.071, 1.096, 0.043, 1.044, 2.241, 0.156, iron)
    k.box(1.071, 2.375, 0.347, 2.005, 0.116, 0.819, stone)
    k.box(1.071, 2.461, 0.34, 2.148, 0.066, 0.914, 'metal:#74716c')
    k.box(1.071, 0.954, 0.128, 0.3, 0.057, 0.037, 'metal:#a99158')
    k.box(0.123, 4.097, 0.137, 0.078, 8.396, 0.082, iron)
    k.at(4.652, 0, 0, 0, () => bay(k))
    k.at(5.486, 0, -0.826, Math.PI / 2, () => bay(k))
  })
}

function drive(k: Kit, site: Feature) {
  const eaves = 4.916,
    low = pass.footprint.above[0][0]
  for (const pier of [pass.left, pass.right])
    walls(k, site, low, ({ w }, base) => masonry(k, -w / 2, w / 2, base, low, 0, buff), pier)
  walls(
    k,
    site,
    eaves,
    ({ w }, _, i) => {
      masonry(k, -w / 2, w / 2, low, eaves, 0, buff)
      if (i % 2 === 1) return
      light(k, 0, 3.787, 1.308, 1.164)
      k.box(0, low + 0.109, 0.034, w, 0.218, 0.104, stone)
    },
    pass.upper
  )
  const [x, z] = entry(1.417, -3.51)
  sheet(k, pass.upper.map(([u, v]): P3 => [u, low, v]).reverse(), '#978771')
  k.at(x, 0, z, entryYaw, () => {
    pitched(k, {
      w: 1.408,
      d: 3.494,
      eaves,
      ridge: 6.531,
      finish: tiles,
      wall: buff.tint,
      over: 0.123,
      verge: 0.04,
      trim: '#e4dfcf',
    })
  })
}

// The taller end across w206272732 from no. 50. The metre survey
// separates a short high ridge along the avenue and a lower one behind.
function flats(k: Kit, site: Feature) {
  const at = flatsFront
  const front = [at(0, 0), at(9.548, 0), at(9.525, -9.686), at(0, -9.696)]
  const rear = [at(0, -9.692), at(8.024, -9.715), at(7.984, -20.82), at(0, -20.866)]
  const wing = (points: Vec2[], levels: number, eaves: number, blank: number) => {
    walls(
      k,
      site,
      eaves,
      ({ w }, base, i) => {
        masonry(k, -w / 2, w / 2, base, eaves, 0, buff)
        if (i === blank) return
        const count = Math.round(w / 3.254)
        for (let j = 0; j < count; j++) {
          const x = w * ((j + 0.5) / count - 0.5)
          for (let f = 0; f < levels; f++) {
            if (levels === 4 && i === 0 && j === 1 && f === 0) {
              light(k, x, 1.101, 1.324, 2.113)
              k.box(x, 2.322, 0.387, 2.047, 0.141, 0.892, stone)
            } else if (f > 0 && j === 0) {
              light(k, x, 1.313 + f * 2.712, 1.296, 2.06)
              guard(k, x, 0.403 + f * 2.712)
            } else light(k, x, 1.452 + f * 2.712, 1.42, 1.272)
          }
        }
      },
      points
    )
  }
  wing(front, 4, 10.884, 2)
  wing(rear, 3, 8.181, 0)
  k.at(177.6, 0, -3280.4, flatsYaw, () => {
    k.at(4.758, 0, -4.846, 0, () =>
      pitched(k, {
        w: 4.776,
        d: 4.857,
        eaves: 10.884,
        ridge: 13.748,
        finish: tiles,
        wall: buff.tint,
        over: 0.076,
      })
    )
    k.at(3.999, 0, -14.686, Math.PI / 2, () =>
      pitched(k, {
        w: 6.224,
        d: 4.011,
        eaves: 8.181,
        ridge: 11.579,
        finish: tiles,
        wall: buff.tint,
        over: 0.082,
      })
    )
  })
}

export default {
  homes: { w869928380: cornerHouse, w205900168: drive, w206161558: flats },
  *paint(k) {
    // TL4060 resolves a short pitched canopy between nos. 7 and 9.
    // w206134446 already runs through the gap in the two house plans.
    onGround(k, [192.633, -3375.41], Math.atan2(-5.9, 4.5), () => {
      k.box(0, 2.312, 0, 3.197, 0.328, 6.612, '#b4ac9b')
      for (const side of [-1, 1]) k.box(0, 2.605, side * 3.263, 3.196, 0.324, 0.162, buff.tint)
      pitched(k, {
        w: 1.597,
        d: 3.302,
        eaves: 2.747,
        ridge: 4.037,
        finish: tiles,
        wall: buff.tint,
        trim: '#d9d4c9',
        over: 0.078,
        verge: 0.03,
      })
    })
    yield
    yield* paintYard(k, garden)
    onGround(k, nameBoard, turnYaw, () => {
      for (const s of [-1, 1]) k.box(0.524 * s, 0.404, 0, 0.061, 0.934, 0.056, iron)
      k.box(0, 0.791, 0.036, 1.326, 0.204, 0.043, stone)
      k.sign(0, 0.791, 0.06, 1.315, 0.191, 'CENTRAL AVENUE', '#efece4', '#252525', 0, {
        weight: 600,
        border: true,
      })
    })
  },
} satisfies Place
