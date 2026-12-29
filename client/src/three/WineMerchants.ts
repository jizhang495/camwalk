import type { Kit } from './kit'
import { coat, flat } from './regional/homeFinish'
import { bar, paintWall, type Hole } from './regional/homeFronts'
import { bevel, ellipse, panel, quad, slates, strip } from './regional/millPanels'
import { windowGlass } from './wallPanel'
import { wineRoom } from './WineRoom'

// Whn64, 30 September 2023, parade-photo/2.jpg and the join in 3.jpg.
// No. 2 King's Parade, w134519864. Distances south from the Copper Kettle.
const white = '#faf8f3',
  ivory = '#ede7dc',
  shadow = '#bfb8a9',
  black = '#181e23',
  iron = 'enamel:#292b32',
  nickel = 'metal:#c1bec0'
const eave = 9.6,
  face = 0.14

// The two inner leaves meet between windows. The slits are only three
// pixels apart from across the road. Use the filtered slots in grate and
// cancel their 7:19 slope in the UVs, as on the Mill Road blinds.
function shutter(k: Kit, x: number, low: number, h: number, w: number) {
  const sage = '#d9e4b7',
    y = low + h / 2
  for (const s of [-1, 1]) {
    k.box(x + s * (w / 2 - 0.026), y, 0.179, 0.052, h, 0.06, sage)
    k.box(x, y + s * (h / 2 - 0.039), 0.179, w - 0.104, 0.078, 0.06, sage)
  }
  const rows = low > 6 ? 45 : 56,
    b = low + 0.078,
    t = low + h - 0.078,
    l = x - w / 2 + 0.051,
    r = x + w / 2 - 0.051
  quad(k, [l, b, 0.19], [r, b, 0.19], [r, t, 0.19], [l, t, 0.19], 'grate:#f0ffc6', ([u, v]) => [
    u - l,
    (rows * ((v - b) / (t - b)) - 7 * (u - l)) / 19,
  ])
  k.box(x, low - 0.015, 0.173, 0.015, 0.064, 0.044, iron)
}

// The operator’s interior view has the blinds raised above the tables.
// Keep the green fabric and the notices visible in Whn64’s early view.
function display(k: Kit, { x, w, low, top }: Hole, right: boolean) {
  const y = (low + top) / 2,
    h = top - low,
    edge = top - (right ? 0.42 : 0.52)
  const blind = right ? '#97b4ac' : '#a1b9b1'
  const folds = [
    [-0.5, 0.49],
    [-0.38, 0.82],
    [-0.09, 1.18],
    [0.21, 1.04],
    [0.4, 0.76],
    [0.5, 0.54],
  ]
  for (const [a, b, start, end] of [
    [edge, top - 0.09, 1.25, 0.89],
    [top - 0.09, top, 0.89, 0.31],
  ]) {
    for (let i = 1; i < folds.length; i++) {
      const [u, p] = folds[i - 1],
        [v, q] = folds[i],
        l = x + u * w,
        r = x + v * w
      k.tri([l, a, 0.026], [r, a, 0.026], [r, b, 0.026], blind, undefined, [start * p, start * q, end * q])
      k.tri([l, a, 0.026], [r, b, 0.026], [l, b, 0.026], blind, undefined, [start * p, end * q, end * p])
    }
  }
  k.box(x, edge, 0.028, w, 0.021, 0.038, '#68746e')
  panel(k, x, edge + 0.035, 0.044, w, 0.018, '#ced5cc')
  // Dark inside lining, with a broad board under the bottom sash.
  for (const side of [-1, 1]) {
    k.box(x + side * (w / 2 - 0.021), y, -0.083, 0.042, h, 0.314, black)
    k.box(x, y + side * (h / 2 - 0.02), -0.083, w, 0.04, 0.314, black)
  }
  k.box(x, low - 0.016, -0.154, w + 0.083, 0.058, 0.31, black)
  const offset = right ? -0.368 : 0.356
  for (const [a, v, colour] of [
    [offset, right ? 0.86 : 1.4, '#f1efe7'],
    [-0.35, right ? 1.607 : 1.4, right ? '#e9e7e2' : '#188a9a'],
  ] as const) {
    panel(k, x + a, low + v, 0.072, 0.176, 0.236, colour)
    const ink = colour === '#188a9a' ? white : '#66828a'
    panel(k, x + a, low + v + 0.077, 0.075, 0.114, 0.025, ink)
    for (let i = 0; i < 4; i++) panel(k, x + a, low + v + 0.021 - i * 0.032, 0.075, 0.132, 0.009, ink)
  }
  const seal = low + (right ? 0.344 : 0.89)
  ellipse(k, x + 0.34, seal, 0.078, 0.066, 0.066, '#192e45')
  panel(k, x + 0.34, seal, 0.082, 0.083, 0.018, '#b9d9da')
  panel(k, x, y, 0.089, w, h, 'plateGlass:#9aaeb4')
}

// Small changes of glazing angle keep the probe's bright cloud from
// covering a whole sash. All four edges stay behind the painted bars.
function topLights(k: Kit, x: number, y: number, w: number, h: number, bay: number) {
  const width = (w - 0.1) / 3,
    height = (h - 0.075) / 4,
    tilt = [0.008, 0.006, -0.004][bay]
  const shades = ['glass:#698092', 'glass:#768898', 'glass:#536982', 'glass:#788795']
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      const l = x + (i - 1.5) * width,
        r = l + width,
        b = y + (j - 2) * height,
        t = b + height
      const dx = (((i + j) % 3) - 1) * 0.005,
        dy = tilt + (((i + 2 * j) % 3) - 1) * 0.004
      quad(
        k,
        [l, b, 0.034 - dx - dy],
        [r, b, 0.034 + dx - dy],
        [r, t, 0.034 + dx + dy],
        [l, t, 0.034 - dx + dy],
        shades[(bay + i + 3 * j) % 4]
      )
    }
  }
}

function sash(k: Kit, hole: Hole, bay: number) {
  const { x, w, low, top } = hole
  const y = (low + top) / 2,
    h = top - low,
    ground = low < 2
  if (ground) display(k, hole, bay === 2)
  else {
    const drop = low < 6 ? [0.736, 0.507, 0.917][bay] * h : 0
    const tint = ['glass:#77899e', 'glass:#687d99', 'glass:#788698'][bay]
    if (drop) {
      windowGlass(k, x, y - drop / 2, 0.042, w, h - drop, 0, true, tint)
      windowGlass(k, x, top - drop / 2, 0.044, w, drop, 0, false, 'glass:#edece7')
      panel(k, x, top - drop, 0.055, w, 0.019, '#d1d0cb')
    } else topLights(k, x, y, w, h, bay)
    for (const s of [-1, 1]) {
      const width = bay + s < 0 || bay + s > 2 ? 0.551 : 0.461
      shutter(k, x + s * (w / 2 + width / 2 + 0.012), low, h, width)
    }
  }
  const depth = ground ? 0.11 : 0.069
  for (const s of [-1, 1]) {
    bar(k, x + s * (w / 2 - 0.025), y, depth, 0.05, h, 0.055, white)
    bar(k, x, y + s * (h / 2 - 0.025), depth, w - 0.1, 0.05, 0.055, white)
    const z = depth + (s > 0 ? 0.009 : -0.003)
    for (const t of [-1, 1]) bar(k, x + (t * (w - 0.1)) / 6, y + (s * h) / 4, z, 0.021, h / 2, 0.027, white)
    bar(k, x, y + (s * (h - 0.075)) / 4, z + 0.003, w - 0.1, 0.021, 0.029, white)
  }
  bar(k, x, y, depth + 0.012, w - 0.098, 0.047, 0.048, white)
  if (low > 6) panel(k, x, y - 0.033, depth + 0.018, w - 0.1, 0.021, '#454442')
  k.box(x, low - 0.041, 0.113, w + 0.133, 0.087, 0.214, white)
  k.box(x, low - 0.094, 0.094, w + 0.097, 0.023, 0.173, shadow)
}

function fanlight(k: Kit, x: number, y: number) {
  const radius = 0.603
  const point = (a: number, r: number): [number, number] => [x + r * Math.cos(a), y + r * Math.sin(a)]
  for (let i = 0; i < 20; i++) {
    const a = (Math.PI * i) / 20,
      b = (Math.PI * (i + 1)) / 20
    const p = point(a, radius),
      q = point(b, radius)
    // Close the rectangular opening down to the round glazing, leaving
    // only the ironwork and lantern across the view through the arch.
    k.tri([x, y, 0.157], [...p, 0.157], [...q, 0.157], 'plateGlass:#b39a73')
    quad(k, [...p, 0.14], [...q, 0.14], [q[0], 3.114, 0.14], [p[0], 3.114, 0.14], ivory)
    strip(k, ...p, ...q, 0.179, 0.038, black)
    strip(k, ...point(a, 0.412), ...point(b, 0.412), 0.182, 0.017, iron)
    quad(k, [...p, 0.194], [...point(a, 0.662), 0.216], [...point(b, 0.662), 0.216], [...q, 0.194], ivory)
  }
  for (const s of [-1, 1]) k.box(x + s * 0.614, 2.806, 0.069, 0.022, 0.616, 0.14, ivory)
  // Open iron rings below the arch, with a tapered numbered lantern.
  for (let i = 0; i < 9; i++) {
    const angle = (Math.PI * (i + 0.5)) / 9
    const [u, v] = point(angle, 0.5)
    for (let j = 0; j < 9; j++) {
      const a = (2 * Math.PI * j) / 9,
        b = (2 * Math.PI * (j + 1)) / 9
      strip(
        k,
        u + 0.084 * Math.cos(a),
        v + 0.084 * Math.sin(a),
        u + 0.084 * Math.cos(b),
        v + 0.084 * Math.sin(b),
        0.185,
        0.017,
        iron
      )
    }
    if (i % 2) strip(k, ...point(angle, 0.412), ...point(angle, 0.14), 0.183, 0.013, iron)
  }
  k.cyl(x, y + 0.18, 0.233, 0.182, 0.103, 0.321, '#856133', 6)
  k.cyl(x, y + 0.375, 0.233, 0.077, 0.197, 0.075, iron, 6)
  for (const s of [-1, 1]) k.rod(x + 0.056 * s, y + 0.02, 0.325, x + 0.09 * s, y + 0.34, 0.393, 0.012, iron, 6)
  k.sign(x, y + 0.164, 0.391, 0.108, 0.148, '2', 'transparent', '#e5bc69', 0, { border: false, height: 1 })
}

function entrance(k: Kit, x: number) {
  k.box(x, 0.077, 0.176, 1.47, 0.144, 0.349, 'honedStone:#aea393')
  k.box(x, 0.142, 0.176, 1.46, 0.028, 0.368, 'honedStone:#d5c9b4')
  k.box(x, 1.295, 0.037, 1.247, 2.31, 0.053, '#253035')
  for (const s of [-1, 1]) {
    const leaf = x + s * 0.308
    for (const y of [0.685, 1.895]) k.box(leaf, y, 0.002, 0.43, 0.75, 0.025, 'enamel:#394346')
    k.ball(leaf, 1.292, -0.026, 0.047, 0.047, 0.054, nickel)
  }
  k.box(x, 2.464, 0.124, 1.446, 0.07, 0.17, white)
  fanlight(k, x, 2.499)
  for (const s of [-1, 1]) {
    const u = x + s * 0.308
    k.box(u, 1.294, 0.061, 0.608, 2.273, 0.039, 'enamel:#434d53')
    for (const [y, h] of [
      [0.685, 0.777],
      [1.292, 0.215],
      [1.895, 0.775],
    ]) {
      panel(k, u, y, 0.083, 0.457, h + 0.025, '#101414')
      bevel(k, u, y, 0.086, 0.436, h, 0.046, -0.045, 'enamel:#616970')
      panel(k, u, y, 0.131, 0.344, h - 0.092, 'enamel:#364249')
    }
    ellipse(k, u, 1.292, 0.136, 0.062, 0.062, '#23242a')
    k.ball(u, 1.292, 0.166, 0.047, 0.047, 0.054, nickel)
    k.ball(x + s * 0.044, 1.19, 0.09, 0.018, 0.018, 0.015, nickel)
    const post = x + s * 0.805
    k.box(post, 1.396, 0.173, 0.332, 2.728, 0.13, ivory)
    k.box(post - s * 0.129, 1.397, 0.207, 0.05, 2.736, 0.123, white)
    k.box(post, 0.189, 0.194, 0.359, 0.352, 0.158, white)
    k.box(post, 2.706, 0.213, 0.375, 0.197, 0.171, white)
    for (const h of [1.415, 2.385, 2.49, 2.749])
      k.box(post, h, 0.251, h < 2.4 ? 0.165 : 0.369, 0.048, 0.129, ivory)
    k.box(post, 1.974, 0.248, 0.102, 0.841, 0.084, white)
    for (const a of [-1, 0, 1]) strip(k, post, 2.224, post + a * 0.065, 2.357, 0.308, 0.027, white)
    ellipse(k, post, 1.537, 0.301, 0.069, 0.084, white)
    // Leave the fanlight clear between the two short cornice returns.
    k.box(x + s * 0.887, 2.81, 0.238, 0.473, 0.064, 0.291, white)
    k.box(x + s * 0.546, 3.106, 0.251, 1.256, 0.112, 0.305, white, 0, 0, -s * 0.497)
    k.box(x + s * 0.546, 3.192, 0.258, 1.293, 0.049, 0.363, iron, 0, 0, -s * 0.497)
    for (let i = 0; i < 17; i++) {
      const dx = 0.041 + i * 0.063
      k.box(x + s * dx, 3.305 - dx * 0.543, 0.372, 0.039, 0.053, 0.046, ivory)
    }
  }
  k.box(x - 0.309, 1.105, 0.122, 0.257, 0.081, 0.048, nickel)
  panel(k, x - 0.309, 1.111, 0.148, 0.214, 0.037, '#505458')
}

// Pale lime joints, a projecting cap and the light mortar bed at the
// base of the pots. Keep the original position and silhouette above No. 2.
function stack(k: Kit, x: number) {
  const z = -2.72,
    stock = 'mixedStock:#dbcbb7:#d0c3af:0.98',
    head = 'mixedStock:#aea096:#cabc9f:0.97'
  k.box(x, eave + 1.195, z, 1.02, 2.91, 0.92, stock)
  k.box(x, eave + 2.598, z, 1.072, 0.088, 0.978, head)
  k.box(x, eave + 2.692, z, 1.133, 0.113, 1.023, head)
  k.box(x, eave + 2.782, z, 1.072, 0.079, 0.973, 'honedStone:#dfd2ba')
  k.cyl(x - 0.246, eave + 3.024, z, 0.126, 0.185, 0.53, '#c67b5d', 10)
  k.cyl(x - 0.246, eave + 3.227, z, 0.158, 0.167, 0.086, '#c57659', 10)
  k.cyl(x + 0.228, eave + 2.984, z, 0.115, 0.153, 0.37, '#746452', 10)
  for (const rise of [3.05, 3.149, 3.247])
    k.cyl(x + 0.228, eave + rise, z, 0.144, 0.152, 0.047, 'honedStone:#d6c8ad', 10)
}

function roofEdge(k: Kit, w: number) {
  // The first roof returns sit roughly four metres behind the mapped
  // party line. Close the short visible pitch into the flat front strip,
  // preserving the existing eaves, surveyed main ridge and chimney line.
  const tiles = 'agedClay:#594939',
    high = 11.26,
    peak = -1.8
  slates(k, [0, eave, 0.205], [w, eave, 0.205], [w, high, peak], tiles, [0, high, peak])
  slates(k, [w, eave - 0.09, -3.7], [0, eave - 0.09, -3.7], [0, high, peak], tiles, [w, high, peak])
  k.tri([0, eave, 0.205], [0, high, peak], [0, eave - 0.09, -3.7], ivory)
  k.tri([w, eave - 0.09, -3.7], [w, high, peak], [w, eave, 0.205], ivory)
  for (const u of [0.008, w - 0.008]) k.box(u, eave / 2, 0.068, 0.012, eave, 0.139, ivory)
  k.box(w / 2, high, peak, w, 0.056, 0.13, '#716245')
  stack(k, w * 0.85)
  k.box(w / 2, eave - 0.195, 0.153, w, 0.152, 0.154, ivory)
  k.box(w / 2, eave - 0.077, 0.189, w, 0.076, 0.225, white)
  for (let i = 0; i < 26; i++) k.box((w * (i + 0.5)) / 26, eave - 0.15, 0.234, 0.137, 0.083, 0.108, white)
  k.box(w / 2, eave, 0.254, w, 0.11, 0.146, 'metal:#757479')
  k.box(w / 2, eave + 0.041, 0.292, w, 0.031, 0.089, 'metal:#a19e98')
  const pipe = w - 0.093
  k.cyl(pipe, 4.413, 0.214, 0.05, 0.05, 8.836, iron, 10)
  for (const y of [0.37, 2.716, 4.177, 5.775, 7.472, 8.817])
    k.cyl(pipe, y, 0.214, 0.071, 0.071, 0.052, iron, 10)
  k.rod(pipe, 8.814, 0.214, pipe - 0.076, 9.005, 0.214, 0.054, iron)
  k.box(w - 0.169, 9.081, 0.206, 0.258, 0.234, 0.178, iron)
  k.box(w - 0.169, 9.201, 0.214, 0.294, 0.041, 0.206, '#444649')
}

export function wineMerchants(k: Kit, w: number) {
  const door = w * 0.2
  const holes: Hole[] = [{ kind: 'door', x: door, w: 1.247, low: 0.138, top: 3.114, deep: 0.12, lights: 0 }]
  for (const [bay, u] of [0.195, 0.49, 0.785].entries()) {
    for (const [low, top, span] of [
      [0.775, 3.018, 1.105],
      [3.882, 6.096, 1.112],
      [7.134, 8.867, 1.106],
    ]) {
      if (bay === 0 && low < 2) continue
      const x = low < 2 ? w * (bay === 1 ? 0.477 : 0.765) : w * u
      const hole: Hole = { kind: 'window', x, w: span, low, top, deep: 0.132, lights: 3 }
      holes.push(hole)
      sash(k, hole, bay)
    }
  }
  const paint = coat('painted:#f7f1e7')
  k.at(0, 0, face, 0, () =>
    paintWall(k, {
      w,
      base: 0.019,
      tops: [
        [0, eave],
        [w, eave],
      ],
      holes,
      paint: () => paint,
      reveal: flat('#ede6d9'),
      sills: 'plain',
    })
  )
  wineRoom(
    k,
    holes.filter(({ low }) => low < 2)
  )
  roofEdge(k, w)
  entrance(k, door)
  k.sign(0.645 * w, 3.416, 0.16, 0.595 * w, 0.248, 'CAMBRIDGE WINE MERCHANTS', 'transparent', '#474447', 0, {
    border: false,
    font: 'Times New Roman,serif',
    height: 0.996,
    weight: 400,
    tracking: 0.127,
    pixelsPerMetre: 395,
  })
  // The small directory sits on the No. 2 side of the shared jamb.
  ellipse(k, 0.23, 1.923, 0.151, 0.116, 0.116, black)
  k.box(0.23, 1.559, 0.16, 0.301, 0.413, 0.043, iron)
  for (let i = 0; i < 5; i++) panel(k, 0.23, 1.413 + i * 0.069, 0.184, 0.249, 0.042, ivory)
  k.box(0.501, 3.464, 0.193, 0.199, 0.264, 0.118, ivory)
  panel(k, 0.501, 3.367, 0.255, 0.179, 0.026, iron)
  k.box(w - 0.252, 4.497, 0.171, 0.112, 0.236, 0.07, iron)
  k.box(w - 0.568, 2.976, 0.238, 0.197, 0.071, 0.089, ivory, 0, 0.28, 0.209)
  k.box(w - 0.663, 2.956, 0.266, 0.027, 0.072, 0.091, iron, 0, 0.28, 0.209)
  k.box(w / 2, 3.753, 0.155, w, 0.018, 0.024, '#b2a999')
}
