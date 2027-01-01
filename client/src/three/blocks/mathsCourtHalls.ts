import type { Kit } from '../kit'
import { bench } from '../regional/girtonGarden'
import {
  coursed,
  edge,
  glass,
  panel,
  quad,
  rail,
  ribbon,
  steel,
  stone,
  zinc,
  type CourtHall,
} from '../regional/mathsCentreParts'

// Pavilions E (w12861665) and F (w12861717). Keep the brick courses,
// eaves and lanterns shared with the other four. The facing halls have
// opposite handed entrances underneath the terraces. Dimensions not
// given by the survey are estimates. All card-controlled doors stay shut.
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/faulkes-institute-for-geometry-pavilion-e
// https://www.accessable.co.uk/university-of-cambridge/clarkson-road/access-guides/mathematics-pavilion-f
type Wing = 'E' | 'F'
const buff = 'stock:#fff6da:#c9af8a:0.86',
  iron = 'enamel:#323338',
  satin = 'metal:#928c84',
  bright = 'metal:#d9d9cb',
  screen = 'plateGlass:#799491',
  wood = 'matte:#a98766',
  rose = '#c78492',
  plaster = '#e2dfd2',
  mat = 'matte:#8c6948'

function leaf(k: Kit, a: number, b: number, right: boolean, paint: string) {
  for (const x of [a + 0.033, b - 0.033]) k.box(x, 1.062, 0, 0.066, 2.125, 0.086, paint)
  for (const y of [0.042, 2.083]) k.box((a + b) / 2, y, 0, b - a, 0.085, 0.084, paint)
  const x = right ? b - 0.041 : a + 0.041
  k.rod(x, 0.778, 0.113, x, 1.453, 0.113, 0.014, bright, 6)
  for (const y of [0.778, 1.453]) k.rod(x, y, 0.113, x, y, 0.031, 0.014, bright, 6)
}

function reader(k: Kit, x: number, y: number) {
  k.box(x, y, 0.007, 0.079, 0.151, 0.064, bright)
  k.box(x, y, 0.039, 0.051, 0.138, 0.025, iron)
}

function vent(k: Kit, x: number, w: number) {
  k.at(x, 8.332, -0.075, 0, () => {
    k.box(0, 0, 0, w, 0.612, 0.043, satin, -0.39)
    k.box(0, 0.009, 0.038, w - 0.112, 0.505, 0.034, glass, -0.39)
  })
}

// The first leaf of E opens by itself. The narrow extension gives
// 1.37 m clear in both frames. At F only the 0.80 m leaf opens.
function mainDoor(k: Kit, wing: Wing) {
  const e = wing === 'E',
    colour = e ? rose : plaster,
    floor = k.ground(0, 0.05) + 0.047
  const h = 7.79 - floor
  k.at(0, floor, -0.195, 0, () => {
    // The terrain is lower than the photographed sill. Darken the high
    // strip behind the header so daylight still reaches the entry below.
    quad(k, -1.18, 1.18, 0.036, 2.164, 0, screen)
    quad(k, -1.18, 1.18, 2.164, h, 0, 'glass:#393a40')
    for (const x of [-1.139, -0.807, 0.811, 1.139]) k.box(x, h / 2, 0, 0.076, h, 0.119, satin)
    for (const y of [0.029, 2.162, h - 0.038]) k.box(0, y, 0, 2.372, 0.075, 0.115, satin)
    k.box(0.978, 1.089, -0.005, 0.303, 0.297, 0.067, satin)
    reader(k, 0.978, e ? 1.08 : 1.1)
    k.box(0.977, 1.416, 0.012, 0.158, 0.221, 0.017, '#dad5bf')
    for (let i = -4; i <= 4; i++)
      for (const y of [0.895, 1.497])
        quad(k, i * 0.15 - 0.034, i * 0.15 + 0.034, y, y + 0.018, 0.013, '#babdb6')
    k.box(0, -0.071, -3.322, 2.417, 0.142, 7.017, 'pavement:#4c403c')
    k.box(0, 0.006, -1.324, 1.694, 0.012, 2.272, mat)
    k.box(0, h + 0.038, -3.406, 2.436, 0.087, 6.82, plaster)
    for (const m of [-1, 1]) {
      k.box(1.229 * m, h / 2, -3.365, 0.102, h, 6.751, colour)
      k.box(1.158 * m, 0.058, -1.626, 0.043, 0.117, 3.149, '#69555b')
    }
    for (const z of [0.031, -3.07])
      k.at(0, 0, z, 0, () => {
        const finish = z > 0 ? satin : iron
        leaf(k, -0.76, 0.177, true, finish)
        if (e) leaf(k, 0.18, 0.76, false, finish)
        else k.box(0.194, 1.065, 0, 0.053, 2.134, 0.089, finish)
      })
    for (const x of [-0.994, 0.994]) k.box(x, 1.069, -3.071, 0.456, 2.14, 0.112, colour)
    k.box(0, (2.117 + h) / 2, -3.071, 2.396, h - 2.117, 0.117, colour)
    k.box(0, 2.029, -3.004, 0.369, 0.074, 0.066, steel)
    k.box(0, 2.057, -0.336, 0.516, 0.036, 0.158, 'light:#fff1d8')
    k.box(0, 1.406, -6.754, 2.391, 2.972, 0.091, 'castConcrete:#ccc2af')
    k.box(0, 1.109, -6.677, 0.957, 2.252, 0.084, iron)
    k.box(-0.3, 1.393, -6.632, 0.122, 1.168, 0.026, glass)
    if (e) {
      k.box(-1.117, 0.913, -1.843, 0.145, 0.707, 0.613, 'enamel:#8f332f')
      k.box(-1.034, 0.891, -1.843, 0.021, 0.158, 0.139, '#dad4bd')
      k.box(1.148, 1.453, -0.766, 0.032, 0.486, 0.319, plaster)
    }
  })
  // Two tilting vents and the pale panel in the course above.
  for (const h of [7.895, 8.735, 9.6]) k.box(0, h, -0.08, 2.36, 0.21, 0.32, stone)
  quad(k, -1.18, 1.18, 8, 8.63, -0.237, 'glass:#4c4044')
  quad(k, -1.18, 1.18, 8.84, 9.5, -0.198, panel)
  if (e) {
    for (const x of [-0.586, 0.586]) vent(k, x, 1.151)
    for (const s of [-1, 1]) {
      vent(k, s * 3.212, 1.634)
      vent(k, s * 6.011, 1.349)
    }
  } else k.box(0, 8.319, -0.201, 0.056, 0.644, 0.087, steel)
}

// The balcony door is visible through the terrace rails. The upper
// storey of the back wall remains in the same plane as its neighbours.
function terraceDoor(k: Kit) {
  k.at(0, 9.35, -0.084, 0, () => {
    quad(k, -1.18, 1.18, 0, 2.18, -0.083, 'glass:#605b5e')
    for (const x of [-1.149, -0.576, 0.352, 0.68, 1.149]) k.box(x, 1.085, -0.047, 0.062, 2.171, 0.083, satin)
    for (const y of [0.028, 2.149]) k.box(0, y, -0.017, 2.36, 0.056, 0.119, satin)
    leaf(k, -0.55, 0.349, true, satin)
    k.box(0.509, 0.959, -0.034, 0.299, 0.281, 0.056, satin)
    reader(k, 0.509, 0.95)
    k.box(0, 2.415, 0.051, 2.36, 0.48, 0.116, zinc)
  })
}

function elevation(k: Kit, half: number, low: number, terrace: boolean, wing: Wing) {
  // Five openings, with the two broad ones at the corners. Stop the
  // stone sill bands at the central door instead of drawing across it.
  coursed(
    k,
    -half,
    -1.18,
    [
      [-half, -5.311],
      [-4.053, -2.371],
    ],
    low,
    2,
    buff
  )
  coursed(
    k,
    1.18,
    half,
    [
      [2.371, 4.053],
      [5.311, half],
    ],
    low,
    2,
    buff
  )
  if (terrace) {
    quad(k, -1.18, 1.18, low - 0.3, 9.36, -0.044, plaster)
    terraceDoor(k)
    for (const s of [-1, 1]) {
      ribbon(k, s < 0 ? -half : 1.18, s < 0 ? -1.18 : half, 9.8, 11.3, [s * 4.657, s * 1.784])
      quad(k, s < 0 ? -half : 1.18, s < 0 ? -1.18 : half, 11.3, 12, -0.06, panel)
    }
  } else {
    mainDoor(k, wing)
    // The pale plinth hides the lowest bank of basement lights at the
    // street elevation. The garden side retains the exposed lower floor.
    for (const s of [-1, 1]) {
      for (const [a, b] of [
        [2.371, 4.053],
        [5.311, half],
      ]) {
        k.box((s * (a + b)) / 2, (low + 6.004) / 2, -0.112, b - a, 6.254 - low, 0.038, 'matte:#aea598')
      }
    }
    ribbon(k, -half, half, 9.8, 11.3, [-4.657, -1.784, 1.784, 4.657])
    if (wing === 'E')
      for (const x of [-1.121, 0.119]) {
        k.box(x, 10.489, 0.123, 1.179, 1.361, 0.068, satin, -0.224)
        k.box(x, 10.502, 0.169, 1.074, 1.229, 0.038, glass, -0.224)
      }
    quad(k, -half, half, 11.3, 12, -0.06, panel)
    quad(k, -1.18, 1.18, 9.7, 9.8, -0.06, panel)
  }
}

// Side return of the common room. A single leaf sits beside a reader
// panel. The inner screen at F faces a small table and turquoise chairs.
function returnDoor(k: Kit, wing: Wing, depth: number, h: number) {
  const e = wing === 'E',
    side = e ? -1 : 1,
    left = e ? -0.69 : -0.269,
    right = e ? 0.269 : 0.69
  const readerX = -side * 0.479
  quad(k, -0.69, 0.69, 0.027, 2.516, 0, screen)
  for (const x of [-0.69, 0.69]) k.box(x, 1.275, 0, 0.081, 2.551, 0.129, iron)
  for (const y of [0.034, 2.165, 2.516]) k.box(0, y, 0, 1.371, 0.066, 0.113, iron)
  leaf(k, left, right, e, iron)
  k.box(readerX, 1.083, 0, 0.392, 0.334, 0.058, iron)
  reader(k, readerX, 1.1)
  k.box(readerX, 1.462, 0.009, 0.161, 0.206, 0.016, plaster)
  k.box(readerX, 1.487, 0.023, 0.061, 0.062, 0.014, '#934339')
  k.box(readerX, 1.406, 0.023, 0.119, 0.014, 0.014, iron)
  k.box(0, (2.511 + h) / 2, -0.012, 1.485, h - 2.511, 0.122, iron)
  // Dark return with a small intercom. The part nearest the wall is glass.
  k.box(1.174 * side, h / 2, 0.021, 0.94, h, 0.118, iron)
  for (const y of [0.831, 2.167]) k.box(1.174 * side, y, 0.081, 0.899, 0.015, 0.017, '#151619')
  k.box(1.493 * side, 1.154, 0.1, 0.149, 0.314, 0.041, 'metal:#bda985')
  for (let i = 0; i < 3; i++) k.box(1.493 * side, 1.101 + 0.04 * i, 0.126, 0.064, 0.012, 0.011, steel)
  const end = side * depth
  for (const x of [side * 1.654, end - side * 0.074]) k.box(x, h / 2, -0.037, 0.076, h, 0.071, iron)
  for (const y of [0.044, 2.174]) k.box((end + side * 1.654) / 2, y, 0.012, depth - 1.654, 0.076, 0.108, iron)
  k.box((end + side * 1.654) / 2, 0.782, -0.373, depth - 1.685, 0.084, 0.598, wood)
  for (const x of [side * 1.782, end - side * 0.186]) k.box(x, 0.37, -0.427, 0.058, 0.741, 0.44, satin)
  quad(k, Math.min(side * 1.62, end), Math.max(side * 1.62, end), 0, h, -0.04, screen)
  // A second frame stands well behind the glass without a second
  // transparent layer. The coloured lining carries the pavilion letter.
  const colour = e ? rose : plaster
  k.box(0.788 * side, 1.417, -0.85, 0.09, 2.854, 1.71, colour)
  k.box(0.709 * side, 1.504, -0.839, 0.017, 0.946, 0.861, colour)
  k.sign(0.693 * side, 1.537, -0.913, 0.545, 0.741, wing, 'transparent', '#384042', (-side * Math.PI) / 2, {
    border: false,
  })
  k.at(0, 0, -1.725, 0, () => {
    for (const m of [-1, 1]) k.box(m * 0.696, 1.279, 0, 0.048, 2.551, 0.06, iron)
    k.box(0, 2.154, 0, 1.438, 0.051, 0.049, iron)
    k.box(-side * 0.5, 1.081, 0, 0.048, 2.16, 0.056, iron)
    const grip = -side * 0.5
    k.rod(grip, 0.791, 0.109, grip, 1.247, 0.109, 0.012, bright, 6)
    for (const y of [0.791, 1.247]) k.rod(grip, y, 0.109, grip, y, 0.024, 0.012, bright, 6)
  })
  k.box(0, 0.011, -0.793, 1.278, 0.02, 1.308, mat)
}

function table(k: Kit, terrace: boolean) {
  const timber = terrace ? wood : '#c9b68f',
    chair = terrace ? wood : '#46837b',
    leg = terrace ? wood : steel
  k.box(0, 0.748, 0, 1.514, 0.065, 0.803, timber)
  for (const x of [-0.574, 0.574]) for (const z of [-0.32, 0.32]) k.box(x, 0.362, z, 0.055, 0.724, 0.055, leg)
  for (const m of [-1, 1])
    for (const x of [-0.372, 0.372]) {
      k.box(x, 0.454, m * 0.607, 0.456, 0.061, 0.417, chair)
      k.box(x, 0.729, m * 0.807, 0.451, 0.357, 0.053, chair)
      for (const s of [-1, 1]) k.box(x + s * 0.162, 0.227, m * 0.639, 0.042, 0.44, 0.354, leg)
    }
}

function hall(k: Kit, [l, r, z]: [number, number, number], from: number, wing: Wing) {
  const e = wing === 'E',
    m = e ? -1 : 1,
    side = e ? l + 0.9 : r - 0.9,
    opposite = e ? r - 0.9 : l + 0.9,
    signed = side - m * 1.784,
    joint = side - m * 3.568,
    at = z - 1.142,
    door = at - 0.69,
    top = 9.35,
    mid = (l + r) / 2,
    width = r - l,
    floor = k.ground(side, door) + 0.069,
    h = top - 0.427 - floor,
    desk = (joint + opposite) / 2
  // The concrete terrace stands level even where the walking surface
  // follows the smoothed slope of the adjacent sunken garden.
  k.box(mid, top - 0.18, (from + z) / 2, width, 0.36, z - from, edge)
  k.box(mid, top - 0.39, (from + z) / 2 - 0.1, width - 0.4, 0.064, z - from - 0.2, '#c7beaa')
  k.cyl(mid, top - 0.198, z - 0.031, 0.146, 0.146, width - 0.022, steel, 10, 0, 0, Math.PI / 2)
  rail(
    k,
    [
      [l + 0.12, from + 0.2],
      [l + 0.12, z - 0.12],
      [r - 0.12, z - 0.12],
      [r - 0.12, from + 0.2],
    ],
    () => top
  )
  k.at(desk, top, z - 1.731, 0, () => table(k, true))
  k.at(e ? -2.34 : 2.34, top, from + 0.611, 0, () => bench(k, wood))
  k.box(mid, floor - 0.317, (from + at) / 2, width - 1.764, 0.634, at - from, stone)
  k.box(mid, floor + 1.474, from + 0.144, width - 1.79, 3.026, 0.079, plaster)
  k.box(mid, floor + 2.96, from + 1.934, width - 1.79, 0.094, 3.652, plaster)
  k.at(desk, floor, from + 2.01, 0, () => table(k, false))
  k.box(desk, floor + 1.492, from + 0.198, 2.136, 1.017, 0.034, '#82705b')
  for (let i = -3; i <= 3; i++)
    k.box(
      desk + i * 0.287,
      floor + 1.471 + 0.076 * Math.sin(i),
      from + 0.224,
      0.224,
      i % 2 ? 0.604 : 0.396,
      0.019,
      i === 2 ? '#347473' : '#dbd4bb'
    )
  k.at(side, floor, door, (m * Math.PI) / 2, () => returnDoor(k, wing, door - from, h))
  k.at(signed, floor, at, 0, () => {
    k.box(0, h / 2, -0.048, 3.568, h, 0.111, iron)
    k.cyl(m * 1.764, h / 2, 0.002, 0.087, 0.087, h, iron, 9)
    quad(k, -1.287, 1.287, 1.413, 1.855, 0.019, glass)
    k.sign(0, 1.257, 0.018, 1.513, 0.158, 'P A V I L I O N  ' + wing, 'transparent', '#eee9da', 0, {
      weight: 500,
      border: false,
    })
    if (e)
      k.sign(0, 1.071, 0.019, 1.537, 0.099, 'Faulkes Institute for Geometry', 'transparent', '#d3cec4', 0, {
        weight: 500,
        border: false,
      })
  })
  if (e) k.at(signed, k.ground(signed, at + 0.272), at + 0.272, 0, () => bench(k, 'weatheredOak:#a18d76'))
  // Only the full-height corner lights are transparent. Above the inner
  // ceiling the ribbon reads as dark glass from across the court.
  function lights(a: number, b: number) {
    quad(k, a, b, 0, 2.907, 0, screen)
    quad(k, a, b, 2.907, h, 0, glass)
    const n = Math.ceil((b - a) / 1.523)
    for (let i = 0; i <= n; i++) k.box(a + ((b - a) * i) / n, h / 2, 0.021, 0.062, h, 0.108, steel)
    for (const y of [0.049, 2.311, 2.911]) k.box((a + b) / 2, y, 0.024, b - a, 0.066, 0.113, steel)
  }
  k.at(0, floor, at, 0, () => lights(Math.min(joint, opposite), Math.max(joint, opposite)))
  k.at(opposite, floor, (from + at) / 2, (-m * Math.PI) / 2, () => lights((from - at) / 2, (at - from) / 2))
}

export function courtHall(wing: Wing): CourtHall {
  return {
    wall: (k, half, low, terrace) => elevation(k, half, low, terrace, wing),
    hall: (k, outline, from) => hall(k, outline, from, wing),
  }
}
