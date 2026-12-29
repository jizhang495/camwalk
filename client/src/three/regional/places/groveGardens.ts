import { rng } from '../../../art/pixel'
import type { Feature, Vec2 } from '../../../geo'
import { radialStock } from '../../blocks/radialStock'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { clump, foliage, leafCard, leafyShrub, leafSprays } from '../../plants'
import { bench } from '../girtonGarden'
import { cheek, hipped, leafDrift, on, pane, pierced, sash, shelf, type Hole, type Rect } from '../groveParts'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { along, hedge, pave, sheet, shrub, type P3 } from '../placeParts'
import { strip } from '../ruralParts'
import plan, {
  balustrade,
  beds,
  beech,
  benches,
  boards,
  boundary,
  box,
  cars,
  dial,
  iron,
  lamps,
  mesh,
  park,
  pierced as screens,
  pyramid,
  seats,
  shed,
  store,
  tables,
  villa,
  yew,
} from './plans/groveGardens'

// Grounds of The Grove and Wilson Court, Fitzwilliam College, with the garden
// house and the car park beside them.
// Gravel, yew, box and iron fence by the villa, verandah lawn, palms and tables:
// photographs by Chris, 6 August 2023, geograph.org.uk/photo/7565757, 7565767,
// 7565770 and 7565777. Parterre, sundial and red brick of the garden house:
// 7565813, same day. Its painted sundial and greenhouse: 3694817, 2013.
// North-east side at Murray Edwards, doors, flags, bollard and planting:
// Chris, 24 August 2026, https://www.geograph.org.uk/photo/8393370 (CC BY-SA 2.0).
// Court paving, white benches, pyramid and pierced walls: photographs of the new
// building, about 1994, https://vhh.co.uk/project/wilson-court-fitzwilliam-college/
// Trees and roof levels: Environment Agency 1 m lidar.
// Estimated: positions of the benches, lamps and planting, side windows and
// the return under the tree at the shed, bays and cars.

const gravel = 'aggregate:#c9ae89',
  edging = 'stone:#cbc0ab',
  slabs = 'flags:#e2dccf',
  soil = 'aggregate:#76604d',
  tar = 'asphalt:#c6c1b7',
  concrete = '#efede5',
  iron_ = 'metal:#2c2f30'

const court: Vec2[] = [
  [-788.2, -1148.6],
  [-795.4, -1152.8],
  [-795.3, -1153],
  [-791.7, -1159.35],
  [-793.9, -1160.5],
  [-797.3, -1154.3],
  [-799.1, -1153.8],
  [-803, -1152.8],
  [-804.2, -1150.6],
  [-802.6, -1146.5],
  [-803.7, -1144.5],
  [-795.7, -1140.2],
  [-795.8, -1140.8],
  [-792.7, -1141.1],
  [-792.6, -1140.5],
]

/** Gravel between the bow of the villa and the path round it. */
const sweep: Vec2[] = [
  ...[
    [17.85, 0.3],
    [17.85, -5.4],
    [19.7, -5.95],
    [20.9, -8.3],
    [19.7, -10.8],
    [17.85, -11.3],
    [17.9, -16.7],
    [15.7, -18.9],
    [16.4, -20.3],
  ].map(([u, v]) => villa(u, v)),
  [-788.4, -1204.1],
  [-789.2, -1206.8],
  [-787.3, -1211.6],
  [-784.9, -1215.9],
  [-781.1, -1219],
  [-775, -1221.6],
]

const onSweep = (x: number, z: number) =>
  sweep.filter(([px, pz], i) => {
    const [qx, qz] = sweep[(i + sweep.length - 1) % sweep.length]
    return pz > z !== qz > z && x < ((qx - px) * (z - pz)) / (qz - pz) + px
  }).length %
    2 ===
  1

/** Fan palm with a short trunk. */
function palm(k: Kit, u: number, v: number, seed: number) {
  const [x, z] = villa(u, v)
  absolute(k, () => {
    const y = k.ground(x, z)
    k.cyl(x, y + 0.35, z, 0.13, 0.17, 0.8, 'matte:#6b5a42', 7)
    for (let i = 0; i < 34; i++) {
      const a = seed + i * 2.4,
        lift = 1.25 - (i / 34) * 1.6,
        [c, s] = [Math.cos(a), Math.sin(a)],
        r = 0.95 * Math.cos(lift * 0.8),
        tip: P3 = [x + c * r, y + 0.85 + lift * 0.75, z + s * r]
      // Each leaf is a pleated fan of five blades.
      for (let j = -2; j < 3; j++) {
        const b = a + j * 0.42,
          e: P3 = [
            tip[0] + 0.55 * Math.cos(b),
            tip[1] - 0.12 - 0.05 * Math.abs(j),
            tip[2] + 0.55 * Math.sin(b),
          ],
          w: P3 = [-Math.sin(b) * 0.12, 0, Math.cos(b) * 0.12]
        k.tri(
          tip,
          [e[0] - w[0], e[1], e[2] - w[2]],
          [e[0] + w[0], e[1], e[2] + w[2]],
          j ? 'matte:#5f7a42' : 'matte:#6c8850'
        )
      }
      k.tri(
        [x, y + 0.7, z],
        [tip[0] - s * 0.02, tip[1], tip[2] + c * 0.02],
        [tip[0] + s * 0.02, tip[1], tip[2] - c * 0.02],
        'matte:#68803f'
      )
    }
  })
}

/** Low bedding plants scattered over a rectangle of the given frame. */
function bedding(k: Kit, at: (u: number, v: number) => Vec2, [l, b, r, f]: Rect, n: number, bloom: string) {
  const rand = rng(Math.round(l * 100 + b * 10 + 9000))
  absolute(k, () => {
    for (let i = 0; i < n; i++) {
      const [x, z] = at(l + rand() * (r - l), b + rand() * (f - b)),
        y = k.ground(x, z),
        turn = rand(6)
      for (let j = 0; j < 4; j++) {
        const a = turn + j * 1.6,
          [c, s] = [Math.cos(a), Math.sin(a)],
          size = j < 2 ? 0.34 : 0.24
        leafCard(
          k,
          (u, v) => [
            x + c * v * 0.18 - s * u * 0.12,
            y + (j < 2 ? 0 : 0.14) + v * size,
            z + s * v * 0.18 + c * u * 0.12,
          ],
          j < 2 ? '#8fb06a' : bloom,
          [0.75, 1.05]
        )
      }
    }
  })
}

function parterre(k: Kit) {
  for (const [i, [u, v]] of beds.entries()) {
    const ring = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ].map(([s, t]) => shed(u + s, v + t))
    pave(k, ring, -0.02, soil)
    hedge(k, [...ring, ring[0]], 0.45, 0.36, '#a9d169')
    bedding(k, shed, [u - 0.7, v - 0.7, u + 0.7, v + 0.7], 26, i === 1 ? '#f4f1e2' : '#e0332f')
  }
  pave(k, [shed(-7, -12.6), shed(-0.05, -12.6), shed(-0.05, -5.9), shed(-7, -5.9)], -0.036, 'aggregate:#b3a288')
  const [x, z] = dial
  rigid(k, k.ground(x, z), () => {
    const stone = 'stone:#ece4d4'
    k.box(x, 0.06, z, 0.46, 0.16, 0.46, stone, 0, -0.488)
    k.cyl(x, 0.24, z, 0.11, 0.2, 0.22, stone, 10)
    k.cyl(x, 0.5, z, 0.2, 0.12, 0.34, stone, 10)
    k.cyl(x, 0.8, z, 0.11, 0.2, 0.3, stone, 10)
    k.cyl(x, 1, z, 0.27, 0.15, 0.12, stone, 14)
    k.cyl(x, 1.075, z, 0.16, 0.16, 0.02, 'metal:#5d7466', 12)
  })
}

const yardBrick = 'brick:#ffead9:#d3bfa5:1',
  plinth = 'plaster:#c8c1b5',
  cobalt = 'matte:#3391e9',
  azure = 'matte:#49a5e9',
  steel = 'metal:#424243'

/** Patches of splash at the foot of the render and differently weathered
 * repairs on the brick piers. Keep the brick courses continuous over the head. */
function shedPier(k: Kit, l: number, r: number, top: number, seed: number) {
  const n = Math.ceil((r - l) / 0.24)
  const point = (i: number, row: number): P3 => {
    const u = l + (i * (r - l)) / n
    const damp = 0.19 + 0.09 * Math.sin(seed + 5 * i) + 0.05 * Math.sin(seed + 1.3 * i)
    const y =
      row === 0
        ? -0.4
        : row === 1
          ? 0.035
          : row === 2
            ? damp
            : row < 6
              ? 0.45 + (row - 3) * 0.42
              : 1.29 + ((top - 1.29) * (row - 6)) / 10
    return [u, y, row < 6 ? 0.018 : 0]
  }
  const wear = (i: number, row: number) => {
    const grain = Math.sin(seed + i * 1.78 + row * 0.64) * Math.cos(i * 0.77 - row * 1.36)
    if (row < 6) return [0.48, 0.53, 0.78, 0.99, 1.02, 0.92][row] + grain * 0.19
    if (!i || i === n) return 1
    return (row === 16 ? 0.76 : 1.03) + 0.23 * grain
  }
  for (let j = 0; j < 16; j++) {
    if (j === 5 || (j > 5 && top <= 1.29)) continue
    const finish = j < 5 ? plinth : yardBrick
    for (let i = 0; i < n; i++) {
      const a = point(i, j),
        b = point(i + 1, j),
        c = point(i + 1, j + 1),
        d = point(i, j + 1)
      k.tri(a, b, c, finish, undefined, [wear(i, j), wear(i + 1, j), wear(i + 1, j + 1)])
      k.tri(a, c, d, finish, undefined, [wear(i, j), wear(i + 1, j + 1), wear(i, j + 1)])
    }
  }
  shelf(k, l, r, 1.29, 0, 0.018, plinth)
  cheek(k, l, -0.4, 1.29, 0, 0.018, plinth, -1)
  cheek(k, r, -0.4, 1.29, 0, 0.018, plinth)
}

/** The low doors have three inspection lights. The arched pair has two taller ones. */
function shedDoors(k: Kit, door: Hole) {
  const { x, y, w, h, rise = 0 } = door
  const l = x - w / 2,
    r = x + w / 2,
    spring = y + h
  const blue = rise ? azure : cobalt
  const radius = rise ? ((w * w) / 4 + rise * rise) / (2 * rise) : 0
  const head = (u: number) =>
    rise ? spring + rise - radius + Math.sqrt(radius * radius - (u - x) ** 2) : spring
  const lights: Hole[] = (rise ? [-0.62, 0.62] : [-0.76, -0.12, 0.77]).map((offset) => ({
    x: x + offset,
    y: rise ? 1.96 : 1.52,
    w: rise ? 0.39 : 0.16,
    h: rise ? 0.63 : 0.23,
    deep: 0.045,
    lining: 'matte:#193b5e',
    back: rise ? 'glass:#83978c' : 'glass:#3a495a',
  }))
  // Split the planks at inspection-light jambs. The foot of each plank
  // has taken up more moisture than the protected section under the straps.
  const cuts = [
    ...Array.from({ length: 15 }, (_, i) => l + (w * i) / 14),
    ...lights.flatMap((o) => [o.x - o.w / 2, o.x + o.w / 2]),
  ].sort((a, b) => a - b)
  for (let i = 1; i < cuts.length; i++) {
    const a = cuts[i - 1],
      b = cuts[i],
      u = (a + b) / 2
    const board = Math.floor(((u - l) * 14) / w)
    const gain = 1 + 0.09 * Math.sin(board * 4.7 + 2)
    const light = lights.find((o) => Math.abs(u - o.x) < o.w / 2)
    const lay = (low: number, high: number, foot: number, top: number) => {
      const z = -0.066
      k.tri([a, low, z], [b, low, z], [b, high, z], blue, undefined, [foot, foot, top])
      k.tri([a, low, z], [b, high, z], [a, high, z], blue, undefined, [foot, top, top])
    }
    lay(y, y + 0.235, gain * 0.64, gain)
    lay(y + 0.235, light?.y ?? spring, gain, light ? gain : 1)
    if (light) lay(light.y + light.h, spring, gain, 1)
  }
  for (const light of lights) {
    const { x, w, y, h } = light
    pierced(k, [x - w / 2, x + w / 2], [y, y + h], blue, [light], -0.066)
    shelf(k, x - w / 2, x + w / 2, y, -0.111, -0.066, '#285991')
    for (const s of [-1, 1]) {
      pane(k, x + (s * w) / 2 - 0.013, x + (s * w) / 2 + 0.013, y, y + h, -0.063, '#245688')
      const b = s > 0 ? y + h : y
      k.box(x, b, -0.055, w + 0.025, 0.025, 0.037, '#285991')
    }
  }
  if (rise) {
    // Use the same eight cuts as the masonry opening. Set each brick
    // across the curve with its joint turning into the soffit.
    const arc = Array.from({ length: 9 }, (_, i): Vec2 => {
      const u = x - (w / 2) * Math.cos((Math.PI * i) / 8)
      return [u, head(u)]
    })
    const centre = spring + rise - radius
    const outer = arc.map(
      ([u, v]): Vec2 => [u + ((u - x) * 0.195) / radius, v + ((v - centre) * 0.195) / radius]
    )
    radialStock(k, arc, outer, 'brick:#ffefd7:#c5b7a6:0.84', { front: 0.043, back: 0, rim: 0 })
    for (let i = 1; i < arc.length; i++) {
      const [a, b] = arc[i - 1],
        [c, d] = arc[i]
      sheet(
        k,
        [
          [a, spring, -0.066],
          [c, spring, -0.066],
          [c, d, -0.066],
          [a, b, -0.066],
        ],
        blue
      )
    }
    for (const s of [-1, 1])
      k.box(x + s * (w / 2 + 0.21), spring - 0.27, 0.018, 0.32, 0.35, 0.048, 'honedStone:#bfa786')
  } else {
    k.box(x, spring + 0.101, 0.016, w + 0.67, 0.202, 0.106, cobalt)
  }
  // The meeting stile of the three-light door is off centre.
  const seam = rise ? x : x + 0.37
  for (let i = 1; i < 14; i++) {
    const u = l + (w * i) / 14
    const light = lights.find((o) => Math.abs(u - o.x) < o.w / 2)
    const joint = (a: number, b: number) => pane(k, u - 0.004, u + 0.004, a, b, -0.057, '#266198')
    joint(y, light ? light.y : head(u) - 0.015)
    if (light) joint(light.y + light.h, head(u) - 0.015)
  }
  pane(k, seam - 0.012, seam + 0.012, y, head(seam) - 0.015, -0.054, '#123365')
  for (const [a, b, s] of [
    [l, seam, 1],
    [seam, r, -1],
  ]) {
    k.box((a + b) / 2, y + 0.215, -0.045, b - a - 0.02, 0.058, 0.064, blue)
    const len = (b - a) * 0.78
    k.box((s > 0 ? a : b) + (s * len) / 2, spring - 0.245, -0.04, len, 0.043, 0.08, '#205296')
    k.box(s > 0 ? a : b, spring - 0.245, 0, 0.05, 0.12, 0.07, steel)
  }
  const latch = rise ? 1.08 : 1.44
  k.box(seam - 0.04, latch, -0.022, 0.35, 0.047, 0.071, steel)
  k.box(seam + 0.057, latch - 0.035, 0.015, 0.054, 0.107, 0.038, 'metal:#807254')
}

/** White sash with a blue shutter hinged to the right-hand jamb. */
function upperLight(k: Kit, { x, y, w, h }: Hole) {
  sash(k, x, y, w, h, -0.135, {
    cols: 1,
    rows: 2,
    fine: true,
    paint: '#f6f2e6',
    glass: 'glass:#abbfc8',
    frame: 0.075,
  })
  // The lower sash is forward of the upper, with darker glass looking down into the store.
  pane(k, x - w / 2 + 0.068, x + w / 2 - 0.068, y + 0.083, y + h / 2, -0.109, 'glass:#6b8089')
  for (const s of [-1, 1]) {
    k.box(x + (s * w) / 2, y + h / 2, -0.026, 0.057, h, 0.137, '#154b83')
    k.box(x, s > 0 ? y + h : y, -0.012, w + 0.085, 0.064, 0.18, '#154b83')
  }
  k.at(x + w / 2, y, 0.056, -0.87, () => {
    k.box(w / 2, h / 2, 0, w, h, 0.044, azure)
    for (let i = 1; i < 5; i++) pane(k, (i * w) / 5 - 0.006, (i * w) / 5 + 0.006, 0, h, 0.026, '#225888')
    for (const v of [0.095, h / 2, h - 0.095]) {
      k.box(w / 2, v, 0.043, w, 0.116, 0.048, '#418fd3')
      k.box(0.066, v, 0.078, 0.132, 0.04, 0.03, '#235583')
    }
  })
}

/** Garden house of brick with a high hipped centre and two lower wings. */
function gardenHouse(k: Kit, site: Feature) {
  if (site.points.length !== 8) return
  const red = 'brick:#f7ead8',
    buff = 'stock:#f0e6cb',
    slate = 'slate:#8f9193',
    timber = 'matte:#4b3a2d',
    gutter = 'metal:#26282a',
    foot = -0.4,
    low = 3.46,
    eaves = 5.63
  const small = (x: number, y = 1.5): Hole => ({ x, y, w: 0.85, h: 1.05, deep: 0.1 })
  const wall = (
    a: Vec2,
    b: Vec2,
    from: number,
    top: number,
    finish: string,
    list: Hole[] = [],
    doors: Hole[] = []
  ) =>
    on(k, a, b, (w) => {
      pierced(k, [0, w], [from, top], finish, [...list, ...doors])
      for (const { x, y, w, h } of list) {
        sash(k, x, y, w, h, -0.1, { cols: 3, rows: 4, frame: 0.055 })
        k.box(x, y - 0.05, 0.02, w + 0.2, 0.1, 0.12, finish)
        for (let i = 0; i < 5; i++)
          k.box(x + (i - 2) * 0.2, y + h + 0.11, 0.004, 0.17, 0.22, 0.02, 'brick:#fff0dc', 0, 0, (2 - i) * 0.05)
      }
      for (const { x, y, w, h } of doors) {
        k.box(x, y + h / 2, -0.11, w, h, 0.05, '#3e5a4e')
        k.box(x, y - 0.04, 0.12, w + 0.2, 0.12, 0.4, 'stone:#bdb5a6')
      }
    })
  k.at(-753.2, 0, -1181.2, -0.4877, () => {
    const [l, b, r, f] = [-0.1, -8.54, 13.05, -3.02]
    const { left, tower, front, end, jamb } = store
    const west = 4.84
    // The old sundial stays on the south-west wall above the glasshouse.
    // First and last returns in the centre place the ridge at 6.8–6.9 m.
    wall([l, f], [r, f], foot, low, buff)
    wall([west, f], [tower, f], low, eaves, buff)
    wall([west, front], [west, f], foot, eaves, yardBrick)
    wall([tower, f], [tower, front], foot, eaves, yardBrick)
    const over = 0.42,
      ridge = 6.82
    hipped(k, [west, front, tower, f], [eaves, ridge], slate, { over, trim: '#bfb6a3', gutter })
    // A mitred outlet covers the pale end of the soffit at each roof return.
    const lip = eaves - (over * (ridge - eaves) * 2) / (tower - west)
    for (const u of [west - over - 0.05, tower + over + 0.05])
      k.box(u, lip - 0.018, front - over - 0.05, 0.116, 0.125, 0.116, gutter)
    k.box(9.4, 6.5, -5.4, 0.9, 1.5, 0.6, red)

    // Side entrances and lights at the ends of the wings.
    wall([l, b], [l, f], foot, low, red, [small(2.35), small(3.85)])
    wall([r, f], [r, store.return], foot, low, red, [], [{ x: 1.7, y: 0.08, w: 1, h: 2.1, deep: 0.12 }])
    wall([r, store.return], [left, store.return], foot, low, red)
    wall([left, store.return], [left, end], foot, low, red, [small(1.37)])
    wall([2.61, b], [l, b], foot, low, red, [small(1.32)])
    wall([2.61, -10.44], [2.61, b], foot, low, red)
    on(k, [west, front], [2.61, -10.44], (w) => {
      const light: Hole = { x: w / 2, y: 1.27, w: 1.71, h: 1.33, rise: 0.32 }
      pierced(k, [0, w], [foot, low], yardBrick, [{ ...light, back: 'glass:#667c78' }])
      shedPier(k, 0, w, 1.29, 2)
      k.box(light.x, light.y + light.h / 2, -0.05, 0.064, light.h + 0.64, 0.073, '#e2ded1')
      k.box(light.x, light.y + light.h, -0.045, light.w, 0.078, 0.077, '#e2ded1')
    })

    // Weathered cement render stops at both sets of leaves.
    const entrance = (w: number, door: Hole, window?: Hole) => {
      const l = door.x - door.w / 2,
        r = door.x + door.w / 2
      const height = window ? eaves : low
      pierced(k, [l, r], [foot, height], yardBrick, window ? [door, window] : [door])
      shedPier(k, 0, l, height, w)
      shedPier(k, r, w, height, w + 2)
      shedDoors(k, door)
      if (window) upperLight(k, window)
    }
    on(k, [left, end], [tower, jamb], (w) => {
      entrance(w, { x: w - 1.94, w: 2.69, y: 0.056, h: 2.96 })
      k.box(w - 0.39, 2.79, 0.058, 0.138, 0.18, 0.125, '#a79e8c')
      k.box(w - 0.39, 2.8, 0.126, 0.06, 0.035, 0.013, steel)
      k.box(w - 0.22, 1.48, 0.032, 0.024, 2.96, 0.024, steel)
    })
    on(k, [tower, jamb], [tower, front], (w) => shedPier(k, 0, w, 1.29, 3))
    on(k, [tower, front], [west, front], (w) => {
      entrance(
        w,
        { x: 2.72, w: 2.62, y: 0.045, h: 2.91, rise: 0.423 },
        { x: 2.77, y: 3.69, w: 0.93, h: 1.41, deep: 0.145 }
      )
      k.box(w / 2, 5.32, 0.037, w, 0.105, 0.1, '#4e4030')
      // Shallow service box, cable and lamps beside the doors.
      k.box(w - 0.44, 0.81, 0.13, 0.56, 0.7, 0.23, '#bbbcb7')
      k.box(w - 0.44, 0.81, 0.249, 0.014, 0.7, 0.017, steel)
      k.box(1.09, 2.28, 0.032, 0.017, 4.56, 0.022, steel)
      k.box(1.16, 4.48, 0.075, 0.15, 0.188, 0.135, '#c0afa1')
      k.box(0.18, 3.32, 0.088, 0.174, 0.086, 0.18, steel)
      k.box(0.18, 3.222, 0.114, 0.089, 0.114, 0.093, '#a2b3ac')
    })

    // Each wing rises against the tall wall. Follow its returns to clear the corner path.
    const roof = (edge: Vec2[], apex: P3) => {
      for (let i = 1; i < edge.length; i++) {
        const a = edge[i - 1],
          b = edge[i]
        sheet(k, [[a[0], low, a[1]], [b[0], low, b[1]], apex], slate)
        on(k, a, b, (w) => {
          k.box(w / 2, low - 0.06, -0.02, w, 0.12, 0.04, '#524b43')
          k.box(w / 2, low - 0.035, 0.05, w + 0.066, 0.095, 0.1, gutter)
          shelf(k, 0, w, low - 0.118, -0.02, -0.35, '#b6ad9e', -1)
        })
      }
    }
    roof(
      [
        [tower, f + 0.28],
        [r + 0.28, f + 0.28],
        [r + 0.28, store.return + 0.28],
        [left + 0.28, store.return + 0.28],
        [left + 0.28, end - 0.23],
        [tower, jamb - 0.29],
      ],
      [tower, 4.79, -5.9]
    )
    roof(
      [
        [west, front - 0.29],
        [2.33, -10.72],
        [2.33, b - 0.28],
        [l - 0.28, b - 0.28],
        [l - 0.28, f + 0.28],
        [west, f + 0.28],
      ],
      [west, 4.67, -6.84]
    )

    // Painted sundial with its gnomon, over the greenhouse.
    const blue = '#1d49b4',
      [cu, sill] = [6.5, 2.85]
    k.at(cu, sill, f, 0, () => {
      k.box(0, 0.95, 0.03, 1.5, 1.9, 0.06, blue)
      k.box(0, 1.69, 0.065, 1.5, 0.42, 0.012, '#f3f1ea')
      k.box(0, 0.85, 0.065, 1.06, 1.22, 0.012, '#f3f1ea')
      k.box(0, 1.66, 0.08, 0.5, 0.18, 0.012, blue)
      for (const s of [-1, 1]) k.box(s * 0.45, 1.7, 0.08, 0.5, 0.18, 0.012, blue, 0, 0, -s * 0.16)
      for (let i = -5; i <= 5; i++) {
        const a = i * 0.24,
          h = Math.min(1.1 / Math.cos(a), 0.5 / Math.max(0.01, Math.abs(Math.sin(a))))
        k.box((Math.sin(a) * h) / 2, 1.38 - (Math.cos(a) * h) / 2, 0.076, 0.012, h, 0.006, '#3a4a78', 0, 0, a)
      }
      for (let i = -4; i <= 4; i++) {
        const a = i * 0.36
        k.box(Math.sin(a) * 0.17, 1.4 - Math.cos(a) * 0.17, 0.084, 0.05, 0.24, 0.006, '#8c6b35', 0, 0, a)
      }
      k.sign(0, 0.12, 0.066, 1.02, 0.15, 'X XI XII I II', 'transparent', '#e9d9a4', 0, {
        border: false,
        height: 0.85,
      })
      for (const s of [-1, 1])
        for (let i = 0; i < 4; i++) k.box(s * 0.64, 0.42 + i * 0.27, 0.066, 0.13, 0.12, 0.012, '#c9b069')
      k.rod(0, 1.42, 0.06, 0, 0.95, 0.42, 0.012, gutter, 5)
      k.rod(0, 0.9, 0.06, 0, 0.95, 0.42, 0.01, gutter, 5)
    })

    // Lean-to greenhouse in dark timber, with a gabled porch in its middle.
    const [gl, gr, face, head, top] = [0.5, 12.5, -0.75, 1.75, 2.5]
    const light = 'plateGlass:#9fb3b0'
    k.box((gl + gr) / 2, 0.1, face, gr - gl, 1, 0.18, buff)
    pane(k, gl, gr, 0.6, head, face, light)
    sheet(
      k,
      [
        [gl, head, face],
        [gr, head, face],
        [gr, top, f],
        [gl, top, f],
      ],
      light
    )
    for (const [u, side] of [
      [gl, -1],
      [gr, 1],
    ])
      on(k, side > 0 ? [u, face] : [u, f], side > 0 ? [u, f] : [u, face], (w) => {
        sheet(
          k,
          [
            [0, 0.6, 0],
            [w, 0.6, 0],
            [w, side > 0 ? top : head, 0],
            [0, side > 0 ? head : top, 0],
          ],
          light
        )
        pane(k, 0, w, foot, 0.6, 0, buff)
      })
    const run = Math.hypot(top - head, f - face),
      pitch = Math.atan2(top - head, face - f)
    for (let i = 0; i <= 16; i++) {
      const u = gl + ((gr - gl) * i) / 16
      k.box(u, (0.6 + head) / 2, face, 0.05, head - 0.6, 0.07, timber)
      k.box(u, (head + top) / 2 + 0.02, (face + f) / 2, 0.045, 0.06, run, timber, pitch)
    }
    for (const [y, z] of [
      [0.63, face],
      [head, face],
      [top, f + 0.05],
    ])
      k.box((gl + gr) / 2, y, z, gr - gl + 0.06, 0.09, 0.1, timber)
    // Staging and plants fill the inside.
    k.box((gl + gr) / 2, 0.75, -2.3, gr - gl - 0.6, 0.06, 1, 'matte:#8a7558')
    for (let i = 0; i < 9; i++) {
      const [x, z] = [1.2 + i * 1.3, -2.3 + (i % 2) * 0.2]
      k.cyl(x, 0.92, z, 0.15, 0.11, 0.28, '#a8674a', 8)
      k.ball(x, 1.2, z, 0.24, 0.2 + (i % 3) * 0.05, 0.24, ['#6f8a4a', '#87975a', '#5c7a44'][i % 3])
    }
    const wide = 1.15,
      peak = 2.75,
      out_ = -0.02
    for (const s of [-1, 1]) {
      const slope = Math.atan2(peak - 1.85, wide)
      k.box(
        cu + (s * wide) / 2,
        (peak + 1.85) / 2,
        out_,
        Math.hypot(wide, peak - 1.85) + 0.2,
        0.14,
        0.07,
        timber,
        0,
        0,
        -s * slope
      )
      k.box(cu + s * (wide - 0.12), 0.9, out_, 0.09, 1.9, 0.09, timber)
      const roof: P3[] = [
        [cu + s * wide, 1.85, out_],
        [cu + s * wide, 1.85, -1.1],
        [cu, peak, -2.6],
        [cu, peak, out_],
      ]
      sheet(k, s > 0 ? roof : roof.reverse(), light)
      k.box(cu + s * 0.36, 1, out_, 0.06, 2, 0.05, timber)
    }
    for (const y of [0.95, 1.85]) k.box(cu, y, out_, 2 * wide - 0.2, 0.07, 0.06, timber)
    pane(k, cu - wide + 0.12, cu + wide - 0.12, 0.05, 1.85, out_ - 0.02, light)
    k.box(cu, peak + 0.1, out_ + 0.03, 0.09, 0.62, 0.09, timber)
  })
}

/** Windblown leaves collect on grit in the sheltered strip at the wall.
 * Keep the irregular edge narrow and let a few leaves escape onto the walk. */
function leafBank(k: Kit, from: Vec2, to: Vec2, depth: number) {
  const rand = rng(Math.round(1900 + from[0] * 119 + from[1] * 17))
  const x = to[0] - from[0],
    z = to[1] - from[1]
  const length = Math.hypot(x, z)
  const at = (run: number, out: number): Vec2 => [
    from[0] + (x * run - z * out) / length,
    from[1] + (z * run + x * out) / length,
  ]
  const n = Math.ceil(length / 0.18)
  let end = at(0, 0)
  for (let i = 1; i <= n; i++) {
    const run = (length * i) / n
    const tip = at(run, i === n ? 0 : depth * (0.38 + rand(0.59)))
    const edge = [at((length * (i - 1)) / n, 0)]
    if (i > 1) edge.push(end)
    if (i < n) edge.push(tip)
    edge.push(at(run, 0))
    k.convexGround(edge, 0.023, rand() < 0.4 ? 'aggregate:#755539' : 'aggregate:#69472f')
    end = tip
  }
  for (let i = 0; i < 3; i++) {
    const width = depth * (2.6 - i * 0.59)
    leafDrift(
      k,
      [at(i * 0.14, i * 0.032), at(length, i * 0.051)],
      width,
      0.027 + i * 0.003,
      i === 1 ? '#edc78f' : '#c69b66'
    )
  }
}

/** Courses of square flags carry across the fork and turn with the side path.
 * The rougher stone beside the shrubs and thresholds keeps the colour of the grit. */
function shedApproach(k: Kit) {
  const rand = rng(8393370)
  const flags = (u: number, v: number, across: number, deep: number, fall = 0) => {
    const at = (x: number, z: number) => shed(x, z - fall * (x - u))
    const face = (l: number, b: number, r: number, f: number, y: number, tint: string) =>
      k.convexGround([at(l, b), at(l, f), at(r, f), at(r, b)], y, 'aggregate:' + tint)
    face(u, v, u + 0.6 * across, v + 0.6 * deep, 0.011, '#635b4c')
    const middle = ['#9e998e', '#a2a09a', '#b2aba3', '#aea99e', '#aaa6a0']
    const edge = ['#898272', '#988f81', '#a1988d', '#978c7e']
    for (let i = 0; i < across; i++)
      for (let j = 0; j < deep; j++) {
        const x = u + i * 0.6,
          z = v + j * 0.6
        const tones = x < 7.4 || z > -9.8 || (x < 10.3 && z > -11.1) || (x < 9.1 && z < -13) ? edge : middle
        const lip = 0.004 + rand(0.003)
        face(x + lip, z + lip, x + 0.6 - lip, z + 0.6 - lip, 0.017, tones[Math.floor(rand(tones.length))])
      }
  }
  terrain(k, () => {
    flags(6.4, -12.75, 9, 4)
    flags(7.6, -13.35, 7, 1)
    flags(8.8, -13.95, 5, 1)
    flags(10, -10.35, 3, 3)
    flags(11.8, -11.55, 5, 5)
    flags(11.8, -13.35, 5, 2, 0.117)
    // Fill the short taper where the two grids leave a narrow strip of bed.
    k.convexGround(
      [shed(11.8, -12.15), shed(11.8, -11.55), shed(14.8, -11.55), shed(14.8, -12.501)],
      0.013,
      'aggregate:#71634d'
    )
    leafBank(k, shed(14.66, -8.32), shed(10.39, -9.11), 0.45)
    leafBank(k, shed(10.43, -10.37), shed(6.4, -10.37), 0.29)
    leafBank(k, shed(10.42, -9.12), shed(10.42, -10.36), 0.34)
    leafBank(k, shed(11.52, -11.55), shed(11.53, -13.59), 0.19)
    leafBank(k, shed(6.53, -12.19), shed(9.35, -13.94), 0.26)
    leafBank(k, shed(14.8, -11.97), shed(11.8, -11.62), 0.33)
  })
  const [x, z] = store.bollard
  rigid(k, k.ground(x, z), () => {
    k.cyl(x, 0.19, z, 0.119, 0.124, 0.5, 'enamel:#1c2128', 10)
    k.cyl(x, 0.55, z, 0.117, 0.117, 0.22, '#e0c878', 10)
    k.cyl(x, 0.745, z, 0.122, 0.124, 0.17, 'enamel:#252b37', 10)
  })
  bedding(k, shed, [12.13, -11.99, 14.56, -11.57], 86, '#658f49')
  bedding(k, shed, [5.14, -11.14, 5.57, -10.51], 20, '#4a783e')
  bedding(k, shed, [8.2, -14.14, 9.52, -13.83], 44, '#57774a')
  // The hedge slopes down to the approach, outside the wide arched doors.
  const line = [
    [4.12, -11.57, 1.92, 3.04],
    [4.91, -11.48, 1.57, 2.48],
    [5.49, -12.18, 1.41, 2.17],
    [6.16, -12.47, 1.43, 1.73],
    [6.84, -13.04, 1.4, 1.41],
    [7.59, -13.36, 1.22, 0.86],
    [8.24, -13.65, 0.91, 0.41],
  ]
  for (const [u, v, w, h] of line) {
    const [px, pz] = shed(u, v)
    rigid(k, k.ground(px, pz), () =>
      leafyShrub(k, [px, -0.04, pz], w, h, foliage(h > 2 ? '#527039' : '#628945'), {
        seed: rand(6),
        cards: Math.round(68 * h),
        size: 0.33 + 0.083 * h,
      })
    )
  }
}

/** Lower boughs of the two existing surveyed trees beside the walk. */
function shedBranches(k: Kit) {
  const rand = rng(8393371)
  const bough = (root: Vec2, joint: P3, tips: P3[], finish: string) => {
    const at = ([u, h, v]: P3): P3 => {
      const [x, z] = shed(u, v)
      return [x, h, z]
    }
    const fork = at(joint)
    rigid(k, k.ground(...root), () => {
      k.rod(root[0], 4.91, root[1], ...fork, 0.062, 'bark:#695340', 6)
      for (const point of tips) {
        const tip = at(point)
        k.rod(...fork, ...tip, 0.025, 'bark:#5d513f', 5)
        leafSprays(k, tip, 0.69, foliage(finish), rand, 132)
      }
    })
  }
  bough(
    [-732, -1181.5],
    [14.52, 4.66, -11.98],
    [
      [13.76, 3.68, -12.04],
      [13.29, 4.32, -12.44],
      [12.73, 4.18, -12.25],
      [12.36, 4.57, -12.48],
    ],
    '#70914a'
  )
  bough(
    [-739, -1195],
    [7.9, 4.36, -15.97],
    [
      [7.68, 3.21, -13.59],
      [8.42, 3.83, -13.94],
      [8.95, 4.06, -14.16],
    ],
    '#4d7842'
  )
}

const place: Place = {
  *paint(k) {
    // Wilson Court: one pale floor, a lawn on its open side and white furniture.
    pave(k, court, -0.03, slabs)
    // The paving runs on into the two recessed stair doors.
    for (const [x, z, u, v] of [
      [-801.8, -1143.5, 0.881, 0.474],
      [-789.1, -1147, 0.477, -0.879],
    ])
      terrain(k, () =>
        k.at(x, 0, z, Math.atan2(-v, u), () =>
          k.convexGround(
            [
              [-1.3, -0.35],
              [-1.3, 1.3],
              [1.3, 1.3],
              [1.3, -0.35],
            ],
            -0.028,
            slabs
          )
        )
      )
    pave(
      k,
      [
        [-784.4, -1155.8],
        [-788.2, -1148.6],
        [-795.3, -1152.85],
        [-791.7, -1159.3],
      ],
      -0.044,
      'grass:#87a057'
    )
    pave(
      k,
      [
        [-803.7, -1144.5],
        [-802.6, -1146.5],
        [-804.2, -1150.6],
        [-803, -1152.8],
        [-804.8, -1156.7],
        [-810.7, -1148.3],
      ],
      -0.044,
      'grass:#87a057'
    )
    yield
    for (const [[x, z], yaw] of seats)
      terrain(k, () =>
        k.at(x, 0, z, yaw, () => {
          k.box(0, 0.38, 0, 2.4, 0.14, 0.5, concrete)
          for (const s of [-1, 1]) k.box(s * 1.08, 0.16, 0, 0.24, 0.34, 0.5, concrete)
        })
      )
    terrain(k, () =>
      k.at(pyramid[0], 0, pyramid[1], 1.075, () =>
        k.cyl(0, 0.62, 0, 0.001, 1.02, 1.3, concrete, 4, 0, Math.PI / 4)
      )
    )
    yield
    for (const line of screens)
      along(k, line, 2.3, (w) => {
        const brick = 'stock:#e2c6b2'
        k.box(0, 0.06, 0, w + 0.01, 0.44, 0.22, brick)
        k.box(0, 0.7, 0, w + 0.01, 0.2, 0.24, 'stock:#a99a90')
        k.box(-w / 4 - 0.02, 0.44, 0, w / 2 - 0.04, 0.34, 0.22, brick)
        for (let i = 1; i < 5; i++) k.box((i * w) / 10 - 0.02, 0.44, 0, 0.1, 0.34, 0.22, brick)
      })
    yield
    for (const [x, z] of lamps)
      terrain(k, () => {
        k.cyl(x, 1.7, z, 0.035, 0.05, 3.5, iron_, 8)
        k.cyl(x, 3.52, z, 0.06, 0.38, 0.12, iron_, 14)
        k.cyl(x, 3.44, z, 0.14, 0.14, 0.05, '#eee9d6', 10)
      })
    yield

    // Gravel runs up to the walls on the bow side, and beds line the other fronts.
    pave(k, sweep, -0.034, gravel)
    yield
    const bed = (flat: number[], finish = soil, y = -0.03) =>
      pave(
        k,
        Array.from({ length: flat.length / 2 }, (_, i) => villa(flat[2 * i], flat[2 * i + 1])),
        y,
        finish
      )
    bed([0.3, 0.05, 9.3, 0.05, 9.3, 1.6, 0.3, 1.6])
    bed([12.3, 0.05, 17.6, 0.05, 17.6, 1.6, 12.3, 1.6])
    bed([9.3, 0.05, 12.3, 0.05, 12.3, 4.2, 9.3, 4.2], gravel, -0.034)
    bed([-2.2, -17.1, 3.6, -17.1, 5.4, -18.9, 9.6, -18.9, 9.6, -19.4, -2.2, -18.4])
    bed(
      [-8.6, -10.7, -0.2, -10.7, -0.2, -13, -2.2, -14, -2.2, -16.8, -4, -16.8, -4, -8, -8.6, -8]
        .slice(0, 4)
        .concat([-0.2, -8, -8.6, -8]),
      'flags:#cbc4b5'
    )
    pave(
      k,
      [
        [-763.4, -1187.5],
        [-770.3, -1192.2],
        [-766.2, -1197],
        [-760.6, -1191.8],
      ],
      -0.034,
      soil
    )
    yield
    for (const line of box) hedge(k, line, 0.5, 0.42, '#9cc46c')
    hedge(k, yew, 3, 2.2, '#9dbd80')
    yield
    hedge(k, boundary, 1.7, 0.9, '#a3b878')
    yield
    parterre(k)
    yield
    shedApproach(k)
    yield
    shedBranches(k)
    yield
    // A blue-green gate beside the house, then plain boards.
    for (const [i, line] of boards.entries())
      along(k, line, 0.15, (w, j) =>
        k.box(
          0,
          0.9 + (j % 3) * 0.008,
          0,
          w - 0.012,
          1.84,
          0.04,
          (i ? ['matte:#a0957d', 'matte:#968b75'] : ['matte:#5b7b78', 'matte:#547370'])[j % 2]
        )
      )
    yield
    for (const line of iron)
      along(k, line, 5, (w) => {
        for (const y of [0.15, 1]) k.box(0, y, 0, w, 0.035, 0.03, iron_)
        for (let i = 0; i <= Math.round(w / 0.13); i++)
          k.box(i * 0.13 - w / 2, 0.55, 0, 0.018, 1.1, 0.018, iron_)
        for (const s of [-1, 1]) k.box((s * w) / 2, 0.6, 0, 0.05, 1.3, 0.05, iron_)
      })
    along(k, balustrade, 5, (w) => {
      const stone = 'stone:#efe6d2'
      k.box(0, 0.08, 0, w, 0.18, 0.3, stone)
      k.box(0, 0.74, 0, w + 0.06, 0.13, 0.32, stone)
      for (let i = 0; i < 4; i++) k.cyl((i - 1.5) * 0.25, 0.42, 0, 0.055, 0.09, 0.52, stone, 8)
      for (const s of [-1, 1]) k.box((s * w) / 2, 0.4, 0, 0.2, 0.8, 0.28, stone)
    })
    yield

    // Conical shrubs each side of the porch and mixed planting along the walls.
    for (const [u, v, size, tint] of [
      [8.3, 0.85, 1.5, '#48683f'],
      [12.8, 0.85, 1.4, '#48683f'],
      [3.4, 0.9, 0.8, '#6f8a4a'],
      [5.4, 0.8, 0.7, '#81934f'],
      [13.9, 0.8, 0.9, '#6d8a48'],
      [16.4, 0.8, 1.2, '#5f7e44'],
      [2.9, -17.75, 1.15, '#4b7038'],
      [-0.5, -17.7, 0.7, '#6d8a48'],
      [9.9, -19.2, 0.8, '#4b7038'],
      [18.7, -16.4, 1.2, '#6a8748'],
      [18.4, -11.9, 0.9, '#6a8748'],
      [18.5, -4.7, 0.8, '#5f7e44'],
    ] as [number, number, number, string][])
      shrub(k, ...villa(u, v), size, tint)
    yield
    palm(k, 7.3, -19.25, 0.4)
    palm(k, -1.4, -17.75, 1.9)
    bedding(k, villa, [0.1, -18.2, 2.2, -17.2], 20, '#df3b34')
    yield
    for (let i = 0; i < 12; i++) {
      const s = (i % 4) / 3,
        t = (Math.floor(i / 4) + 0.5) / 3
      const [x, z] = [-763.2 - 6.2 * s + 2.4 * t, -1188.4 - 3.8 * s - 3.4 * t]
      if (i % 3 === 1)
        for (let j = 0; j < 3; j++) {
          const [u, v] = [x + 0.3 * Math.cos(i + j * 2.1), z + 0.3 * Math.sin(i + j * 2.1)]
          rigid(k, k.ground(u, v), () =>
            clump(k, [u, -0.04, v], 0.72 + j * 0.08, 0.42, i % 2 ? '#a795b4' : '#9cb072', {
              spikes: j > 0,
              seed: i + j,
            })
          )
        }
      else shrub(k, x, z, 0.8 + (i % 4) * 0.14, ['#6b8747', '#7c8f55', '#587a42', '#8c9455'][i % 4])
    }
    yield
    for (const [x, z] of tables)
      terrain(k, () =>
        k.at(x, 0, z, 2.4, () => {
          const slate = 'matte:#5c5a56'
          k.box(0, 0.72, 0, 1.6, 0.05, 0.8, slate)
          for (const s of [-1, 1])
            for (const t of [-1, 1]) k.box(s * 0.72, 0.35, t * 0.34, 0.07, 0.72, 0.07, slate)
          // Four stacked chairs stand at one end.
          for (let i = 0; i < 4; i++) {
            k.box(1.25 + i * 0.03, 0.44 + i * 0.12, 0, 0.5, 0.05, 0.52, slate)
            k.box(1.5 + i * 0.05, 0.68 + i * 0.12, 0, 0.05, 0.44, 0.52, slate)
          }
          for (const s of [-1, 1])
            for (const t of [-1, 1]) k.box(1.25 + s * 0.21, 0.21, t * 0.23, 0.05, 0.44, 0.05, slate)
        })
      )
    for (const [[x, z], yaw] of benches) terrain(k, () => k.at(x, 0, z, yaw, () => bench(k, 'matte:#8b7860')))
    yield

    // Leaves gather under the limes and planes.
    terrain(k, () => {
      for (const line of [
        [
          [-798.9, -1166.6],
          [-793.6, -1157],
        ].reverse(),
        [
          [-789.1, -1163.5],
          [-795.3, -1152.5],
        ].reverse(),
        [
          [-784.5, -1168.4],
          [-776, -1168.1],
        ].reverse(),
      ] as Vec2[][])
        leafDrift(k, line, 1.8, -0.012, '#c9b27f')
    })
    yield

    // Car park off Storey's Way: tarmac bays each side of a clipped beech hedge.
    const lot = (s: number, S: number, o: number, O: number) =>
      pave(k, [park(s, o), park(S, o), park(S, O), park(s, O)], -0.022, tar)
    lot(7, 30.4, 1.7, 8.9)
    lot(8, 30.4, 10.35, 17.2)
    lot(6, 23.4, 19.9, 26.9)
    yield
    terrain(k, () => {
      for (const [from, n, o, O] of [
        [9, 8, 2.9, 7.5],
        [9, 8, 11.1, 15.7],
        [7, 6, 21.9, 26.5],
      ])
        for (let i = 0; i <= n; i++) {
          const [x, z] = park(from + i * 2.6, (o + O) / 2)
          k.at(x, 0, z, 1.1095, () => k.box(0, -0.014, 0, 0.1, 0.008, O - o, 'marking:#e9e7e0'))
        }
    })
    yield
    for (const line of beech) {
      hedge(k, line, 1.6, 1, '#a9aa66')
      yield
    }
    for (const [s, o, paint] of cars)
      parkedCar(k, {
        way: 'w139485559',
        segment: 0,
        centre: park(s, o),
        yaw: 1.1095,
        paint,
        scale: 1,
        height: 1,
      })
    yield
    along(k, mesh, 2.6, (w, _, last) => {
      const wire = 'metal:#5f6f64'
      for (const x of last ? [-w / 2, w / 2] : [-w / 2]) k.box(x, 0.9, 0, 0.06, 1.95, 0.06, wire)
      for (const y of [0.06, 0.6, 1.2, 1.78]) k.box(0, y, 0, w, 0.018, 0.018, wire)
      for (let i = 1; i < 6; i++) k.box((i * w) / 6 - w / 2, 0.92, 0, 0.012, 1.75, 0.012, wire)
    })
  },
  ribbon(k, f, i, s) {
    // The closed way round the court lies under its paving.
    if (f.id === plan.ways[2]) return
    const laid = f.id === plan.ways[1] && !i
    strip(k, s, -1, 1, laid ? 'flags:#c9c6bd' : gravel, laid ? -0.018 : -0.02)
    if (laid) return
    for (const side of [-1, 1]) {
      const [x, , z] = s.point(0.5, side * 1.3, 0)
      if (!onSweep(x, z)) strip(k, s, side * 1, side * 1.1, edging, -0.012)
    }
  },
  homes: { w155165983: gardenHouse },
}
export default place
