import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { sheet, type P3 } from '../regional/placeParts'
import { panel } from '../wallPanel'

const alloy = 'metal:#b7bdbd'
export const white = 'enamel:#eceee9'
export const glass = 'plateGlass:#a1bbbe'
export const sheets = 'metal:#bfc3c3'

// Both halls have a long ridge parallel to the car park. The two lines
// of eaves run north to south, stepping round the lower extensions.
export function hall(
  k: Kit,
  west: Vec2[],
  east: Vec2[],
  eaves: number,
  rise: number,
  gable: string,
  attachedNorth = false
) {
  const point = ([x, z]: Vec2): P3 => [x, eaves, z]
  const peak = (a: Vec2, b: Vec2): P3 => [(a[0] + b[0]) / 2, eaves + rise, (a[1] + b[1]) / 2]
  const north = peak(west[0], east[0]),
    south = peak(west.at(-1)!, east.at(-1)!)
  if (!attachedNorth) sheet(k, [point(east[0]), point(west[0]), north], gable)
  sheet(k, [point(west.at(-1)!), point(east.at(-1)!), south], gable)
  for (const side of [west, east]) {
    const [x, z] = side[0],
      [u, v] = side.at(-1)!
    const above = ([a, b]: Vec2): P3 => {
      const t = ((a - x) * (u - x) + (b - z) * (v - z)) / ((u - x) ** 2 + (v - z) ** 2)
      return [north[0] + t * (south[0] - north[0]), north[1], north[2] + t * (south[2] - north[2])]
    }
    for (let j = 1; j < side.length; j++) {
      const a = side[j - 1],
        b = side[j]
      const slope = [point(a), point(b), above(b), above(a)]
      sheet(k, side === west ? slope : slope.reverse(), sheets)
    }
  }
  k.rod(...north, ...south, 0.095, 'metal:#d7dbd9', 6)
}

export function lowRoof(k: Kit, points: Vec2[], height: number) {
  sheet(
    k,
    points.map(([x, z]): P3 => [x, height, z]),
    'metal:#a5aaae'
  )
}

// One glazed outer pair with stationary side panes. Behind it is the
// second pair, with its own opening width and no extra transparent layer.
export function sliders(k: Kit, x: number, outer: number, inner: number, depth: number, stripe: string) {
  const width = outer * 2,
    front = depth - 0.11
  panel(k, x, 1.145, 0.024, width, 2.29, 'glass:#303c40')
  for (const t of [-1, 0, 1]) k.box(x + (t * inner) / 2, 1.13, 0.065, 0.05, 2.26, 0.06, alloy)
  for (const t of [-2, -1, 0, 1, 2]) k.box(x + (t * outer) / 2, 1.16, front, 0.056, 2.32, 0.085, alloy)
  for (const h of [0.095, 2.255]) k.box(x, h, front, width, 0.116, 0.082, alloy)
  for (const y of [0.95, 1.47]) panel(k, x, y, front + 0.052, width, 0.033, stripe)
  k.box(x, 2.418, front, width, 0.21, 0.23, alloy)
  k.box(x, 2.348, front + 0.12, 0.27, 0.062, 0.094, 'matte:#282e30')
  k.box(x, 0.012, depth / 2, width, 0.028, depth + 0.075, 'stone:#bec3bd')
}

// Geometric produce graphics on the screened windows, drawn behind the glass.
// Use the same outline with a different aspect and palette for each crop.
export function produce(k: Kit, w: number, h: number, red: boolean) {
  const tones = red
    ? ['#bb3623', '#dc5127', '#e98b2c', '#b72d2d']
    : ['#547132', '#6c9435', '#84a73e', '#5d833a']
  panel(k, 0, h / 2, 0.008, w, h, red ? '#6e241a' : '#1a3522')
  const cols = red ? 6 : 4,
    rows = red ? 3 : 2
  for (let i = 0; i < cols * rows; i++) {
    const x = (((i % cols) + 0.5) / cols - 0.5) * w,
      y = ((Math.floor(i / cols) + 0.5) * h) / rows
    const fruit = (a: number): P3 => [
      x + (w / cols) * 0.48 * Math.cos(a),
      y + (h / rows) * 0.482 * Math.sin(a),
      0.024,
    ]
    for (let j = 0; j < 10; j++)
      k.tri(
        [x - (w / cols) * 0.12, y + (h / rows) * 0.09, 0.032],
        fruit((j * Math.PI) / 5),
        fruit(((j + 1) * Math.PI) / 5),
        tones[(i + Math.floor(i / cols) + (j > 5 ? 0 : 1)) % 4]
      )
  }
}
