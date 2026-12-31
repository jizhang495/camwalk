import type { Feature } from '../../../geo'
import type { Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { coat, panel as masonry } from '../homeFinish'
import type { Place } from '../placePainters'
import { pitched, pave, walls, sheet, type P3 } from '../placeParts'
import { paintYard } from '../yardParts'
import { court, drive, entry, entryYaw, row, trunks, valesClear, yaw } from './plans/valesPlace'

const red = coat('brick:#af6646')
const gault = coat('gault:#d4b78b')
const biscuit = 'castConcrete:#d2b88d'
const white = 'enamel:#eeeadd'
const black = 'metal:#332f29'
const tile = 'slate:#725243'

// White split casements in the sales view. Both parts are kept
// behind glass. There is no route into any of the houses.
function pane(k: Kit, x: number, y: number, w = 1.334, h = 1.428, split = true) {
  k.box(x, y, 0.041, w + 0.096, h + 0.096, 0.134, '#7f786c')
  k.box(x, y, 0.088, w, h, 0.099, white)
  if (split) {
    for (const sign of [-1, 1])
      windowGlass(k, x + sign * (w / 4 - 0.008), y, 0.141, w / 2 - 0.116, h - 0.153, Math.round(28 + x * 7))
    k.box(x, y, 0.145, w - 0.099, 0.052, 0.045, white)
  } else windowGlass(k, x, y, 0.143, w - 0.147, h - 0.144, 2)
  k.box(x, y - h / 2 - 0.078, 0.075, w + 0.205, 0.117, 0.278, biscuit)
}

function door(k: Kit, x: number) {
  k.box(x, 1.122, 0.041, 1.147, 2.237, 0.128, '#7f6954')
  k.box(x, 1.103, 0.102, 1.039, 2.176, 0.112, white)
  k.box(x, 1.078, 0.17, 0.916, 2.059, 0.043, '#dddcd2')
  k.box(x, 1.125, 0.198, 0.312, 0.062, 0.036, black)
  k.box(x + 0.378, 1.035, 0.21, 0.123, 0.049, 0.038, '#706551')
  k.box(x, 0.062, 0.281, 1.268, 0.132, 0.71, biscuit)
  k.box(x - 0.807, 1.862, 0.081, 0.135, 0.276, 0.173, black)
  k.box(x - 0.807, 1.869, 0.173, 0.104, 0.159, 0.093, '#fff1d7')
}

// The shallow laps cast thin lines at the reveal and on the returns.
function boards(k: Kit, left: number, right: number, low: number, high: number, depth: number, tint: string) {
  const x = (left + right) / 2,
    w = right - left
  k.box(x, (high + low) / 2, depth / 2 - 0.023, w, high - low, depth + 0.046, '#756e5a')
  const n = Math.round((high - low) / 0.202)
  const step = (high - low) / n
  for (let j = 0; j < n; j++)
    k.box(x, low + (j + 0.5) * step, depth / 2 - 0.018, w + 0.018, step - 0.012, depth + 0.082, tint)
  k.box(x, high + 0.059, depth / 2 - 0.088, w + 0.154, 0.117, depth + 0.418, biscuit)
}

function fourth(k: Kit, site: Feature) {
  const eaves = 5.413
  walls(k, site, eaves, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, eaves, 0, red)
    if (i === 2)
      for (const x of [-1.637, 1.597]) {
        pane(k, x, 1.466, 1.629)
        pane(k, x, 4.109, 1.425)
      }
  })
  const [x, z] = row(0, 0)
  k.at(x, 0, z, yaw, () => {
    k.at(3.368, 0, -4.985, 0, () =>
      pitched(k, {
        w: 3.38,
        d: 4.996,
        eaves,
        ridge: 9.055,
        wall: red.tint,
        finish: tile,
        over: 0.161,
        verge: 0.067,
        trim: white,
      })
    )
    k.box(0.341, 1.134, 0.04, 0.704, 2.971, 0.111, 'render:#e6dfd0')
    k.box(0.337, 2.672, 0.093, 0.725, 0.132, 0.212, biscuit)
    boards(k, 0.606, 3.573, -0.198, 6.031, 0.645, 'enamel:#869a9a')
    for (const x of [0.658, 3.541]) k.box(x, 2.949, 0.681, 0.066, 6.089, 0.071, 'enamel:#a1adab')
    k.at(0, 0, 0.668, 0, () => {
      pane(k, 2.141, 1.392, 1.302, 1.346)
      pane(k, 2.141, 4.186, 1.302, 1.295)
    })
    pane(k, 5.036, 4.332, 1.354, 1.133)
    pane(k, 5.947, 1.909, 0.672, 0.388, false)
    door(k, 4.672)
    k.box(4.894, 2.475, 0.556, 2.521, 0.055, 1.212, 'glass:#acafa4')
    for (const x of [3.741, 6.071]) {
      k.box(x, 2.436, 0.561, 0.051, 0.065, 1.177, 'metal:#787166')
      k.rod(x, 2.756, 0.071, x, 2.451, 0.975, 0.024, 'metal:#787166', 5)
    }
    k.box(4.908, 2.467, 1.149, 2.586, 0.063, 0.051, 'metal:#787166')
    k.box(6.641, 2.641, 0.093, 0.091, 5.356, 0.102, black)
  })
}

// The overhanging room, boarded cheeks and main shell share a single
// opening. No doors or additional dwellings on the mapped service way.
function fifth(k: Kit, site: Feature) {
  const ceiling = valesClear,
    eaves = 5.02
  for (const pier of [drive.left, drive.right])
    walls(k, site, ceiling, ({ w }, base) => masonry(k, -w / 2, w / 2, base, ceiling, 0, red), pier)
  walls(
    k,
    site,
    eaves,
    ({ w }, _, i) => {
      masonry(k, -w / 2, w / 2, ceiling, eaves, 0, red)
      if (i === 2) for (const x of [-3.948, -0.407, 3.416]) pane(k, x, 3.866, 1.344, 1.257)
    },
    drive.upper
  )
  sheet(k, drive.upper.map(([u, v]): P3 => [u, ceiling, v]).reverse(), '#827262')
  const [x, z] = entry(0, 0)
  k.at(x, 0, z, entryYaw, () => {
    k.at(5.816, 0, -3.343, 0, () =>
      pitched(k, {
        w: 5.838,
        d: 3.346,
        eaves,
        ridge: 6.994,
        wall: red.tint,
        finish: tile,
        over: 0.13,
        verge: 0.113,
        trim: white,
      })
    )
    boards(k, 0.034, 4.068, ceiling, 5.734, 0.329, 'enamel:#dddacc')
    boards(k, 4.055, 7.669, ceiling, 4.571, 0.298, 'enamel:#dbd7c9')
    boards(k, 7.648, 11.614, ceiling, 5.743, 0.334, 'enamel:#e4dfd1')
    k.at(0, 0, 0.357, 0, () => {
      for (const u of [3.115, 8.496, 10.764]) pane(k, u, 4.062, 1.016, 1.372)
    })
    k.box(5.844, 4.879, -0.086, 3.697, 0.126, 1.067, tile, 0.469)
    k.box(5.849, 4.652, 0.393, 3.749, 0.092, 0.095, black)
    k.box(7.668, 2.261, 0.432, 0.089, 4.811, 0.098, black)
    k.box(5.772, 3.688, 0.47, 0.064, 0.48, 0.28, black)
    k.cyl(5.772, 3.732, 0.648, 0.364, 0.314, 0.087, 'metal:#737168', 12, 1.18)
    k.rod(5.772, 3.458, 0.526, 5.772, 3.597, 0.974, 0.024, black, 5)
    k.box(5.772, 3.635, 0.964, 0.061, 0.117, 0.067, black)
    {
      const u = 3.097
      k.box(u, 1.087, 0.048, 2.429, 2.187, 0.119, '#78603d')
      k.box(u, 1.081, 0.103, 2.373, 2.122, 0.097, white)
      for (let j = -6; j <= 6; j++) k.box(u + j * 0.171, 1.071, 0.157, 0.009, 2.036, 0.009, '#bfbdb2')
      k.box(u, 0.861, 0.171, 0.16, 0.036, 0.032, black)
    }
    door(k, 5.935)
  })
}

// No. 25 turns through roughly thirty degrees at Chieftain Way.
// The ochre gable, apricot panel and the smaller blue gable behind
// it are the end of the view from Vales Place.
function returnHouse(k: Kit, site: Feature) {
  const h = 5.452
  walls(k, site, h, ({ w }, base, i) => {
    masonry(k, -w / 2, w / 2, base, h, 0, gault)
    if (i === 5) {
      k.box(0.172, 2.678, 0.137, 3.939, 5.471, 0.327, 'render:#dda384')
      k.box(0.172, 5.433, 0.145, 4.018, 0.098, 0.411, biscuit)
      k.at(0.172, 0, 0.3, 0, () => {
        for (const x of [-0.707, 0.707]) for (const y of [1.564, 4.069]) pane(k, x, y, 0.781, 1.121, false)
      })
    } else if (i === 1) {
      door(k, -1.637)
      k.box(-1.637, 2.412, 0.356, 1.81, 0.118, 0.849, white)
      pane(k, -1.637, 4.066, 0.878, 1.263, false)
      for (const y of [1.486, 4.051]) pane(k, 1.248, y, 1.502, 1.223)
    } else if (i === 0 || i === 2 || i === 4) {
      const centres = i === 4 ? [0.355] : [-1.71, 1.71]
      for (const x of centres) for (const y of [1.581, 4.124]) pane(k, x, y, 1.109, 1.153)
    }
  })
  const [a, b, c, d, e, f] = site.points.map(([x, z]): P3 => [x, h, z])
  const front: P3 = [300.5, 8.275, -3420.35]
  const back: P3 = [308.85, 8.149, -3426.65]
  const blue: P3 = [301.716, 8.578, -3425.812]
  const joint: P3 = [307.674, 8.245, -3426.454]
  const inner: P3 = [300.316, 6.251, -3424.223]
  const valley: P3 = [303.179, 7.021, -3424.905]
  sheet(k, [f, a, front], gault.tint)
  sheet(k, [b, c, back], gault.tint)
  sheet(k, [d, e, blue], '#6e8a8d')
  const slopes: P3[][] = [
    [a, b, joint],
    [a, joint, front],
    [b, back, joint],
    [c, d, blue],
    [c, blue, joint],
    [c, joint, back],
    [e, f, inner],
    [inner, f, front],
    [e, inner, blue],
    [blue, inner, valley],
    [inner, front, valley],
    [valley, front, joint],
    [blue, valley, joint],
  ]
  for (const face of slopes) sheet(k, face, 'slate:#5d5550')
  for (const [p, q] of [
    [f, front],
    [front, a],
    [d, blue],
    [blue, e],
    [b, back],
    [back, c],
  ])
    k.rod(...p, ...q, 0.077, biscuit, 6)
  for (const [p, q] of [
    [a, b],
    [c, d],
    [e, f],
  ])
    k.rod(...p, ...q, 0.071, black, 6)
}

const paving = 'pavers:#e0cfb2'
export default {
  homes: {
    w869928319: fourth,
    w869928316: fifth,
    w869928321: returnHouse,
  },
  // The block paving continues along the lane, round the turn and
  // under no. 5. Keep the footpath beyond the turn on its own surface.
  ribbon(k, way, _index, { point, half, d }) {
    const n = Math.ceil(d / 4)
    const edge = way.id === 'w869928315' ? 1.714 : half
    const level = way.id === 'w205959030' ? -0.007 : -0.011
    for (let j = 0; j < n; j++) {
      const a = point(j / n, -edge, level),
        b = point((j + 1) / n, edge, level)
      k.tri(a, point(j / n, edge, level), b, paving)
      k.tri(a, b, point((j + 1) / n, -edge, level), paving)
    }
  },
  *paint(k) {
    // The open space across from the bays has small square tree
    // pits and a line of pale boards behind the last one.
    pave(k, [row(-5.418, 5.262), row(15.289, 5.493), row(15.28, 7.849), row(-5.463, 7.693)], -0.017, paving)
    for (const u of trunks) {
      pave(
        k,
        [row(u - 0.535, 6.337), row(u + 0.535, 6.337), row(u + 0.535, 7.476), row(u - 0.535, 7.476)],
        -0.006,
        'soil:#816744'
      )
    }
    yield
    yield* paintYard(k, court)
  },
} satisfies Place
