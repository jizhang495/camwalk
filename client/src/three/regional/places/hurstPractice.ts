import type { Feature, Vec2 } from '../../../geo'
import { opening, panel, type Opening } from '../../blocks/botolphMasonry'
import { rigid, type Kit } from '../../kit'
import type { Place } from '../placePainters'
import { cycleStand, pave } from '../placeParts'
import { band, deck, face, fronted, wall } from '../trumpingtonRowParts'
import { even, light, like, pale, steel } from '../unionRoadParts'
import { paintYard, stripe } from '../yardParts'
import { at, posts, stands, yard, yaw } from './plans/hurstPractice'

// Christie & Co, 20 February 2024. Projecting consulting room on the
// right and the lower, darker range facing the accessible forecourt.
// https://www.christie.com/news-resources/press-releases/hurst-park-dental-practice-cambridge-sold/
const black = 'matte:#242224'
const cream = 'render:#d8d2bd'
const buff = like('gault:#cda474:#bdab93:0.38')
const grey = like('gault:#b9a98b:#b4a68d:0.36')

function windowLight(k: Kit, h: Opening, apron = true) {
  light(k, h, { across: 1, frame: pale, glass: 'glass:#4a4138', sill: 'stone:#c0bba8' })
  if (apron) panel(k, h.x, (h.sill - 0.31) / 2, 0.019, h.w, 0.31 + h.sill, cream)
  // A partially lowered blind leaves a clear strip above the sill.
  if (h.w > 1) panel(k, h.x, h.head - 0.205, 0.018 - h.depth, h.w - 0.14, 0.266, 'matte:#817769')
}

function courtWall(k: Kit, w: number, step: number) {
  const door = opening(w - 0.647, 1.185, step, 2.239, 0.17)
  const windows = [
    opening(1.51, 0.464, 0.99, 2.069, 0.098),
    opening(3.91, 1.131, 0.696, 2.101, 0.106),
    opening(7.26, 1.013, 0.693, 2.133, 0.102),
  ]
  wall(k, [0, w], [-0.54, 2.932], grey, [...windows, door])
  for (const [i, h] of windows.entries()) windowLight(k, h, i !== 0)
  panel(k, 1.426, 0.392, 0.023, 0.29, 1.08, cream)
  panel(k, (7.76 + door.x - door.w / 2) / 2, 1.004, 0.025, door.x - door.w / 2 - 7.76, 2.478, cream)
  k.box(0.54, 0.892, 0.15, 0.43, 0.484, 0.296, 'enamel:#e9e1cd')
  k.cyl(0.54, 0.397, 0.105, 0.026, 0.026, 0.745, 'metal:#b6a688', 6)
  light(k, door, { across: 1, frame: steel, glass: 'glass:#1e2021' })
  const stile = door.x + 0.25
  k.box(stile, (door.head + step) / 2, -0.09, 0.062, door.head - step, 0.104, steel)
  k.box(stile - 0.074, 1.13, -0.054, 0.034, 0.54, 0.055, pale)
  panel(k, door.x + 0.416, 1.32, -0.127, 0.226, 1.34, 'glass:#627c78')
  k.box(door.x, step - 0.044, 0.042, 1.28, 0.108, 0.416, 'stone:#aca38f')
  // Thin white canopy under the open perimeter beam.
  k.box(w - 1.46, 2.287, 0.393, 2.82, 0.081, 1.026, pale)
  k.box(w / 2, 2.81, 0.34, w + 0.43, 0.168, 0.754, black)
  k.box(w / 2, 2.747, 0.691, w + 0.45, 0.214, 0.126, black)
  for (const u of even(-0.1, w + 0.07, 6)) k.box(u, 2.559, 0.311, 0.097, 0.239, 0.728, 'matte:#454243')
}

function wing(k: Kit, w: number) {
  const lights = [opening(w * 0.445, 1.11, 0.71, 2.17, 0.119), opening(w - 0.946, 1.25, 0.697, 2.175, 0.114)]
  wall(k, [0, w], [-0.54, 2.96], buff, lights)
  for (const h of lights) windowLight(k, h)
  band(k, [-0.045, w + 0.13], [2.816, 3.015], 1.018, black)
  band(k, [0.44, w + 0.12], [2.731, 2.824], 0.971, 'matte:#bcb199')
  band(k, [-0.029, w + 0.157], [2.591, 2.844], 1.035, black, -0.904)
  for (const x of [0.422, 4.724, w - 0.52]) k.box(x, 2.593, 0.433, 0.116, 0.316, 0.981, 'matte:#383337')
  k.cyl(5.28, 1.36, 0.069, 0.051, 0.051, 2.904, 'metal:#4a4541', 6)
}

function roadside(k: Kit, w: number) {
  const slits = [opening(w - 1.788, 0.358, 0.423, 2.124, 0.109), opening(w - 0.33, 0.255, 0.408, 2.13, 0.11)]
  wall(k, [0, w], [-0.548, 2.98], buff, slits)
  for (const h of slits) {
    windowLight(k, h, false)
    panel(k, h.x, 2.515, 0.034, h.w, 0.798, black)
  }
  band(k, [-0.136, w + 0.212], [2.89, 3.037], 0.1, black)
  k.box(1.71, 1.974, 0.037, 1.607, 0.163, 0.063, 'matte:#363533')
  k.sign(1.71, 1.974, 0.073, 1.57, 0.137, 'HURST PARK DENTAL PRACTICE', '#373635', '#cbc5b2', 0, {
    tracking: 0.03,
  })
  k.sign(0.609, 1.974, 0.047, 0.209, 0.166, '2A', '#524e43', '#dedbcc')
  for (const x of [0.818, w - 1.071]) {
    k.box(x, 2.673, 0.07, 0.188, 0.226, 0.144, pale)
    k.box(x, 2.631, 0.152, 0.146, 0.115, 0.058, 'matte:#444e5c')
  }
}

function clinic(k: Kit, site: Feature) {
  fronted(k, site, 7, (r, grade) => {
    courtWall(k, r[0][0], grade(r[0][0] - 0.73) + 0.071)
    face(k, r[0], r[1], (w) => wing(k, w))
    face(k, r[1], r[2], (w) => roadside(k, w))
    for (let i = 2; i < 7; i++)
      face(k, r[i], r[i + 1], (w) => {
        const n = i === 3 ? 0 : Math.floor(w / 3.1)
        const lights = even(0.26, w - 0.26, n).map((x, j) =>
          opening(x, j % 3 === 1 ? 0.724 : 1.27, 0.879, 2.11, 0.109)
        )
        wall(k, [0, w], [-0.496, 2.946], i === 2 ? buff : grey, lights)
        for (const h of lights)
          light(k, h, { across: 1, frame: pale, glass: 'glass:#58605d', sill: 'stone:#b5aca0' })
        band(k, [-0.05, w + 0.05], [2.79, 2.973], 0.09, black)
      })
    deck(k, r, 2.913)
    // Plant visible behind the black lip over the left range.
    k.box(5.14, 3.194, -1.83, 0.769, 0.57, 0.49, 'enamel:#c4bfb1')
    for (const u of even(4.794, 5.484, 5)) k.box(u, 3.197, -1.57, 0.104, 0.37, 0.058, 'metal:#848682')
  })
}

// Short stainless posts with sloping tops. The outer face reflects
// light from the approach.
function bollard(k: Kit) {
  const point = (i: number, top: boolean): [number, number, number] => {
    const x = 0.08 * Math.cos((i * Math.PI) / 5),
      z = 0.08 * Math.sin((i * Math.PI) / 5)
    return [x, top ? 0.811 - 0.76 * z : -0.071, z]
  }
  for (let i = 0; i < 10; i++) {
    const a = point(i, false),
      b = point(i + 1, false),
      c = point(i + 1, true),
      d = point(i, true)
    k.tri(a, d, c, steel)
    k.tri(a, c, b, steel)
    k.tri([0, 0.811, 0], c, d, 'metal:#b4b9be')
  }
}

// The paving widens at the cycle racks and runs flush under the
// chamfered steel bollards. Leave a clear run to the front door.
function* grounds(k: Kit) {
  const lay = (points: Vec2[], height: number, finish: string) =>
    pave(
      k,
      points.map((p) => at(...p)),
      height,
      finish
    )
  lay(
    [
      [-1.68, -0.26],
      [10.46, -0.26],
      [10.51, 7.83],
      [16.91, 7.87],
      [16.82, 11.79],
      [16.22, 12.18],
      [-1.64, 12.42],
    ],
    -0.025,
    'asphalt:#827c76'
  )
  lay(
    [
      [0, -0.097],
      [10.46, -0.094],
      [10.487, 7.91],
      [16.74, 7.89],
      [16.77, 10.18],
      [6.29, 10.27],
      [7.35, 1.13],
      [-0.053, 1.039],
    ],
    -0.017,
    'flags:#b6a992'
  )
  // The faded pavement marking at the sole accessible bay.
  const line = (a: Vec2, b: Vec2) => {
    stripe(k, [at(...a), at(...b)], [0, Math.hypot(b[0] - a[0], b[1] - a[1])], 0, {
      wide: 0.063,
      y: -0.009,
      finish: 'marking:#beb8ac',
    })
  }
  const hand: Vec2[] = [
    [5.33, 6.82],
    [5.39, 7.24],
    [5.71, 7.24],
    [5.87, 7.56],
    [5.943, 7.5],
  ]
  for (let i = 1; i < hand.length; i++) line(hand[i - 1], hand[i])
  line([5.34, 6.976], [5.63, 6.976])
  const rim = (i: number): Vec2 => [
    5.294 + 0.318 * Math.cos(4.22 - i * 0.358),
    7.36 + 0.318 * Math.sin(4.22 - i * 0.358),
  ]
  for (let i = 1; i <= 13; i++) line(rim(i - 1), rim(i))
  line([5.267, 6.684], [5.399, 6.688])
  line([5.267, 6.741], [5.399, 6.745])
  yield* paintYard(k, yard)
  const stand = ([x, z]: Vec2, paint: () => void) => rigid(k, k.ground(x, z), () => k.at(x, 0, z, yaw, paint))
  for (const p of posts) stand(p, () => bollard(k))
  for (const p of stands)
    stand(p, () => {
      cycleStand(k, 0, 0, steel)
      const ring = (i: number): [number, number, number] => [
        0,
        0.565 + 0.196 * Math.cos((i * Math.PI) / 6),
        0.196 * Math.sin((i * Math.PI) / 6),
      ]
      for (let i = 1; i <= 12; i++) k.rod(...ring(i - 1), ...ring(i), 0.021, steel, 5)
    })
}

export default { homes: { w45827327: clinic }, paint: grounds } satisfies Place
