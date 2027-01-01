import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { glazed, houseDoor, pitched, sheet, stack } from '../placeParts'
import { archBand, pierced } from '../groveParts'
import { climber } from '../wychfieldParts'
import { downpipe } from '../quaysideParts'
import { paintYard } from '../yardParts'
import { north, northYaw, pair, pairYaw, south, southYaw, wing, yard } from './plans/fenHorningsea'

// Nos. 7A–13 Horningsea Road. The older pair with the red roof stands
// between two modern houses. Both neighbours echo the high gables but
// only the northern house has a stack.
// https://www.greatercambridgeplanning.org/media/iuth4qze/fen-ditton-conservation-area-appraisal-2006.pdf#page=23
const buff = 'mixedStock:#e2cc9d:#ccb087:0.238'
const gault = 'stock:#c9bd9b'
const slate = 'slate:#686865'
const tile = 'agedClay:#b86449'
const ecru = '#efe8d7'
const fall = 'metal:#484039'
const quarter = Math.PI / 2

function headers(k: Kit, x: number, y: number, z: number, w: number) {
  const n = Math.round(w / 0.105),
    step = w / n
  k.box(x, y + 0.092, z + 0.013, w, 0.183, 0.044, '#dacdb2')
  for (let i = 0; i < n; i++)
    k.box(
      x - w / 2 + step * (i + 0.5),
      y + 0.092,
      z + 0.033,
      step - 0.012,
      0.179,
      0.036,
      i % 4 ? 'stock:#b6aa8d' : 'stock:#aa9c80'
    )
}

// A short gabled head interrupts the eaves. At Nos. 9 and 11 it is
// almost flush with the lower wall and has five projecting bricks.
function gable(k: Kit, x: number, old: boolean) {
  const finish = old ? tile : slate,
    face = old ? gault : buff
  const eaves = old ? 4.893 : 4.693
  const peak = old ? 6.124 : 5.687
  const trim = old ? '#735849' : ecru
  const front = old ? 0.041 : 0.311
  k.box(x, (3.302 + eaves) / 2, front - 1.201, 1.934, eaves - 3.302, 2.402, face)
  k.at(x, 0, front - 1.327, quarter, () =>
    pitched(k, { w: 1.327, d: 0.967, eaves, ridge: peak, wall: face, finish, over: 0.123, verge: 0.121, trim })
  )
  k.at(0, 0, front + 0.007, 0, () => glazed(k, x, old ? 3.411 : 3.241, 1.34, 1.219, { lights: 3, frame: ecru }))
  headers(k, x, old ? 4.681 : 4.517, front, 1.437)
  if (old) {
    for (const [dx, dy] of [
      [0, 0],
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ])
      k.box(x + dx * 0.126, 5.373 + dy * 0.132, 0.071, 0.111, 0.093, 0.073, 'stock:#bfb18d')
  }
}

function roof(k: Kit, l: number, r: number, depth: number, ridge: number, high: number, gableX?: number) {
  const old = gableX !== undefined
  const face = old ? gault : buff,
    finish = old ? tile : slate
  const x = (l + r) / 2,
    w = r - l,
    low = 4.392
  const recess = old ? 1.069 : 0
  k.box(x, 1.982, -(depth + recess) / 2, w, 4.82, depth - recess, face)
  k.tri([l, low, -depth], [l, low, 0], [l, high, -ridge], face)
  k.tri([r, low, 0], [r, low, -depth], [r, high, -ridge], face)
  const slope = (a: number, b: number, z: number) => {
    const rear = z < -ridge
    const run = rear ? depth - ridge : ridge
    const eave = high - ((high - low) * Math.abs(z + ridge)) / run
    const end = rear ? -1 : 1
    const [start, endX] = rear ? [b, a] : [a, b]
    sheet(
      k,
      [
        [start, eave, z],
        [endX, eave, z],
        [endX, high, -ridge],
        [start, high, -ridge],
      ],
      finish
    )
    if (z > 0 || rear) {
      k.box((a + b) / 2, eave - 0.04, z, b - a, 0.114, 0.109, '#8f846c')
      k.box((a + b) / 2, eave - 0.039, z + 0.071 * end, b - a, 0.084, 0.104, fall)
    }
  }
  slope(l, r, -depth - 0.141)
  if (gableX === undefined) slope(l, r, 0.173)
  else {
    slope(l, gableX - 0.967, 0.173)
    slope(gableX - 0.967, gableX + 0.967, -0.186)
    slope(gableX + 0.967, r, 0.173)
  }
  k.rod(l, high, -ridge, r, high, -ridge, 0.092, old ? '#9e583a' : '#767469', 6)
}

function garage(k: Kit) {
  const wood = '#664634'
  k.box(0, 1.002, 0, 2.402, 2.813, 4.338, buff)
  pitched(k, {
    w: 1.201,
    d: 2.169,
    eaves: 2.408,
    ridge: 4.185,
    wall: buff,
    finish: slate,
    over: 0.115,
    verge: 0.078,
  })
  k.box(0, 1.026, 2.187, 2.068, 2.137, 0.063, '#46352a')
  for (let j = 0; j < 12; j++) k.box((j - 5.5) * 0.166, 1.029, 2.218, 0.154, 2.112, 0.053, wood)
  k.box(0, 2.177, 2.207, 2.219, 0.187, 0.146, 'stone:#d6c096')
  for (const s of [-1, 1]) k.box(s * 0.068, 1.133, 2.261, 0.026, 0.186, 0.033, fall)
  downpipe(k, -1.065, 2.264, 2.235, fall)
}

// The cover photograph shows a quarry-tiled recess under a round
// head at each end. Keep both homes closed at the mapped face.
// https://media.onthemarket.com/properties/4360650/510125251/document-0.pdf#page=1
function porch(k: Kit, l: number, r: number, x: number, southEnd: boolean) {
  const inner = 'stock:#897960'
  const hole = { x, w: 1.082, y: 0.157, h: 1.573, rise: 0.541, deep: 1.069, lining: inner }
  pierced(k, [l, r], [-0.428, 4.392], gault, [hole])
  archBand(k, hole, 0.196, 'stock:#bfaf87')
  for (let i = 1; i < 15; i++) {
    const angle = (i * Math.PI) / 15
    k.box(
      x + 0.64 * Math.cos(angle),
      1.73 + 0.64 * Math.sin(angle),
      0.019,
      0.196,
      0.011,
      0.012,
      '#ddd2b8',
      0,
      0,
      angle
    )
  }
  for (const u of [l, r]) k.box(u + (u === l ? 0.039 : -0.039), 1.982, -0.538, 0.078, 4.82, 1.06, gault)
  k.box(x, 0.09, -0.498, 1.097, 0.146, 1.182, '#634033')
  k.box(x, 0.012, 0.132, 1.186, 0.115, 0.166, 'stone:#aaa59a')
  k.at(x, 0, -1.065, 0, () => {
    k.box(0, 1.341, -0.031, 1.146, 2.571, 0.055, inner)
    glazed(k, southEnd ? -0.213 : 0.106, 1.245, 0.406, 0.676, { lights: 1, frame: '#a49a88' })
  })
  k.at(x + (southEnd ? 0.532 : -0.532), 0, -0.534, southEnd ? -quarter : quarter, () => {
    houseDoor(k, 0, 0.162, southEnd ? '#473a39' : '#3e514a', '#afa698')
  })
}

function older(k: Kit, left: number, right: number) {
  const southEnd = left === 0
  const x = (left + right) / 2
  const centre = southEnd ? 3.186 : 7.091
  roof(k, left, right, 9.279, 4.779, 7.936, centre)
  porch(k, left, right, southEnd ? 1.036 : 9.363, southEnd)
  gable(k, centre, true)
  const width = southEnd ? 1.591 : 1.776
  glazed(k, centre, southEnd ? 0.857 : 0.958, width, southEnd ? 1.216 : 1.146, {
    lights: southEnd ? 3 : 4,
    frame: ecru,
  })
  headers(k, centre, 2.147, 0, width + 0.088)
  k.box(x, 2.532, 0.008, right - left, 0.083, 0.061, 'stock:#b9aa88')
  downpipe(k, southEnd ? 2.123 : 8.263, 0.111, 4.193, 'metal:#3b5240')
  if (southEnd) {
    k.box(5.133, 8.127, -4.781, 0.914, 2.471, 1.223, 'stock:#a99474')
    k.box(5.133, 9.296, -4.781, 1.058, 0.163, 1.322, 'stock:#a79472')
    k.cyl(4.994, 9.418, -4.693, 0.111, 0.145, 0.158, fall, 8)
    // Rose trellis beside the arch, followed by the ivy between
    // the two gables and a lower patch around the sill.
    for (const u of [0.086, 0.218, 0.35]) k.box(u, 2.136, 0.026, 0.026, 3.971, 0.039, '#8e7658')
    for (let i = 1; i < 12; i++)
      k.box(i < 7 ? 0.228 : 0.355, 0.177 + i * 0.314, 0.053, i < 7 ? 0.434 : 0.657, 0.023, 0.022, '#8e7658')
    climber(k, [1.728, 2.453], [0.071, 4.35], { rooted: true, seed: 9, leaves: 12, size: 0.427 })
    climber(k, [0.809, 2.273], [3.311, 4.128], { seed: 27, leaves: 9 })
    climber(k, [2.313, 4.174], [0.267, 1.103], { seed: 17, leaves: 7 })
    climber(k, [2.147, 4.161], [2.013, 3.416], { seed: 34, leaves: 14, thick: 0.172 })
    climber(k, [4.007, 5.173], [0.041, 4.491], { rooted: true, seed: 85, leaves: 11 })
  } else {
    // This side of the ivy had been cut back in the closer view
    // of No. 11. The next house also shows its tall narrow side window.
    // https://lid.zoocdn.com/u/2400/1800/304c573845855c115abdc80ebb7285edba6c8862.jpg
    const faded = ['#b6a47e', '#92715e', '#a89171', '#b4a274']
    climber(k, [5.32, 6.282], [1.881, 4.728], { seed: 11, leaves: 18, thick: 0.14, tints: faded })
    climber(k, [6.193, 6.776], [4.298, 5.693], { seed: 64, leaves: 18, tints: faded })
    for (const u of [8.513, 8.751]) k.box(u, 0.861, 0.057, 0.027, 1.706, 0.036, '#946942')
    for (let j = 1; j < 9; j++) k.box(8.631, j * 0.196, 0.082, 0.287, 0.023, 0.023, '#9e825f')
    k.cyl(9.688, 0.286, -0.728, 0.113, 0.079, 0.242, '#735744', 7)
  }
  // The rear ranges have a much lower, nearly level roof.
  const a = southEnd ? 1.821 : left,
    b = right
  k.box((a + b) / 2, 1.336, -12.215, b - a, 3.448, 5.872, gault)
  k.box((a + b) / 2, 3.091, -12.215, b - a, 0.158, 5.952, '#69645a')
  k.at((a + b) / 2, 0, -15.151, Math.PI, () => glazed(k, 0, 0.917, 1.921, 1.291, { lights: 3, frame: ecru }))
  k.at(x, 0, -9.279, Math.PI, () => glazed(k, 0, 3.212, 1.437, 1.105, { lights: 2, frame: ecru }))
}

function newer(k: Kit, atSouth: boolean) {
  const width = atSouth ? 10.824 : 9.488
  const d = atSouth ? 8.367 : 6.797
  const ridge = atSouth ? 5.154 : 4.107
  roof(k, 0, width, d, ridge, atSouth ? 8.084 : 7.916)
  const panes = atSouth ? [3.065, 7.522] : [1.928, 6.196]
  for (const u of panes) {
    gable(k, u, false)
    glazed(k, u, 0.957, 1.403, 1.198, { lights: 3, frame: ecru, transom: 0.791 })
  }
  houseDoor(k, atSouth ? 9.432 : 4.287, 0.121, atSouth ? '#544637' : '#3e4b45', ecru)
  for (const u of [0.172, width - 0.144]) downpipe(k, u, 0.119, 4.197, fall)
  if (atSouth)
    k.at(width, 0, -2.813, quarter, () => glazed(k, 0, 3.278, 0.716, 1.253, { lights: 1, frame: ecru }))
  else {
    stack(k, 2.114, -ridge, 7.171, 8.61, 'stock:#b6976f', 1)
    k.at(0, 0, -3.403, -quarter, () => glazed(k, 0, 3.373, 0.566, 0.947, { lights: 1, frame: ecru }))
  }
  const left = atSouth ? 6.798 : 3.896,
    x = (left + width) / 2
  const end = atSouth ? 12.854 : 14.166
  const z = -(end + d) / 2
  k.box(x, 1.169, z, width - left, 3.126, end - d, buff)
  k.at(x, 0, z, quarter, () =>
    pitched(k, {
      w: (end - d) / 2,
      d: (width - left) / 2,
      eaves: 2.732,
      ridge: 4.483,
      wall: buff,
      finish: slate,
      over: 0.117,
      verge: 0.112,
    })
  )
  k.at(x, 0, -end, Math.PI, () => glazed(k, 0, 0.81, 1.912, 1.364, { lights: 3, frame: ecru }))
  k.at(left / 2, 0, -d, Math.PI, () => glazed(k, 0, 0.916, 1.616, 1.353, { lights: 2, frame: ecru }))
}

export default {
  *paint(k) {
    yield* paintYard(k, yard)
    rigid(k, 8.671, () => k.at(wing[0], 0, wing[1], southYaw, () => garage(k)))
  },
  homes: {
    w211733153: (k) => rigid(k, 8.671, () => k.at(south[0], 0, south[1], southYaw, () => newer(k, true))),
    w211733118: (k) => rigid(k, 8.796, () => k.at(pair[0], 0, pair[1], pairYaw, () => older(k, 0, 5.14))),
    w211733122: (k) => rigid(k, 8.796, () => k.at(pair[0], 0, pair[1], pairYaw, () => older(k, 5.14, 10.403))),
    w211733108: (k) => rigid(k, 8.793, () => k.at(north[0], 0, north[1], northYaw, () => newer(k, false))),
  },
} satisfies Place
