import type { Kit } from '../kit'
import { boards, casement, face } from '../regional/chieftainJoinery'
import { glassRail } from '../regional/unwinFlats'
import { panel, sheet, type Point } from './botolphMasonry'
import { bistro } from './displayJoinery'
import { frame, roomWindow } from './orchardHotels'
import { spray } from './planting'

export const yellow = 'stock:#f5cfa0:#b79a7b:0.68'
export const render = 'render:#f1e5d3'
export const coping = 'metal:#474843'
export const roof = 'slate:#615f5b'
export const width = 97.616

// The brass vents and the cedar panels between floors continue from the
// 2023 photograph of the takeaway to the western end of the arcade.
// https://www.rightmove.co.uk/house-prices/details/f604c22b-3784-4dbd-9236-bdb129048261
function cedar(k: Kit, x: number, w: number, lo: number, hi: number) {
  panel(k, x, (lo + hi) / 2, 0.014, w, hi - lo, '#543c2f')
  const n = Math.ceil(w / 0.159)
  const tones = ['#99604a', '#a86c4b', '#864629', '#ac7952', '#8a5132']
  for (let i = 0; i < n; i++)
    panel(
      k,
      x + ((i + 0.5 - n / 2) * w) / n,
      (lo + hi) / 2,
      0.021,
      w / n - 0.011,
      hi - lo,
      'weatheredOak:' + tones[i % 5]
    )
}

function balcony(k: Kit, x: number) {
  const w = 1.918
  cedar(k, x, w, 6.434, 7.684)
  for (const y of [4.357, 7.696]) {
    roomWindow(k, x, y + 1.034, w, 2.103, Math.round(4 * x + y))
    panel(k, x, y + 1.054, 0.068, 0.072, 2.15, frame)
    k.box(x, y - 0.038, 0.571, 2.057, 0.125, 1.152, frame)
    glassRail(k, x, y, 1.968, 1.101, 0.042)
  }
}

function slot(k: Kit, x: number) {
  boards(k, x, 0.968, 4.294, 9.796)
  for (const y of [5.018, 8.353]) roomWindow(k, x, y + 0.716, 0.989, 1.431, 14)
  for (const s of [-1, 1]) panel(k, x + s * 0.832, 8.246, 0.019, 0.245, 0.232, 'metal:#ac936b')
}

export function pipe(k: Kit, x: number, base: number, h: number) {
  k.cyl(x, (h + base) / 2, 0.097, 0.049, 0.054, h - base, frame, 7)
  k.box(x, h, 0.131, 0.37, 0.276, 0.317, frame)
  for (let y = base + 1.41; y < h; y += 2.992) k.box(x, y, 0.078, 0.141, 0.047, 0.173, frame)
}

function wing(k: Kit, lo: number, hi: number, top: number, ridge: number, apex: number) {
  const a: Point = [lo, top, 0.158],
    b: Point = [hi, top, 0.158]
  const p: Point = [lo, ridge, -apex],
    q: Point = [hi, ridge, -apex]
  const c: Point = [hi, 11.025, -9.962],
    d: Point = [lo, 11.025, -9.962]
  sheet(k, a, b, q, p, roof)
  sheet(k, p, q, c, d, roof)
  for (const x of [lo, hi]) {
    k.tri([x, 11.024, 0.158], [x, ridge, -apex], [x, 11.025, -9.962], yellow)
    if (top > 11.1) k.tri([x, 11.024, 0.158], [x, top, 0.158], [x, ridge, -apex], render)
  }
  k.box((lo + hi) / 2, top - 0.009, 0.17, hi - lo, 0.077, 0.243, coping)
  k.box((lo + hi) / 2, ridge - 0.009, -apex, hi - lo, 0.109, 0.143, coping)
}

// The long view from the green fixes the central curtain wall. Four
// two-light openings alternate with three narrow ones. Only a handful
// of translucent panels are coloured between the rows of windows.
// https://www.rightmove.co.uk/house-prices/details/0d9db894-e3e8-423c-bec7-36e9b6eab176
function lantern(k: Kit) {
  k.box(50.01, 8.087, 0.611, 18.324, 8.884, 1.192, render)
  k.box(50.01, 12.479, 0.841, 18.891, 0.743, 1.946, render)
  k.box(50.01, 12.861, 0.83, 19.094, 0.057, 2.051, coping)
  const colours = ['#9bbaae', '#b5c1bf', '#8c9f9f', '#879296']
  const panels = ['#b2b275', '#ec762c', '#dba537', '#61acbe', '#c57469', '#439d94', '#914354']
  for (let bay = 0; bay < 7; bay++) {
    const x = 42.813 + bay * 2.404
    const w = bay % 2 ? 1.006 : 1.931
    panel(k, x, 8.142, 1.221, w, 6.872, frame)
    const n = bay % 2 ? 1 : 2
    for (let i = 0; i < 6; i++)
      for (let j = 0; j < n; j++) {
        const accent = i === (bay % 4) + 1 && j === 0
        const tint = accent ? panels[bay] : colours[(i + 3 * j + bay) % 4]
        panel(
          k,
          x + ((j - (n - 1) / 2) * w) / n,
          5.279 + i * 1.141,
          1.239,
          w / n - 0.073,
          1.064,
          'glass:' + tint,
          0.74,
          1.116
        )
      }
  }
  k.box(50.01, 3.997, 0.873, 18.924, 0.22, 1.786, render)
}

export function upperFloors(k: Kit) {
  k.box(49.893, 7.303, -4.902, 68.592, 7.443, 10.12, yellow)
  wing(k, 15.597, 40.848, 11.025, 12.854, 4.567)
  wing(k, 40.848, 59.172, 12.467, 15.084, 3.329)
  wing(k, 59.172, 84.189, 11.025, 12.854, 4.567)
  k.at(0, 0, 0.159, 0, () => {
    for (const x of [
      17.735, 23.349, 26.287, 31.115, 34.175, 38.962, 61.166, 65.73, 68.582, 73.065, 76.043, 81.631,
    ])
      balcony(k, x)
    for (const x of [20.441, 28.692, 36.604, 63.435, 70.847, 78.836]) slot(k, x)
    for (const x of [22.094, 35.517, 64.566, 77.423]) pipe(k, x, 3.854, 10.625)
    // A café table and a row of plant pots above the eastern shops.
    k.at(76.043, 4.382, 0.548, 0, () => bistro(k, 'metal:#594938', '#795e4e'))
    for (const x of [81.087, 81.419, 81.697]) {
      k.cyl(x, 4.472, 0.787, 0.123, 0.082, 0.186, '#a96448', 7)
      spray(k, x, 4.581, 0.728, 0.214)
    }
  })
  lantern(k)
}

// The oblique west view separates the recessed stair from the two
// brick steps and the two cream balcony bays immediately over the flats.
// https://www.rightmove.co.uk/house-prices/details/f9f7af7c-b5fb-41b3-a43c-f4d7c73b2888
function stairStrip(k: Kit, x: number, w: number) {
  for (let i = 0; i < 3; i++) {
    const y = 0.449 + i * 3.136
    roomWindow(k, x, y + 1.326, w, 2.61, i + 1)
    panel(k, x, y + 1.379, 0.061, w, 0.053, frame)
    if (w > 1.26) panel(k, x, y + 1.268, 0.064, 0.07, 2.638, frame)
    if (i < 2) panel(k, x, y + 2.849, 0.017, w, 0.538, 'glass:#5c6466')
  }
}

export function endFlats(k: Kit, east: boolean) {
  const span = east ? width - 84.189 : 15.597
  const x = (u: number) => (east ? width - u : u)
  const outer = east ? 2.293 : 2.766
  const shoulder = east ? 5.298 : 6.437
  const rear = east ? 12.934 : 12.748
  function step(lo: number, hi: number, d: number, top = 11.042, back = rear) {
    const w = hi - lo
    k.box(x((lo + hi) / 2), (top - 0.523) / 2, -(back + d) / 2, w, top + 0.523, back - d, yellow)
    k.box(x((lo + hi) / 2), top + 0.015, -(back + d) / 2, w + 0.021, 0.046, back - d + 0.043, coping)
  }
  step(0, outer, 4.096)
  step(outer, shoulder, 2.109)
  step(shoulder, span, 0.269, 10.769, east ? 9.962 : rear)
  k.at(0, 0, -4.094, 0, () => {
    casement(k, x(outer / 2), 0.18, 0.943, 2.264, 3)
    for (const y of [4.582, 7.72]) casement(k, x(outer / 2), y, 0.943, 2.103, 4)
    panel(k, x(outer / 2), 7.181, 0.019, 0.941, 1.047, 'glass:#485359')
  })
  k.at(0, 0, -2.107, 0, () => {
    stairStrip(k, x((outer + shoulder) / 2), 2.211)
    pipe(k, x(shoulder - 0.265), 0, 10.618)
  })
  const w = span - shoulder
  const mid = x((span + shoulder) / 2)
  k.box(mid, 6.817, -0.019, w, 8.117, 0.551, render)
  k.box(mid, 10.911, -0.014, w + 0.044, 0.081, 0.584, coping)
  const inner = x(span - 2.014)
  const outerBay = x(shoulder + 1.985)
  k.at(0, 0, 0.259, 0, () => {
    balcony(k, inner)
    balcony(k, outerBay)
    slot(k, mid)
    pipe(k, (inner + mid) / 2, 2.771, 10.496)
  })
  k.at(0, 0, -0.267, 0, () => {
    for (const at of [outerBay, inner]) {
      roomWindow(k, at, 1.443, 2.163, 2.479, 6)
      panel(k, at, 1.279, 0.047, 2.183, 0.059, frame)
    }
    roomWindow(k, mid, 1.471, 0.871, 2.519, 10)
  })
  face(k, east ? [width, 4.096] : [0, rear], east ? [width, rear] : [0, 4.096], (d) => {
    for (const y of [0.909, 4.615, 7.714])
      for (const u of [0.272, 0.725]) casement(k, d * u, y, 0.701, 1.18, 11)
  })
}
