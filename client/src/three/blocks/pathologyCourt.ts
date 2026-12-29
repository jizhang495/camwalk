import type { Kit } from '../kit'
import { coat, soldiers, type Point } from '../regional/homeFinish'

// The 1927 wings straddle the map line between D017 and D038.
export const pathBrick = 'brick:#c9b9b2'
export const limestone = 'portland:#d9b783'
export const iron = 'enamel:#39363a'
const white = '#f4f2e7'

// Keep the small glazing bars in the shared face batches. A single solid
// back and a projecting sill give the opening depth when seen along the wall.
export function panel(k: Kit, x: number, y: number, z: number, w: number, h: number, paint: string) {
  const l = x - w / 2,
    r = x + w / 2,
    t = y + h / 2,
    b = y - h / 2
  k.tri([l, b, z], [r, b, z], [r, t, z], paint)
  k.tri([l, b, z], [r, t, z], [l, t, z], paint)
}

export function lights(
  k: Kit,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  columns: number,
  rows: number,
  frame = white,
  glass = 'glass:#526171',
  blind?: number
) {
  k.box(x, y, z + 0.02, w + 0.09, h + 0.08, 0.06, '#493d37')
  panel(k, x, y, z + 0.06, w, h, frame)
  const drop = (h - 0.11) * (blind ?? 0)
  panel(k, x, y - drop / 2, z + 0.07, w - 0.11, h - 0.11 - drop, glass)
  if (drop > 0) {
    const top = y + (h - 0.11) / 2
    panel(k, x, top - drop / 2, z + 0.067, w - 0.11, drop, '#bec7c9')
    panel(k, x, top - drop + 0.016, z + 0.071, w - 0.11, 0.032, '#909ea2')
    panel(k, x, top - drop / 2, z + 0.077, w - 0.11, drop, 'plateGlass:#94abba')
  }
  for (let i = 1; i < columns; i++)
    panel(k, x + (i / columns - 0.5) * w, y, z + 0.085, i * 2 === columns ? 0.065 : 0.028, h - 0.08, frame)
  const transom = blind !== undefined && rows === 6 ? 4 : rows / 2
  for (let i = 1; i < rows; i++)
    panel(k, x, y + (i / rows - 0.5) * h, z + 0.09, w - 0.08, i === transom ? 0.07 : 0.026, frame)
}

export function pipe(k: Kit, x: number, h: number, z = 0.118) {
  k.cyl(x, h / 2 - 0.142, z, 0.054, 0.054, h + 0.284, iron, 7)
  k.box(x, h - 0.19, z, 0.21, 0.24, 0.15, iron)
  for (const y of [0.61, 3.7, 7.9]) if (y < h) k.box(x, y, z - 0.034, 0.16, 0.062, 0.206, iron)
}

export function condenser(k: Kit, x: number, y: number) {
  k.box(x, y, 0.105, 0.9, 0.62, 0.237, 'metal:#cdcac0')
  if (y < 1) k.box(x, -0.024, 0.076, 0.797, 0.36, 0.18, '#5c5752')
  k.cyl(x - 0.123, y, 0.235, 0.237, 0.237, 0.024, '#44484a', 12, Math.PI / 2)
  for (const dy of [-0.14, -0.07, 0, 0.07, 0.14]) panel(k, x - 0.123, y + dy, 0.252, 0.39, 0.018, '#9a9891')
}

export function quoin(k: Kit, x: number, h: number, z: number, brick = pathBrick) {
  k.box(x, h / 2, z + 0.021, 0.52, h, 0.061, brick)
  for (let y = 0.42; y < h - 0.17; y += 0.39) {
    panel(k, x, y, z + 0.064, 0.52, 0.03, '#704a39')
    panel(k, x, y + 0.04, z + 0.067, 0.52, 0.042, brick)
  }
}

export function blindPanels(k: Kit, x: number, y: number, z: number, w: number) {
  for (const j of [-1, 0, 1]) {
    const p = x + (j * w) / 3
    panel(k, p, y, z + 0.014, w / 3 - 0.26, 0.37, '#733d30')
    panel(k, p, y - 0.02, z + 0.024, w / 3 - 0.35, 0.31, 'brick:#b69f97')
  }
}

// The bricks fan out from the segmental head to either side of the key.
// Match the bends of the white frame so no course runs across the opening.
function brickHead(k: Kit, x: number, y: number, z: number, w: number) {
  const lintel = coat('brick:#874e40:#a39180:0.73')
  const half = w / 2
  for (const s of [-1, 1]) {
    const foot: Point[] = [
      [x + s * 0.095, y + 0.118, z],
      [x + s * half * 0.52, y + 0.093, z],
      [x + s * half, y, z],
    ]
    const top: Point[] = [
      [x + s * 0.143, y + 0.45, z],
      [x + s * (half * 0.52 + 0.095), y + 0.403, z],
      [x + s * (half + 0.15), y + 0.288, z],
    ]
    if (s < 0) {
      foot.reverse()
      top.reverse()
    }
    for (let i = 0; i < 2; i++)
      soldiers(k, [foot[i], foot[i + 1], top[i + 1], top[i]], lintel, 0.31, foot[i][0], foot[i + 1][0])
  }
}

function casement(k: Kit, x: number, floor: number, z: number, w: number, stoneKey: boolean, blind?: number) {
  const west = blind !== undefined
  const y = (west ? [2.34, 6.29, 9.78, 12.87] : [2.21, 5.93, 9.53, 12.87])[floor]
  const h = [2.18, 2.34, 2.04, 1.46][floor]
  const head = y + h / 2,
    sill = y - h / 2
  const glass = west
    ? floor === 0
      ? 'glass:#697983'
      : 'glass:#91a7ba'
    : floor === 0
      ? 'glass:#36434c'
      : 'glass:#5e6c7c'
  lights(k, x, y, z, w, h, 4, floor === 3 ? 4 : 6, white, glass, blind)
  // The head is a shallow segment with a contrasting key on the main floors.
  for (const inner of [false, true]) {
    const a = w / 2 - (inner ? 0.058 : 0),
      b = head - (inner ? 0.052 : 0)
    const d = z + (inner ? 0.079 : 0.062)
    const shade = inner ? (blind ? '#bec7c9' : west ? glass : 'glass:#536273') : white
    k.tri([x - a, b, d], [x + a, b, d], [x + 0.52 * a, b + 0.093, d], shade)
    k.tri([x - a, b, d], [x + 0.52 * a, b + 0.093, d], [x - 0.52 * a, b + 0.093, d], shade)
    k.tri([x - 0.52 * a, b + 0.093, d], [x + 0.52 * a, b + 0.093, d], [x, b + 0.126, d], shade)
  }
  panel(k, x, head, z + 0.101, 0.065, 0.165, white)
  if (floor < 3) {
    if (west) brickHead(k, x, head, z + 0.038, w)
    const c = stoneKey ? limestone : 'brick:#c4a391'
    const a: [number, number, number] = [x - 0.095, head + 0.118, z + 0.061]
    const b: [number, number, number] = [x + 0.143, head + 0.45, z + 0.061]
    k.tri(a, [x + 0.095, head + 0.118, z + 0.061], b, c)
    k.tri(a, b, [x - 0.143, head + 0.45, z + 0.061], c)
  }
  if (floor === 2) panel(k, x, sill - 0.25, z + 0.016, w + 0.05, 0.43, 'brick:#b89e92')
  k.box(x, sill - 0.043, z + 0.066, w + 0.14, 0.075, 0.138, '#695247')
}

/** West bays take the fraction of the first-floor light covered by its blind. */
export function labRange(k: Kit, w: number, count: number, doors: number[] = [], proud = 0, west?: number[]) {
  const pitch = w / count
  const width = Math.min(1.36, pitch * 0.6)
  if (proud) {
    k.box(0, 7.52, 0.048, proud * pitch, 15.04, 0.12, pathBrick)
    blindPanels(k, 0, 14.56, 0.115, proud * pitch)
    k.box(0, 15.075, 0.038, proud * pitch + 0.04, 0.089, 0.38, 'stone:#9b8a77')
  }
  let left = -w / 2
  for (const end of [...doors.map((door) => door - 1.04), w / 2]) {
    if (end > left) k.box((left + end) / 2, 0.42, 0.049, end - left, 0.125, 0.148, 'brick:#b7a39d')
    left = end + 2.08
  }
  for (const y of [3.93, 11.39, 14.01]) k.box(0, y, 0.049, w, 0.125, 0.148, 'brick:#b7a39d')
  k.box(0, 11.63, 0.098, w + 0.04, 0.196, 0.275, 'brick:#a58c7f')
  k.box(0, 11.73, 0.148, w + 0.077, 0.066, 0.37, iron)
  k.box(0, 14.913, 0.037, w + 0.055, 0.103, 0.264, 'stone:#b1a18f')
  if (proud) k.box(0, 11.705, 0.183, proud * pitch, 0.14, 0.42, iron)
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * pitch
    const z = Math.abs(x) < (proud * pitch) / 2 ? 0.115 : 0
    for (let floor = 0; floor < 4; floor++) {
      if (!floor && doors.some((d) => Math.abs(d - x) < width / 2 + 0.97)) continue
      const key = west ? i % 2 === 1 || (count === 3 && i === 0) : i % 3 !== 0 || floor === 0
      casement(k, x, floor, z, width, key, west && (floor === 1 ? west[i] : 0))
    }
  }
}

// Steel-framed upper laboratories with a sun shade on the road side.
// Position with the front eave at z=0. The ridge runs parallel to this face.
export function roofLab(k: Kit, w: number, d: number, rise: number) {
  const h = rise - 1
  const zinc = 'metal:#8b9aa4'
  k.box(0, h / 2, -d / 2, w, h, d, 'glass:#5c6d78')
  for (const side of [-1, 1]) {
    const z = ((side - 1) * d) / 2
    k.box(0, h - 0.05, z, w + 0.16, 0.16, 0.5, zinc)
    k.box(0, 0.42, z, w, 0.86, 0.13, zinc)
    const n = Math.round(w / 1.67)
    for (let i = 0; i <= n; i++) k.box(w * (i / n - 0.5), h / 2, z, 0.09, h, 0.165, zinc)
    k.at((side * w) / 2, 0, -d / 2, (side * Math.PI) / 2, () => {
      k.box(0, 0.42, 0, d, 0.86, 0.13, zinc)
      const panes = Math.round(d / 1.7)
      for (let i = 1; i < panes; i++) panel(k, d * (i / panes - 0.5), h / 2, 0.057, 0.098, h, iron)
    })
  }
  for (const y of [h - 0.34, h - 0.13]) k.box(0, y, 0.5, w + 0.05, 0.067, 1.19, zinc)
  for (let x = -w / 2 + 0.35; x < w / 2; x += 2.6) k.rod(x, h - 0.65, 0.05, x, h - 0.14, 1.07, 0.04, iron, 5)
  const a = w / 2 + 0.24,
    b = Math.max(0.35, a - d * 0.39)
  const roof = 'metal:#76838c'
  for (const s of [-1, 1]) {
    const z = -d / 2 + s * (d / 2 + 0.22)
    k.tri([-s * a, h, z], [s * a, h, z], [s * b, rise, -d / 2], roof)
    k.tri([-s * a, h, z], [s * b, rise, -d / 2], [-s * b, rise, -d / 2], roof)
    k.tri([s * a, h, z], [s * a, h, -d - z], [s * b, rise, -d / 2], roof)
  }
}
