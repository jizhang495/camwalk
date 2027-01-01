import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import type { Kit } from '../../kit'
import { coat, type Coat, type Point } from '../homeFinish'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { solar } from '../janesCourt'
import type { Place } from '../placePainters'
import { houseDoor, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import { depth, east, pair, rows, south, step, yard, type Home, type Row } from './plans/nuttersCourt'

// The height survey resolves the long low ridges. The light casements,
// tile colour and small entrance hoods are estimates from the older
// view down the close and the better photographed homes at Crome Ditch.
const white = '#e0e0d7',
  pipe = 'metal:#3f3934'
const walls = [
  'gault:#b99467:#965e45:0.29',
  'gault:#c3a675:#8b6046:0.27',
  'gault:#b99469:#a06d4a:0.35',
  'gault:#c09b72:#9a5b3c:0.27',
].map((tint) => coat(tint))
const light = (x: number, w: number, low = 0.547): Hole => ({
  kind: 'window',
  x,
  w,
  low,
  top: 2.168,
  deep: 0.12,
  lights: 2,
})

function wall(k: Kit, stock: Coat, w: number, eave: number, holes: Hole[], seed: number, peak?: number) {
  paintWall(k, {
    w,
    base: -0.547,
    tops: peak
      ? [
          [0, eave],
          [w / 2, peak],
          [w, eave],
        ]
      : [
          [0, eave],
          [w, eave],
        ],
    holes,
    paint: () => stock,
    sills: 'street',
  })
  for (const { kind, x, low, top, w, deep } of holes) {
    if (kind === 'door') {
      k.at(0, 0, -deep, 0, () => houseDoor(k, x, low, seed % 3 === 0 ? '#55706f' : white, white))
      continue
    }
    casement(k, x, low, w, top - low, -deep, 2, w > 1.5 ? 'mixed' : 'top', white, seed)
    if (w > 1.5) bar(k, x, low + 0.412, -deep + 0.045, w - 0.082, 0.062, 0.048, white)
    k.box(x, low - 0.029, -0.007, w + 0.077, 0.059, 0.231, 'stone:#b6ab9a')
  }
}

function entrance(k: Kit, h: Home, eave: number) {
  const x = h.door,
    hood = Math.min(eave - 0.095, 2.316)
  k.box(x, hood, 0.317, 1.635, 0.11, 0.778, 'wood:#cecbba')
  k.box(x, hood + 0.069, 0.317, 1.66, 0.041, 0.791, 'felt:#484641')
  for (const d of [-0.663, 0.663]) {
    k.box(x + d, 1.964, 0.045, 0.069, 0.593, 0.087, white)
    k.rod(x + d, 1.878, 0.075, x + d, hood - 0.048, 0.622, 0.042, white, 4)
  }
  k.box(x + 0.661, 1.462, 0.043, 0.104, 0.136, 0.09, pipe)
}

// A single continuous eave spans each pair. The end of the southern
// run steps north by just over three metres with its own lower ridge.
function roof(k: Kit, h: Home, r: Row, left: boolean, right: boolean) {
  const { span } = h,
    { ridge } = r,
    mid = -depth / 2,
    front = 0.267,
    back = -depth - front
  const drop = ridge - (depth / 2 + front) * 0.458
  const a = left ? -0.144 : 0,
    b = right ? span + 0.144 : span
  for (const garden of [false, true]) {
    const z = garden ? back : front,
      l = garden ? b : a,
      t = garden ? a : b
    const plane: Point[] = [
      [l, drop, z],
      [t, drop, z],
      [t, ridge, mid],
      [l, ridge, mid],
    ]
    sheet(k, plane, r === east ? 'pantile:#735b44' : 'pantile:#82684e')
    if (h.panels === (garden ? 'back' : 'front')) solar(k, plane, [0.188, 0.814, 0.148, 0.883], 3, 2)
    k.box((a + b) / 2, drop - 0.062, z, b - a, 0.141, 0.094, white)
    k.box((a + b) / 2, drop - 0.024, z + (garden ? -0.077 : 0.077), b - a, 0.089, 0.101, pipe)
    k.box((a + b) / 2, drop - 0.076, z + (garden ? 0.133 : -0.133), b - a, 0.047, 0.282, white)
    for (const u of [left ? a : null, right ? b : null]) {
      if (u === null) continue
      k.rod(u, drop - 0.044, z, u, ridge - 0.044, mid, 0.079, white, 4)
      const x = u === a ? 0.081 : span - 0.081,
        v = garden ? -depth - 0.083 : 0.083
      k.cyl(x, drop / 2 - 0.104, v, 0.044, 0.044, drop + 0.156, pipe, 6)
      k.rod(x, drop - 0.223, v, x, drop - 0.042, z, 0.048, pipe, 6)
    }
  }
  k.rod(a, ridge, mid, b, ridge, mid, 0.072, '#74543c', 6)
}

function draw(r: Row, h: Home, seed: number) {
  const { span, door, origin } = h
  const wallPaint = walls[seed % walls.length],
    eave = r.ridge - depth * 0.229
  const left = h.i === 0,
    right = h.i === r.homes.length - 1
  const flipped = door > span / 2
  const near = (x: number) => (flipped ? x : span - x)
  return (k: Kit, f: Feature) => {
    const y = k.scope === 'building' ? 0 : r.base - foundationLevel(f)
    k.at(origin[0], y, origin[1], r.yaw, () => {
      wall(
        k,
        wallPaint,
        span,
        eave,
        [
          light(near(1.389), 1.334),
          light(near(3.255), 1.549, 0.453),
          // Leave the narrow return of the public footway clear at No. 15.
          {
            kind: 'door',
            x: door,
            w: 1.049,
            low: 0.124,
            top: 2.237,
            deep: r === pair ? 0.227 : 0.112,
            lights: 0,
          },
        ],
        seed
      )
      entrance(k, h, eave)
      k.at(span, 0, -depth, Math.PI, () =>
        wall(
          k,
          wallPaint,
          span,
          eave,
          [
            light(1.371, 1.631, 0.467),
            light(3.725, 0.783, 1.254),
            { kind: 'door', x: 5.571, w: 1.049, low: 0.124, top: 2.237, deep: 0.112, lights: 0 },
          ],
          seed + 3
        )
      )
      if (left)
        k.at(0, 0, -depth, -Math.PI / 2, () =>
          wall(
            k,
            wallPaint,
            depth,
            eave,
            r === south || r === east ? [] : [light(3.821, 1.301, 1.106)],
            seed + 4,
            r.ridge
          )
        )
      if (right)
        k.at(span, 0, 0, Math.PI / 2, () =>
          wall(
            k,
            wallPaint,
            depth,
            eave,
            r === south ? [light(2.345, 1.159), light(5.482, 1.387)] : [],
            seed + 5,
            r.ridge
          )
        )
      roof(k, h, r, left && r !== south, right && r !== step)
    })
  }
}

export default {
  homes: Object.fromEntries(rows.flatMap((r, i) => r.homes.map((h) => [h.id, draw(r, h, i * 2 + h.i)]))),
  *paint(k) {
    yield* paintYard(k, yard)
  },
} satisfies Place
