import { terrainHeight } from '@camwalk/shared'
import type { Feature } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, type Kit } from '../../kit'
import { windowGlass } from '../../wallPanel'
import { gardenDoors } from '../gardenDoors'
import { bar, casement, paintWall, type Hole } from '../homeFronts'
import { coat, panel, type Coat, type Point } from '../homeFinish'
import { solar } from '../janesCourt'
import type { Place } from '../placePainters'
import { along, gardenWall, gravelUV, houseDoor, lampColumn, pave, sheet } from '../placeParts'
import { paintYard } from '../yardParts'
import {
  columns,
  conservatory,
  corner,
  depth,
  extension,
  gardenFront,
  gardens,
  gate,
  gravel,
  lamp,
  rim,
  porch,
  rearGable,
  rows,
  screen,
  seating,
  slide,
  solarPair,
  store,
  stulp,
  turning,
  type Terrace,
} from './plans/sladwellClose'

const cream = '#e5e2d8',
  brown = '#54382c'
const finishes = ['gault:#a77751:#945537:0.37', 'gault:#b5865f:#8f5e42:0.34', 'gault:#a9775b:#87593e:0.42']
const paints = ['#eeebe1', '#45605c', '#3d5360', '#6d4734', '#e2e0da']

function light(x: number, w: number, low: number, top: number, lights = 1): Hole {
  return { kind: 'window', x, w, low, top, deep: 0.114, lights }
}

function facade(
  k: Kit,
  width: number,
  eaves: number,
  stock: Coat,
  panes: Hole[],
  seed: number,
  door?: number,
  frame = cream,
  rear = false,
  sill = 0.136
) {
  const holes = panes.slice()
  if (door !== undefined)
    holes.push({ kind: 'door', x: door, w: 1.046, low: sill, top: sill + 2.09, deep: 0.131, lights: 0 })
  paintWall(k, {
    w: width,
    base: -0.58,
    tops: [
      [0, eaves],
      [width, eaves],
    ],
    holes,
    paint: () => stock,
    sills: rear ? 'plain' : 'street',
  })
  for (const { x, w, low, top, deep, lights } of panes) {
    const z = -deep
    casement(k, x, low, w, top - low, z, lights, 'plain', frame, seed)
    if (lights === 1 && !rear) bar(k, x, top - 0.272, z + 0.032, w - 0.094, 0.058, 0.061, frame)
    k.box(x, low - 0.034, -0.016, w + 0.077, 0.068, 0.201, frame)
  }
  if (door !== undefined) {
    // Set the front of the doorstep into its own bed. Ground falls
    // away below the adjoining houses on each level roof run.
    k.box(door, sill - 0.29, 0.103, 1.083, 0.34, 0.449, 'stone:#8b7d71')
    k.at(0, 0, -0.126, 0, () =>
      houseDoor(k, door, sill, rear ? cream : frame === brown ? '#4b3427' : paints[seed % paints.length], frame)
    )
  }
}

// The widened first house has the old bond joint still visible. Its
// white canopy bows across the front and has slender posts well outside
// the frame of the six-light door.
function portico(k: Kit, row: Terrace, stock: Coat, span: number) {
  const ext = coat('gault:#925f4e:#683f34:0.37')
  k.at(0, 0, 0.15, 0, () =>
    facade(
      k,
      extension,
      row.eaves,
      ext,
      [light(2.791, 1.169, 1.135, 2.352), light(2.257, 1.767, 3.565, 4.635, 0)],
      4
    )
  )
  bar(k, 1.932, 4.1, 0.071, 0.064, 1.005, 0.064, cream)
  k.at(extension, 0, 0.15, Math.PI / 2, () => panel(k, 0, 0.15, -0.58, row.eaves, 0, ext))
  k.at(extension, 0, 0, 0, () => {
    const panes = [2.329, 6.827].flatMap((x) => [light(x, 1.247, 1.122, 2.336), light(x, 1.248, 3.563, 4.594)])
    facade(k, span - extension, row.eaves, stock, panes, 11)
  })

  const door = 8.88,
    white = '#f4f0e8'
  k.box(door, 1.267, 0.031, 1.297, 2.309, 0.103, white)
  k.box(door, 1.26, 0.092, 0.944, 2.122, 0.043, cream)
  windowGlass(k, door, 1.621, 0.12, 0.448, 0.713, 17)
  for (const x of [-0.231, 0, 0.231]) bar(k, door + x, 1.621, 0.139, 0.032, 0.767, 0.032, white)
  for (let j = 0; j < 4; j++) bar(k, door, 1.257 + j * 0.244, 0.139, 0.479, 0.032, 0.032, white)
  k.box(door, 0.641, 0.123, 0.59, 0.462, 0.036, white)
  k.box(door, 1.047, 0.147, 0.296, 0.056, 0.027, 'metal:#977848')
  k.box(door - 0.856, 2.188, 0.09, 0.171, 0.309, 0.132, 'metal:#3f352f')
  k.box(door - 0.856, 2.19, 0.169, 0.14, 0.189, 0.047, 'glass:#dcd9c5')
  k.box(door - 0.412, 1.108, 0.15, 0.054, 0.236, 0.064, 'metal:#70604d')
  k.box(door, 0.085, 0.229, 1.374, 0.287, 0.516, 'stone:#968272')
  for (const x of columns) k.box(x, 1.23, 1.061, 0.081, 2.787, 0.081, white)

  const arch = (j: number): Point => {
    const t = j / 5
    return [9.099 + 1.337 * t, 3.137 - 0.481 * t * t, 1.168]
  }
  k.box(9.099, 2.608, 0.567, 2.744, 0.139, 1.198, white)
  for (let j = -5; j < 5; j++) {
    const [a, y, z] = arch(j),
      [b, h] = arch(j + 1)
    sheet(
      k,
      [
        [a, 2.65, z],
        [b, 2.65, z],
        [b, h, z],
        [a, y, z],
      ],
      cream
    )
    sheet(
      k,
      [
        [a, y, z],
        [b, h, z],
        [b, h, -0.033],
        [a, y, -0.033],
      ],
      'zinc:#aca69b'
    )
    k.rod(a, y, z, b, h, z, 0.035, white, 5)
    if (j > -5) k.box(a, (y + 2.65) / 2, z, 0.013, y - 2.65, 0.022, white)
  }
}

// The two entrance projections at the road turn are quite different.
// The tiled lean-to spans one house. The next door is visible through
// an open brick porch with its own small timber gable.
function utility(k: Kit, row: Terrace, stock: Coat) {
  const { width: w, out: d } = store
  facade(
    k,
    row.homes[0].span,
    row.eaves,
    stock,
    [light(2.406, 1.132, 3.478, 4.607), light(6.672, 1.694, 3.468, 4.623, 2)],
    2
  )
  k.at(0, 0, d, 0, () =>
    facade(
      k,
      w,
      2.389,
      stock,
      [light(1.089, 0.801, 1.236, 2.206, 0), light(6.1, 1.287, 1.125, 2.203, 2)],
      0,
      row.homes[0].door
    )
  )
  k.at(w, 0, d, Math.PI / 2, () =>
    paintWall(k, {
      w: d,
      base: -0.58,
      tops: [
        [0, 2.389],
        [d, 3.374],
      ],
      paint: () => stock,
    })
  )
  sheet(
    k,
    [
      [-0.04, 2.341, d + 0.141],
      [w + 0.087, 2.341, d + 0.141],
      [w + 0.087, 3.374, 0],
      [-0.04, 3.374, 0],
    ],
    'pantile:#6c5844'
  )
  k.box(w / 2, 2.343, d + 0.157, w + 0.189, 0.124, 0.108, 'metal:#4a413a')
  // Two flush rooflights above the hall and sitting room.
  const angle = Math.atan2(3.374 - 2.341, d + 0.141),
    z = 1.159
  const y = 3.374 - z * Math.tan(angle)
  for (const x of [3.42, 6.197]) {
    k.box(x, y + 0.038, z, 0.924, 0.063, 1.119, 'metal:#554c46', angle)
    k.box(x, y + 0.078, z, 0.837, 0.022, 1.012, 'glass:#758186', angle)
  }
}

function timberGable(k: Kit) {
  const { left, right, out, pier } = porch,
    centre = (left + right) / 2
  const w = right - left,
    stock = 'brick:#9d6c4d'
  for (const side of [-1, 1]) {
    const x = centre + (side * (w - pier)) / 2
    k.box(x, 0.361, out / 2, pier, 1.041, out, stock)
    k.box(x, 0.883, out / 2, pier + 0.064, 0.081, out + 0.036, 'stone:#bfa681')
    for (const z of [0.172, out - 0.168]) k.box(x, 1.586, z, pier, 1.387, 0.343, stock)
    const z = out + 0.178,
      eave = centre + side * (w / 2 + 0.144)
    const face: Point[] = [
      [eave, 2.319, z],
      [eave, 2.319, -0.055],
      [centre, 3.427, -0.055],
      [centre, 3.427, z],
    ]
    sheet(k, side > 0 ? face : face.reverse(), 'pantile:#645044')
    k.rod(eave, 2.287, z, centre, 3.384, z, 0.069, brown, 4)
    k.box(eave, 2.251, out / 2, 0.099, 0.086, out + 0.386, 'metal:#5d554b')
  }
  k.box(centre, 2.259, out / 2, w, 0.124, out, brown)
  sheet(
    k,
    [
      [left, 2.295, out],
      [right, 2.295, out],
      [centre, 3.296, out],
    ],
    'wood:#49372a'
  )
  for (let i = 1; i <= 5; i++)
    k.box(centre, 2.31 + i * 0.15, out + 0.014, w * (1 - i / 6.4), 0.02, 0.033, 'wood:#302723')
  k.box(centre, 1.983, 1.352, 0.088, 0.46, 0.081, 'metal:#40332b')
  k.box(centre, 1.817, 1.352, 0.157, 0.167, 0.155, 'glass:#b79d70')
  k.cyl(right - 0.044, 0.939, out + 0.043, 0.044, 0.044, 2.552, cream, 6)
}

function front(k: Kit, row: Terrace, home: Terrace['homes'][number], stock: Coat, seed: number) {
  const { span: w, door, x } = home
  if (row === turning && x === 0) return portico(k, row, stock, w)
  if (row === corner && x === 0) return utility(k, row, stock)
  if (row === corner) {
    k.at(x, 0, 0, 0, () =>
      facade(
        k,
        w,
        row.eaves,
        stock,
        [
          light(1.083, 0.709, 1.684, 2.203, 0),
          light(6.698, 1.216, 0.891, 2.176, 2),
          light(2.392, 1.084, 3.553, 4.603, 2),
          light(7.148, 1.748, 3.467, 4.547, 2),
        ],
        7,
        door,
        brown
      )
    )
    // The tall casement has its vertical blinds closed in the corner view.
    for (const side of [-1, 1])
      for (let i = -2; i <= 2; i++)
        k.box(x + 6.698 + side * 0.283 + i * 0.099, 1.53, -0.085, 0.084, 1.124, 0.018, '#b7ac92')
    return timberGable(k)
  }
  k.at(x, 0, 0, 0, () => {
    const left = door < 3.7 ? 1.027 : 1.836,
      right = w - 1.621
    const frame = seed % 11 === 6 ? brown : cream
    facade(
      k,
      w,
      row.eaves,
      stock,
      [
        light(left, door < 3.7 ? 0.798 : 1.248, 1.047, 2.211, seed % 3 === 1 ? 2 : 1),
        light(right, 1.365, 1.018, 2.235),
        light(2.235, 1.215, 3.473, 4.587),
        light(right, seed % 2 ? 1.677 : 1.261, 3.463, 4.568, seed % 2 ? 2 : 1),
      ],
      seed,
      door,
      frame,
      false,
      row === turning ? 0.286 : 0.143
    )
    const colour = seed % 3 === 2 ? 'metal:#575450' : 'metal:#868277'
    k.box(door, row === turning ? 2.519 : 2.377, 0.412, 1.762, 0.131, 0.927, colour)
    for (const side of [-1, 1])
      k.rod(door + side * 0.648, 1.95, 0.023, door + side * 0.648, 2.34, 0.562, 0.045, frame, 4)
  })
}

// The cover and floor plan of No. 4 distinguish a full-width glazed
// dining room, two bedrooms beneath a cross gable and a shorter return
// over the bathroom. The closed garden doors keep the house private.
function gardenGable(k: Kit) {
  const { upper, right, back } = rearGable
  const w = right - upper,
    d = -back - depth,
    eaves = 4.823,
    ridge = 6.453
  const stock = coat('brick:#ae5f46:#6d4131:0.37'),
    frame = 'metal:#383c3e'
  k.at(right, 0, back, Math.PI, () => {
    const base = 2.85,
      bath = 2.327
    const opening = light(4.046, 5.953, 0.121, 2.181, 5)
    paintWall(k, {
      w: right,
      base: -0.58,
      tops: [
        [0, base],
        [right, base],
      ],
      holes: [opening],
      paint: () => stock,
    })
    const { x } = opening
    gardenDoors(k, opening, frame)
    k.box(x, 0.072, 0.061, opening.w + 0.136, 0.126, 0.331, 'stone:#9a9793')
    k.box(4.084, 2.792, 0.182, 7.57, 0.344, 0.578, frame)
    k.box(4.084, 2.968, 0.182, 7.612, 0.046, 0.644, 'zinc:#6a6d70')
    for (const x of [0.519, 7.56]) k.cyl(x, 1.251, 0.097, 0.044, 0.044, 2.859, frame, 7)

    const holes = [light(1.351, 1.134, 3.561, 4.598, 2), light(4.377, 1.109, 3.563, 4.602, 2)]
    paintWall(k, {
      w,
      base,
      tops: [
        [0, eaves],
        [w / 2, ridge],
        [w, eaves],
      ],
      holes,
      paint: () => stock,
    })
    for (const h of holes) casement(k, h.x, h.low, h.w, h.top - h.low, -h.deep, h.lights, 'plain', cream, 6)
    k.at(w, 0, -bath, 0, () => {
      const pane = light(1.028, 1.346, 3.422, 4.49, 2)
      paintWall(k, {
        w: upper,
        base,
        tops: [
          [0, eaves],
          [upper, eaves],
        ],
        holes: [pane],
        paint: () => stock,
      })
      casement(k, pane.x, pane.low, pane.w, pane.top - pane.low, -pane.deep, 2, 'plain', cream, 37)
      sheet(
        k,
        [
          [0, eaves, 0.16],
          [upper + 0.11, eaves, 0.16],
          [upper + 0.11, eaves + 0.356, bath - d - 0.609],
          [0, eaves + 0.356, bath - d - 0.609],
        ],
        'pantile:#705848'
      )
      k.box(upper / 2, eaves - 0.028, 0.165, upper + 0.275, 0.146, 0.146, frame)
    })
    k.at(right, 0, 0, Math.PI / 2, () => {
      panel(k, 0, d, -0.58, base, 0, stock)
      panel(k, bath, d, base, eaves, 0, stock)
    })
    k.box(w + upper / 2, base - 0.014, -bath / 2, upper + 0.035, 0.124, bath, 'zinc:#706759')
    k.cyl(7.525, 4.192, -0.642, 0.091, 0.091, 2.767, 'metal:#373b3c', 8)
    k.cyl(7.525, 5.59, -0.642, 0.149, 0.19, 0.069, 'metal:#484543', 8)
    for (const s of [-1, 1]) {
      const x = s < 0 ? 0 : w
      k.at(x, 0, s < 0 ? -d : 0, (s * Math.PI) / 2, () =>
        panel(k, 0, s < 0 ? d : bath, s < 0 ? -0.58 : base, eaves, 0, stock)
      )
      const edge = x + s * 0.11
      const plane: Point[] = [
        [edge, eaves - 0.063, 0.157],
        [edge, eaves - 0.063, -d - 0.247],
        [w / 2, ridge, -d - 2.97],
        [w / 2, ridge, 0.157],
      ]
      sheet(k, s > 0 ? plane : plane.reverse(), 'pantile:#77634c')
      k.rod(edge, eaves - 0.117, 0.149, w / 2, ridge - 0.05, 0.149, 0.081, cream, 4)
    }
    k.rod(w / 2, ridge, 0.157, w / 2, ridge, -d - 2.79, 0.074, '#6a5240', 6)
  })
}

function rear(k: Kit, row: Terrace, home: Terrace['homes'][number], stock: Coat, seed: number) {
  const { x, span: w } = home
  if (row === corner && x === 0) {
    k.at(w, 0, -depth, Math.PI, () => panel(k, 0, w - rearGable.right, -0.58, row.eaves, 0, stock))
    return gardenGable(k)
  }
  k.at(x + w, 0, -depth, Math.PI, () => {
    if (row === turning && x === 0) {
      // French doors on the garden side. The short conservatory has
      // glazing on one return and a solid wall on the party side.
      return facade(
        k,
        w,
        row.eaves,
        stock,
        [
          light(1.702, 1.135, 3.45, 4.52),
          light(4.651, 1.028, 3.476, 4.52),
          light(7.643, 0.546, 3.796, 4.52),
          light(9.436, 0.992, 3.469, 4.52),
          light(11.544, 0.557, 3.761, 4.52),
          light(7.02, 1.395, 0.125, 2.253, 2),
          light(10.517, 2.836, 0.125, 2.253, 4),
        ],
        seed,
        undefined,
        cream,
        true
      )
    }
    // Both neighbours appear above the fences in the garden view.
    const upper =
      row === corner
        ? [
            light(2.133, 1.171, 3.526, 4.492, 2),
            light(4.653, 1.197, 3.521, 4.465, 2),
            light(6.981, 0.61, 3.9, 4.52, 0),
          ]
        : row === solarPair
          ? [
              light(2.119, 1.297, 3.424, 4.551, 2),
              light(4.938, 1.292, 3.416, 4.536, 2),
              light(7.48, 0.613, 3.889, 4.569, 0),
            ]
          : [light(1.939, 1.43, 3.49, 4.57, 2), light(w - 2.15, 1.213, 3.482, 4.57, 2)]
    facade(
      k,
      w,
      row.eaves,
      stock,
      [...upper, light(w - 1.877, 1.573, 1.127, 2.247, 2), light(1.547, 0.922, 1.343, 2.186)],
      seed,
      0.442 * w,
      cream,
      true,
      row === turning ? 0.286 : 0.136
    )
  })
  if (row !== turning || x !== 0) return
  const { left, right, back } = conservatory,
    a = right - left,
    d = -depth - back
  sheet(
    k,
    [
      [right, 2.313, back - 0.077],
      [left, 2.313, back - 0.077],
      [left, 2.987, -depth],
      [right, 2.987, -depth],
    ],
    'zinc:#88877c'
  )
  k.at(right, 0, -depth, Math.PI / 2, () =>
    paintWall(k, {
      w: d,
      base: -0.58,
      tops: [
        [0, 2.987],
        [d, 2.313],
      ],
      paint: () => stock,
    })
  )
  k.at(left, 0, back, -Math.PI / 2, () => {
    k.box(d / 2, 0.182, -0.048, d, 0.97, 0.112, 'brick:#97654b')
    casement(k, d / 2, 0.663, d, 1.637, 0, 3, 'top', cream, 4)
    sheet(
      k,
      [
        [0, 2.299, 0],
        [d, 2.299, 0],
        [d, 2.987, 0],
      ],
      cream
    )
  })
  k.at(right, 0, back, Math.PI, () => {
    for (const end of [0, a - 1.4]) {
      k.box(end + 0.7, 0.182, -0.048, 1.4, 0.97, 0.112, 'brick:#97654b')
      casement(k, end + 0.7, 0.663, 1.4, 1.637, 0, 2, 'top', cream, 4)
    }
    casement(k, a / 2, 0.119, a - 2.8, 2.188, 0, 2, 'plain', cream, 3)
    k.box(a / 2, 0.015, 0, a - 2.8, 0.214, 0.126, 'stone:#8e8176')
  })
}

// Only the visible wedge reaches above the adjoining roof. With a common
// pitch the valley lies halfway between the two parallel ridges.
function endWall(k: Kit, row: Terrace, stock: Coat, side: number, outer: boolean) {
  const { eaves, ridge, width } = row,
    half = depth / 2
  const slope = (ridge - eaves) / half
  k.at(side < 0 ? 0 : width, 0, side < 0 ? -depth : 0, (side * Math.PI) / 2, () => {
    if (!outer) {
      const step = 2.612,
        valley = half + step / 2
      paintWall(k, {
        w: step,
        base: -0.58,
        tops: [
          [0, eaves],
          [step, eaves + slope * step],
        ],
        paint: () => stock,
      })
      sheet(
        k,
        [
          [step, eaves, 0],
          [valley, ridge - (slope * step) / 2, 0],
          [half, ridge, 0],
          [step, eaves + slope * step, 0],
        ],
        stock.tint
      )
      return
    }
    const long = depth + (row === turning && side < 0 ? 0.15 : 0)
    const holes = row === turning && side < 0 ? [light(3.253, 0.771, 3.598, 4.596)] : []
    paintWall(k, {
      w: long,
      base: -0.58,
      tops: [
        [0, eaves],
        [half, ridge],
        [long, eaves],
      ],
      holes,
      paint: () => stock,
    })
    for (const h of holes) casement(k, h.x, h.low, h.w, h.top - h.low, -h.deep, 1, 'top', cream)
    for (const x of [-0.246, depth + 0.246])
      k.rod(x, eaves - 0.216, 0.104, half, ridge - 0.068, 0.104, 0.076, cream, 4)
  })
}

function roof(k: Kit, row: Terrace, left: boolean, right: boolean) {
  const { eaves, ridge, width } = row
  const a = left ? -0.11 : 0,
    b = width + (right ? 0.11 : 0)
  const h = eaves - ((ridge - eaves) * 0.246) / (depth / 2)
  const tint = row === turning ? 'pantile:#514a3c' : row === stulp ? 'pantile:#6e5745' : 'pantile:#81674d'
  const gutter = row === corner ? '#625649' : cream
  for (const rear of [false, true]) {
    const z = rear ? -depth - 0.246 : 0.246,
      s = rear ? -1 : 1
    const l = rear ? b : a,
      r = rear ? a : b
    const face: Point[] = [
      [l, h, z],
      [r, h, z],
      [r, ridge, -depth / 2],
      [l, ridge, -depth / 2],
    ]
    sheet(k, face, tint)
    if (!rear && row === solarPair) solar(k, face, [0.572, 0.914, 0.104, 0.892], 5, 2)
    k.box((a + b) / 2, h - 0.066, z, b - a, 0.133, 0.052, cream)
    k.box((a + b) / 2, h - 0.124, z - 0.135 * s, b - a, 0.028, 0.269, cream)
    k.box((a + b) / 2, h - 0.007, z + 0.064 * s, b - a, 0.074, 0.089, gutter)
  }
  k.rod(a, ridge + 0.009, -depth / 2, b, ridge + 0.009, -depth / 2, 0.087, '#67533e', 6)
  for (const { x, span } of row.homes) {
    const first = row === turning && x === 0
    const centre = first
      ? 9.005
      : x + span * (row === corner && x > 0 ? 0.565 : row === solarPair ? 0.469 : 0.546)
    const high = first ? 7.948 : ridge + 0.891
    k.box(centre, (high + ridge - 0.336) / 2, -depth / 2, 0.618, high - ridge + 0.336, 0.606, 'brick:#92674b')
    k.box(centre, high - 0.052, -depth / 2, 0.714, 0.104, 0.707, '#705845')
  }
  for (const x of row.homes.map((h) => h.x + h.span - 0.17)) {
    const start = row === corner && x < store.width ? 3.274 : -0.262
    k.cyl(x, (eaves - 0.217 + start) / 2, 0.067, 0.048, 0.048, eaves - 0.217 - start, cream, 7)
    k.rod(x, eaves - 0.393, 0.07, x, h - 0.049, 0.294, 0.052, cream, 7)
  }
}

function draw(run: Terrace[]) {
  return (k: Kit, site: Feature) => {
    // Share one level at each step. The three adjoining survey ridges
    // differ by less than 8 cm even with the fall across the close.
    const [x, z] = run.at(-1)!.origin
    const lift = k.scope === 'building' ? 0 : terrainHeight(x, z) - foundationLevel(site)
    for (const [j, row] of run.entries())
      k.at(row.origin[0], lift, row.origin[1], row.yaw, () => {
        const left = j === 0,
          right = j === run.length - 1
        const walls = row.homes.map((_, i) =>
          coat(row === turning && i === 0 ? 'gault:#946342:#753f2d:0.42' : finishes[(i + j) % finishes.length])
        )
        for (const [i, home] of row.homes.entries()) {
          const seed = (i + 6 * j + Math.round(row.width)) % 23
          front(k, row, home, walls[i], seed)
          rear(k, row, home, walls[i], seed + 17)
        }
        endWall(k, row, walls[0], -1, left)
        endWall(k, row, walls.at(-1)!, 1, right)
        roof(k, row, left, right)
      })
  }
}

// The low outdoor seats and timber counter are on the pale paving.
function terraceFurniture(k: Kit) {
  const rattan = 'wood:#514a43',
    grey = '#a7a29b'
  for (const [i, { u, v, w, d, h }] of seating.entries()) {
    const [x, z] = corner.at(u, v)
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, corner.yaw, () => {
        if (i === 3) {
          k.box(0, h / 2, 0, w, h, d, 'wood:#9b805c')
          k.box(0, h, 0, w + 0.04, 0.069, d + 0.086, 'stone:#b3ad98')
          k.box(0, h / 2, -d / 2, w, h, 0.041, 'stone:#a19d8e')
          for (let j = 1; j <= 5; j++) k.box(w / 2, j * 0.145, 0, 0.018, 0.023, d, 'wood:#644e37')
          k.box(0, h + 0.085, -0.675, w - 0.166, 0.166, 0.758, 'metal:#373438')
          k.rod(-0.309, h + 0.14, -0.675, 0.309, h + 0.14, -0.675, 0.217, 'metal:#575b62', 8)
        } else if (i === 2) {
          for (const side of [-1, 1]) k.box(side * w * 0.404, h / 2, 0, 0.209, h, d, rattan)
          k.box(0, h, 0, w, 0.049, d, 'metal:#4f5053')
        } else {
          k.box(0, 0.199, 0, w, 0.333, d, rattan)
          k.box(0, 0.402, 0, w - 0.124, 0.102, d - 0.073, grey)
          if (i === 4) {
            k.box(-w / 2, h / 2, 0, 0.096, h, d, rattan)
            k.box(-0.24, h - 0.089, 0, 0.178, 0.357, 0.725, grey)
            return
          }
          const side = i === 0 ? -1 : 1
          k.box(0, h / 2, side * (d / 2 - 0.046), w, h, 0.102, rattan)
          for (const sign of [-1, 1]) k.box(sign * (w / 2 - 0.054), 0.423, 0, 0.125, 0.429, d, rattan)
          for (const sign of [-1, 1])
            k.box(sign * w * 0.221, h - 0.089, side * 0.244, w * 0.424, 0.302, 0.149, grey)
        }
      })
    )
  }
}

// The small green slide crosses the left edge of the garden photograph.
function gardenSlide(k: Kit) {
  const {
      at: [x, z],
      yaw,
    } = slide,
    leaf = '#a7c735',
    rail = '#4caa82'
  const profile = [
    [-1.226, 0.107],
    [-0.942, 0.174],
    [-0.784, 0.262],
    [0.154, 1.187],
    [0.408, 1.372],
    [0.58, 1.401],
  ]
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, yaw, () => {
      for (let i = 1; i < profile.length; i++) {
        const [a, y] = profile[i - 1],
          [b, t] = profile[i]
        sheet(
          k,
          [
            [a, y, -0.242],
            [a, y, 0.242],
            [b, t, 0.242],
            [b, t, -0.242],
          ],
          leaf
        )
        for (const side of [-1, 1]) {
          const e = side * 0.241
          const face: Point[] = [
            [a, y - 0.029, e],
            [b, t - 0.029, e],
            [b, t + 0.084, e],
            [a, y + 0.084, e],
          ]
          sheet(k, side > 0 ? face : face.reverse(), leaf)
          k.rod(a, y + 0.078, e, b, t + 0.078, e, 0.036, leaf, 5)
        }
      }
      for (const side of [-1, 1]) {
        const e = side * 0.215
        k.rod(0.601, 1.413, e, 1.217, -0.045, e, 0.043, rail, 6)
        k.rod(0.183, 1.278, e, 0.457, 0.004, e, 0.034, rail, 6)
        for (const [a, y, b, t] of [
          [0.231, 1.333, 0.378, 1.761],
          [0.378, 1.761, 0.556, 1.761],
          [0.556, 1.761, 0.601, 1.413],
        ])
          k.rod(a, y, e, b, t, e, 0.028, rail, 6)
      }
      for (let i = 1; i < 5; i++) k.box(1.211 - i * 0.124, i * 0.286, 0, 0.124, 0.044, 0.497, rail)
    })
  )
}

function boundary(k: Kit) {
  for (const line of gardenFront) {
    gardenWall(k, line, 0.618, 'brick:#ae7751', 'stone:#b39a81', 0.22)
    along(k, line, 2.039, (length, _, last) => {
      for (const x of last ? [-length / 2, length / 2] : [-length / 2])
        k.box(x, 0.36, 0, 0.226, 0.837, 0.319, 'brick:#976846')
      k.box(0, 0.371, 0.116, 0.343, 0.331, 0.036, '#dfd9c2')
      k.box(0, 0.371, 0.14, 0.26, 0.253, 0.016, '#685a40')
      for (const s of [-1, 1])
        k.rod(-0.124, 0.371 + 0.129 * s, 0.155, 0.124, 0.371 - 0.129 * s, 0.155, 0.027, cream, 4)
    })
  }
  along(k, gate, 2, (w) => {
    for (let i = 0; i <= 7; i++) k.box(w * (i / 7 - 0.5), 0.366, 0, 0.024, 0.712, 0.027, 'metal:#4b4034')
    for (const y of [0.069, 0.655]) k.box(0, y, 0, w, 0.042, 0.039, 'metal:#4b4034')
  })
  along(k, rim, 0.281, (w) => k.box(0, 0.003, 0, w - 0.008, 0.068, 0.173, 'stone:#997256'))
  along(k, screen, 2.136, (w) => {
    for (const x of [-w / 2, w / 2]) k.box(x, 0.719, 0, 0.115, 1.857, 0.105, 'wood:#43413e')
    for (let i = 0; i < 13; i++) k.box(0, 0.089 + 0.128 * i, 0, w, 0.107, 0.079, 'wood:#454744')
  })
}

export default {
  homes: Object.fromEntries(Object.entries(rows).map(([id, run]) => [id, draw(run)])),
  *paint(k) {
    yield* paintYard(k, gardens)
    pave(k, gravel, 0.016, 'looseGravel:#cba677', gravelUV)
    yield
    boundary(k)
    terraceFurniture(k)
    gardenSlide(k)
    lampColumn(k, lamp[0], lamp[1], corner.yaw + Math.PI / 2, 5.467, 'metal:#919291')
  },
} satisfies Place
