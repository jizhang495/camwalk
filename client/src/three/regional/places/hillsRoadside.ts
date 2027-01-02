import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { bar, deck, gutter, iron, onSite, pipe, plan, plate, rect, wall, type Opening } from '../hillsVillas'
import { coat } from '../homeFinish'
import type { Place } from '../placePainters'
import { cycleStand, hedge, lampColumn, pave, sheet, shrub } from '../placeParts'
import { gate, gateHeight, lamp, lampHeight, post, screens, stands, villa } from './plans/hillsRoadside'

// 291 Hills Road. John Sutton's views from September and October 2022
// (Geograph 7281215 and 7326208) show the smaller gable one floor below
// the others and a loggia under the left half of each roof.
const brick = coat('brick:#794c40:#877466:0.96').tint
const tile = 'plainClay:#785444'
const shade = 'matte:#50423a'
const deckEdge = 'metal:#54504c'
const felt = 'matte:#544f49'
const floor = 2.93
const upper = 5.84

function light(x: number, sill: number, w = 0.88, blind = 0): Opening {
  return {
    ring: rect(x, sill, w, 2.24),
    frame: iron,
    glass: 'glass:#48585b',
    rows: [0.36],
    cols: w > 1.4 ? [0.5] : [],
    deep: 0.14,
    bar: 0.05,
    blind,
    sill: deckEdge,
  }
}

function guard(k: Kit, x: number, width: number, y: number) {
  const n = Math.ceil(width / 0.115)
  for (let i = 0; i <= n; i++) bar(k, x + width * (i / n - 0.5), y, y + 1.06, -0.075, iron, 0.014)
  for (const dy of [0.055, 1.065]) k.box(x, y + dy, -0.075, width + 0.05, 0.038, 0.052, iron)
}

function loggia(k: Kit, x: number, width = 2.37): Opening {
  guard(k, x, width, floor)
  return {
    ring: rect(x, floor - 0.01, width, 2.33),
    deep: 1.29,
    frame: iron,
    lining: shade,
    glass: 'glass:#29333c',
    cols: [0.54],
    bar: 0.085,
  }
}

// Local origin on the left jamb of the balcony. The soffit runs
// uninterrupted from the bargeboard to the inset glazing.
function gable(k: Kit, width: number, length: number, rise: number) {
  const half = width / 2,
    eaves = 2.16,
    ridge = eaves + rise,
    angle = Math.atan2(rise, half),
    pitch = Math.hypot(half, rise),
    inset = 1.61

  plate(
    k,
    [
      [half, 0],
      [width, 0],
      [width, eaves],
      [half, ridge],
    ],
    [],
    0,
    tile
  )
  k.at(0, 0, -inset, 0, () => {
    wall(
      k,
      [
        [0, 0],
        [half, 0],
        [half, ridge],
        [0, eaves],
      ],
      shade,
      [
        {
          ring: rect(half / 2, 0.06, half - 0.32, 2.08),
          frame: iron,
          cols: [0.37, 0.7],
          glass: 'glass:#303a40',
        },
      ]
    )
  })
  guard(k, half / 2, half, 0)
  k.box(half, 0.013, -0.04, width, 0.085, 0.133, deckEdge)
  k.box(0.054, eaves / 2, -0.79, 0.11, eaves, inset, shade)
  k.box(half + 0.052, ridge / 2, -0.86, 0.105, ridge, inset, shade)
  k.at(width, 0, -length, Math.PI, () =>
    wall(
      k,
      [
        [0, 0],
        [width, 0],
        [width, eaves],
        [half, ridge],
        [0, eaves],
      ],
      tile,
      [light(half, 0.17, 1.74)]
    )
  )
  for (const sign of [-1, 1]) {
    const end = half * (1 + sign),
      centre = half + (sign * half) / 2,
      rake = -angle * sign
    k.at(end, 0, 0, (sign * Math.PI) / 2, () => {
      const l = sign === 1 ? 0 : -length
      wall(k, [l, l + length, 0, eaves], tile)
      pipe(k, sign * 0.83, 0, eaves)
    })
    k.box(end, eaves - 0.04, -length / 2, 0.128, 0.13, length + 0.34, gutter)
    const z1 = sign === 1 ? 0.21 : -length - 0.14,
      z2 = sign === 1 ? -length - 0.14 : 0.21
    sheet(
      k,
      [
        [end, eaves, z1],
        [end, eaves, z2],
        [half, ridge, z2],
        [half, ridge, z1],
      ],
      'plainClay:#65524a'
    )
    for (const z of [0.2, -length - 0.14])
      k.box(centre, eaves + rise / 2 - 0.062, z, pitch, 0.159, 0.062, deckEdge, 0, 0, rake)
    k.box(centre, eaves + rise / 2 - 0.088, -0.72, pitch, 0.099, 1.84, '#c6bbaa', 0, 0, rake)
  }
  k.box(half, ridge + 0.016, -length / 2, 0.16, 0.103, length + 0.43, 'metal:#765a48')
  // The rooflights sit just proud of the right pitch.
  for (const [dy, w, d, finish] of [
    [0.04, 1.4, 1.03, iron],
    [0.09, 1.25, 0.895, 'glass:#8b9a9e'],
  ] as const)
    k.box(half * 1.5, eaves + rise / 2 + dy, -2.88, w, 0.053, d, finish, 0, 0, -angle)
}

function frontage(k: Kit) {
  const lights: Opening[] = []
  for (const [x, blind] of [
    [1.03, 0.18],
    [3.18, 0],
    [8.53, 0.26],
    [10.14, 0],
    [15.1, 0],
    [16.54, 0.14],
  ]) {
    lights.push(light(x, 0.23, 0.87, blind), light(x, floor + 0.12, 0.87))
  }
  for (const x of [5.89, 19.16]) {
    lights.push(loggia(k, x), { ...light(x, 0.19, 2.37), rows: [], deep: 0.64, lining: shade })
  }
  lights.push(
    { ...light(12.65, 0.14, 1.86), deep: 0.52, rows: [], lining: shade },
    light(12.65, floor + 0.1, 1.86)
  )
  wall(k, [0, 21.27, -0.85, upper], brick, lights)
  for (const x of [3.8, 11.29, 20.91]) pipe(k, x, 0, upper)
  k.box(12.65, 2.712, 0.245, 2.48, 0.107, 0.7, deckEdge)
  k.box(13.79, 1.27, 0.041, 0.21, 0.34, 0.091, iron)

  k.at(4.14, upper, 0, 0, () => gable(k, 7.04, 17.31, 2.17))
  k.at(14.03, upper, 0, 0, () => gable(k, 6.96, 14.43, 2.34))
  k.at(11.18, upper, -0.45, 0, () => {
    wall(k, [0, 2.85, 0, 1.74], tile, [
      { ring: rect(1.42, 0.48, 2.12, 0.67), frame: iron, glass: 'glass:#34454e' },
    ])
    k.box(1.425, 1.78, -6.95, 2.85, 0.143, 14.12, felt)
    k.box(1.425, 0.87, -13.94, 2.85, 1.74, 0.1, tile)
  })
}

function flats(k: Kit) {
  onSite(k, villa(0, 0), villa(1, 0), () => {
    frontage(k)
    // The linked villas step back on the garden side around a glazed atrium.
    const main: Vec2[] = [
      [0, 0],
      [21.27, 0],
      [21.27, -17.35],
      [19.36, -17.35],
      [19.36, -14.43],
      [14.9, -14.43],
      [14.9, -17.35],
      [3.27, -17.35],
      [3.27, -10.17],
      [0, -10.17],
    ]
    deck(k, main, upper, felt)
    for (let i = 1; i < main.length; i++) {
      const a = main[i],
        b = main[(i + 1) % main.length]
      onSite(k, a, b, () => {
        const length = Math.hypot(b[0] - a[0], b[1] - a[1])
        if (i === 4) {
          wall(k, [0, length, -0.8, upper], brick, [
            {
              ring: rect(length / 2, 0.18, length - 0.39, 5.61),
              frame: iron,
              glass: 'glass:#566369',
              cols: [0.25, 0.5, 0.75],
              rows: [0.5],
              bar: 0.095,
            },
          ])
          return
        }
        const windows: Opening[] = []
        if (i === 1) windows.push(light(3.47, floor + 0.12), light(11.6, floor + 0.12))
        if ([6, 7, 9].includes(i)) {
          const n = Math.floor(length / 2.48)
          for (let j = 0; j < n; j++) {
            const x = ((j + 0.5) * length) / n
            if (i === 9 && j === 1)
              windows.push({ ...light(x, 0.14, 1.78), rows: [], deep: 0.47, lining: shade })
            else windows.push(light(x, 0.2, 1.27, j === 0 ? 0.23 : 0))
            windows.push(light(x, floor + 0.13, 1.27))
          }
          pipe(k, length - 0.21, 0, upper)
        }
        wall(k, [0, length, i === 1 ? floor : -0.8, upper], brick, windows)
        k.box(length / 2, upper - 0.034, 0, length, 0.093, 0.13, deckEdge)
      })
    }

    // Ground-floor store and the half-height eastern wing. The outer
    // half of this gable projects over the return in the mapped wall.
    const east: Vec2[] = [
      [21.27, 0],
      [21.27, 1.72],
      [25.09, 1.72],
      [25.09, 0.24],
      [33.14, 0.24],
      [33.14, -7.67],
      [34.32, -7.67],
      [34.32, -17.35],
      [21.27, -17.35],
    ]
    deck(k, east, floor, felt)
    for (let i = 0; i < east.length - 1; i++) {
      const a = east[i],
        b = east[i + 1]
      onSite(k, a, b, () => {
        const length = Math.hypot(b[0] - a[0], b[1] - a[1])
        const windows: Opening[] = []
        for (let x = 1.54; x < length - 0.9; x += 2.75)
          windows.push({ ...light(x, 0.21, 1.49), glass: i <= 3 ? 'glass:#849291' : 'glass:#4c5e63' })
        wall(k, [0, length, -0.75, floor], brick, windows)
        k.box(length / 2, floor, 0, length, 0.101, 0.167, deckEdge)
      })
    }
    k.at(23.43, floor, 1.72, 0, () => gable(k, 6.13, 19.07, 1.86))
    deck(k, plan([25.09, 29.56], [0.24, 1.72]), floor, felt)
    k.box(27.325, floor - 0.079, 0.98, 4.47, 0.15, 1.48, shade)
  })
}

function* grounds(k: Kit) {
  // A separate pedestrian approach from Hills Road survives beside the
  // mature trees. Leave both public paths and the mapped drive continuous.
  const path = (points: Vec2[], finish = 'herringbone:#c6b9a5') =>
    pave(
      k,
      points.map(([u, v]) => villa(u, v)),
      -0.022,
      finish
    )
  path([
    [-7.87, -7.7],
    [0, -7.7],
    [0, -5.36],
    [-7.7, -5.36],
  ])
  path([
    [11.3, 0],
    [14, 0],
    [14, 2.38],
    [16.96, 2.38],
    [16.96, 5.1],
    [25.9, 5.1],
    [25.9, 9.8],
    [18.5, 10.82],
    [11.3, 6.7],
  ])
  path(
    [
      [29.8, 16.02],
      [34.65, 9.75],
      [40.98, 16.51],
      [41.74, 23.46],
      [34.7, 22.08],
    ],
    'aggregate:#c8baaa'
  )
  for (const [i, screen] of screens.entries()) {
    hedge(k, screen, [2.1, 1.35, 2.21][i], [1.36, 1.21, 1.29][i], ['#435534', '#516436', '#425737'][i])
    yield
  }
  for (const [u, v, size] of [
    [-4, -15, 3.16],
    [-3.84, 0.74, 2.75],
    [1, 7.1, 1.83],
    [10, 10, 1.91],
    [13.5, 12.72, 1.68],
    [17.6, 11.9, 1.56],
    [19.9, 14.34, 1.75],
    [23.7, 14.51, 1.81],
    [26.1, 15.07, 1.94],
    [28.8, 15.78, 1.51],
    [42.14, 17.02, 2.72],
    [42.38, 9.6, 2.91],
    [34.8, 5.6, 3.25],
    [37.32, 5.86, 4.28],
    [39.48, 6.73, 3.58],
    [40.99, 8.76, 2.62],
  ]) {
    shrub(k, ...villa(u, v), size, '#415d32')
  }
  yield
  lampColumn(k, ...lamp, 0.13, lampHeight, 'metal:#9b9d9a')
  terrain(k, () => {
    onSite(k, stands[0], stands[1], () => {
      for (let i = 0; i < 4; i++) cycleStand(k, i * 0.98, 0)
    })
    onSite(k, gate[0], gate[1], () => {
      const width = Math.hypot(gate[1][0] - gate[0][0], gate[1][1] - gate[0][1])
      for (let i = 1; i < 42; i++) bar(k, (width * i) / 42, 0.105, gateHeight - 0.05, 0, iron, 0.012)
      for (const x of [0, width]) k.box(x, gateHeight / 2, 0, 0.098, gateHeight + 0.08, 0.121, iron)
      for (const y of [0.124, gateHeight - 0.06]) k.box(width / 2, y, 0, width, 0.056, 0.075, iron)
      k.box(width, 1.27, 0.069, 0.187, 0.357, 0.095, 'metal:#6a7072')
      k.box(width, 1.36, 0.12, 0.146, 0.103, 0.034, iron)
    })
    onSite(k, post, screens[2][0], () => {
      k.box(0, gateHeight / 2, 0, 0.16, gateHeight + 0.08, 0.16, iron)
      for (const y of [0.124, gateHeight - 0.06]) k.box(0.33, y, 0, 0.66, 0.07, 0.08, iron)
    })
  })
}

export default { homes: { w1058191903: flats }, paint: grounds } satisfies Place
