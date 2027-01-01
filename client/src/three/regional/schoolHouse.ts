import type { Kit } from '../kit'
import { panel, windowGlass } from '../wallPanel'
import { glazed, houseDoor, pitched, sheet, type P3 } from './placeParts'
import { masonry, roof, stone, voussoirs } from './ansteyOutbuildings'
import { house } from './places/plans/churchLane'

const stock = 'stock:#d6c7a5:#a99579:0.537'
const tile = 'agedClay:#9a795b'
const cream = '#f2f1e7'
const rail = 'metal:#37373a'

// Four cusped upper lights sit above the braced spandrel. The lower
// casements are square-headed. Both project from the brick gable.
function bayLights(k: Kit, y: number, top: number, upper: boolean) {
  const w = 2.382,
    gap = w / 4,
    h = top - y,
    mid = (y + top) / 2
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * gap
    windowGlass(k, x, mid, 0.024, gap, h, 23 + i, !upper, upper ? 'glass:#697576' : 'glass:#4d5554')
    if (!upper && i > 0) panel(k, x, top - 0.327, 0.044, gap - 0.039, 0.614, 'matte:#c4bfa7')
    panel(k, x, mid, 0.053, 0.022, h, cream)
    for (let j = 1; j < 4; j++) panel(k, x, y + (h * j) / 4, 0.055, gap, 0.025, cream)
    if (upper) {
      for (const side of [-1, 1]) {
        const edge = [
          [0, 0.027],
          [0.174, 0.169],
          [0.184, 0.278],
          [0.247, 0.311],
          [0.263, 0.384],
        ]
        for (let j = 1; j < edge.length; j++) {
          const [a, b] = edge[j - 1],
            [u, v] = edge[j]
          const p: P3 = [x + side * a, top - b, 0.076],
            q: P3 = [x + side * u, top - v, 0.076]
          k.rod(...p, ...q, 0.022, cream, 4)
          const border: P3[] = [p, q, [x + side * u, top, 0.076], [x + side * a, top, 0.076]]
          sheet(k, side > 0 ? border : border.reverse(), cream)
        }
      }
    }
  }
  for (let i = -2; i <= 2; i++) k.box(i * gap, mid, 0.059, 0.067, h, 0.102, cream)
  for (const level of [y, top]) k.box(0, level, 0.074, w + 0.102, 0.098, 0.14, cream)
}

function southBay(k: Kit) {
  const { bay, main } = house
  const [l, r, , z] = bay,
    x = (l + r) / 2
  masonry(k, bay, 6.018, stock)
  k.at(x, 0, z, 0, () => {
    for (const side of [-1, 1]) {
      k.box(side * 1.257, 3.241, 0.059, 0.084, 4.876, 0.141, cream)
      const centre = side * 0.591
      panel(k, centre, 3.071, 0.047, 1.182, 1.142, 'matte:#61574a')
      for (const s of [-1, 1]) k.box(centre, 3.064, 0.093, 1.553, 0.123, 0.106, cream, 0, 0, s * 0.745)
      k.box(centre, 3.057, 0.092, 0.091, 1.137, 0.111, cream)
    }
    k.box(0, 3.063, 0.098, 2.44, 0.091, 0.118, cream)
    k.box(0, 3.066, 0.101, 0.143, 1.098, 0.123, cream)
    bayLights(k, 0.809, 2.466, false)
    bayLights(k, 3.636, 5.531, true)
    k.box(0, 0.741, 0.127, 2.731, 0.129, 0.285, stone)
    k.box(0, 3.525, 0.098, 2.603, 0.079, 0.187, rail)
    k.box(0, 5.733, 0.112, 2.814, 0.139, 0.243, cream)
  })
  const t: P3 = [x, 8.235, main[3] - 1.297]
  const edge: P3[] = [[l - 0.175, 6.019, z + 0.211], [r + 0.175, 6.019, z + 0.211], t]
  sheet(k, edge, tile)
  for (const side of [-1, 1]) {
    const a = edge[side < 0 ? 0 : 1]
    const b: P3 = [a[0], 6.034, main[3] - 1.341]
    const outer = [a, b, t]
    sheet(k, side > 0 ? outer : outer.reverse(), tile)
    k.rod(...a, ...t, 0.074, tile, 5)
  }
  k.box(x, 5.981, z - 0.305, r - l + 0.358, 0.112, 1.061, 'weatheredOak:#574c41')
  k.box(x, 5.972, z + 0.21, r - l + 0.391, 0.114, 0.105, rail)
}

// The eastern door stands at the back of the porch. Thin black
// braces meet the timber bargeboards below their pierced cross.
function eastPorch(k: Kit) {
  const [l, r, b, f] = house.porch
  const deep = r - l,
    half = (f - b) / 2
  k.at(r, 0, (f + b) / 2, Math.PI / 2, () => {
    k.at(0, 0, -deep, 0, () => {
      k.rod(0, 1.649, 0, 0, 1.649, 0.041, 0.649, '#b8b2a0', 14)
      houseDoor(k, 0, 0.087, '#ddd9d4', '#f0eee6')
      voussoirs(k, 0, 1.654, 0.66, 0.154, 0.094, Math.PI, stock)
      k.box(0, 2.238, 0.126, 0.186, 0.162, 0.211, rail)
      panel(k, 0, 2.233, 0.237, 0.122, 0.103, stone)
    })
    k.box(0, 0, -deep / 2, 2 * half, 0.213, deep, stone)
    for (const s of [-1, 1]) {
      const y = 2.278,
        top = 3.998,
        x = s * half
      k.box(x - s * 0.131, y / 2, -deep / 2, 0.262, y, deep, stock)
      k.box(x - s * 0.131, y - 0.08, -deep / 2, 0.318, 0.159, deep, stone)
      const end = x + s * 0.141
      const roof: P3[] = [
        [end, y, -deep - 0.108],
        [end, y, 0.19],
        [0, top, 0.19],
        [0, top, -deep - 0.108],
      ]
      sheet(k, s < 0 ? roof : roof.reverse(), tile)
      sheet(k, roof.map(([x, y, z]): P3 => [x, y - 0.049, z]).reverse(), 'weatheredOak:#57483c')
      k.box(
        end / 2,
        (y + top) / 2 - 0.077,
        0.124,
        Math.hypot(end, top - y),
        0.169,
        0.136,
        cream,
        0,
        0,
        -s * Math.atan2(top - y, Math.abs(end))
      )
      k.rod(end, y, 0.201, 0, top, 0.201, 0.045, rail, 4)
      const railEdge = [
        [0, y],
        [s * 0.146, 2.649],
        [s * 0.378, 2.822],
        [s * 0.683, 2.891],
      ]
      for (let i = 1; i < railEdge.length; i++) {
        const [u, v] = railEdge[i - 1],
          [a, h] = railEdge[i]
        k.rod(u, v, 0.023, a, h, 0.023, 0.057, '#3d3835', 5)
      }
    }
    k.box(0, 2.266, 0.085, 2.014, 0.168, 0.158, cream)
    // The lower pointed opening is framed by a pair of smaller cusps.
    for (const side of [-1, 1]) {
      const edge: P3[] = [
        [0, 3.544, 0.143],
        [side * 0.217, 3.387, 0.143],
        [side * 0.329, 3.244, 0.143],
        [side * 0.403, 2.904, 0.143],
      ]
      const top: P3 = [0, 3.941, 0.143]
      for (let j = 1; j < edge.length; j++) {
        const land: P3[] = [top, edge[j - 1], edge[j]]
        sheet(k, side > 0 ? land : land.reverse(), cream)
      }
      const wing: P3[] = [top, edge[3], [side * 0.637, 2.904, 0.143]]
      sheet(k, side > 0 ? wing : wing.reverse(), cream)
      k.rod(side * 0.395, 2.906, 0.076, side * 0.836, 2.292, 0.076, 0.041, cream, 5)
    }
    k.box(0, 2.879, 0.079, 1.319, 0.106, 0.099, rail)
    panel(k, 0, 3.731, 0.155, 0.026, 0.274, rail)
    panel(k, 0, 3.765, 0.158, 0.196, 0.029, rail)
  })
}

// The tall side shafts rise from the projecting chimney breasts. The
// broader stack in the valley has three recessed panels below the caps.
function flues(k: Kit) {
  masonry(k, house.flue, 5.071, stock)
  masonry(k, house.far, 5.135, stock)
  for (const [x, z, low, high, n] of [
    [-0.075, -1.411, 4.178, 10.317, 1],
    [1.988, -9.319, 6.624, 10.001, 3],
    [8.039, -10.314, 4.279, 9.974, 2],
  ]) {
    k.at(x, 0, z, n === 3 ? 0 : Math.PI / 2, () => {
      const w = 0.464 + n * 0.319
      k.box(0, (high + low) / 2, 0, w, high - low, 0.692, stock)
      for (const y of [high - 0.542, high - 0.292, high - 0.058]) k.box(0, y, 0, w + 0.121, 0.094, 0.796, stock)
      for (let j = 0; j < n; j++) {
        const u = (j - (n - 1) / 2) * 0.348
        k.cyl(u, high + 0.113, 0, 0.093, 0.128, 0.292, '#ad6645', 8)
        if (n === 3) panel(k, u, high - 1.145, 0.349, 0.083, 1.115, '#675946')
      }
    })
  }
}

function casements(k: Kit, x: number) {
  for (const [y, h] of [
    [0.731, 1.523],
    [3.532, 0.932],
  ]) {
    glazed(k, x, y, 1.142, h, { lights: 2, transom: 0.504, frame: cream, glass: 'glass:#50585c', sill: stone })
    for (const s of [-1, 1]) panel(k, x + s * 0.276, y + h / 2, 0.042, 0.024, h, cream)
    if (y < 1) for (const t of [0.25, 0.75]) panel(k, x, y + h * t, 0.048, 1.125, 0.027, cream)
  }
}

export function schoolHouse(k: Kit) {
  const { main, wing } = house
  masonry(k, main, 4.666, stock)
  roof(k, main, 4.666, 8.204, stock, 0.597, tile)
  const [l, r, b, f] = wing
  masonry(k, wing, 4.666, stock)
  // This later return runs into the ridge and ends in the large
  // windowless gable facing the garden on Church Lane.
  const centre = (main[0] + main[1]) / 2
  k.at((r + centre) / 2, 0, (f + b) / 2, 0, () =>
    pitched(k, {
      w: (r - centre) / 2,
      d: (f - b) / 2,
      eaves: 4.666,
      ridge: 8.144,
      finish: 'agedClay:#8e755f',
      wall: stock,
      trim: rail,
      verge: 0.116,
      over: 0.084,
    })
  )
  southBay(k)
  eastPorch(k)
  flues(k)
  k.at(l, 0, 0, Math.PI / 2, () => {
    casements(k, 6.805)
    for (const x of [1.447, 5.821]) k.box(x, 2.332, 0.092, 0.086, 4.622, 0.088, rail)
  })
  k.at(0, 0, f, 0, () => casements(k, 5.681))
  k.at(main[0], 0, 0, -Math.PI / 2, () => {
    for (const x of [-4.556, -7.726]) casements(k, x)
    k.box(-0.242, 2.341, 0.082, 0.092, 4.631, 0.086, rail)
  })
}
